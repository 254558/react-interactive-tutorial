import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { TriangleAlert } from 'lucide-react'
import { compileUserCode } from './compiler'
import { uiText } from './i18n'

class PreviewErrorBoundary extends Component {
  state = { error: null }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    console.error('Preview render error:', error)
  }

  render() {
    if (this.state.error) {
      return <ErrorPanel error={this.state.error} lang={this.props.lang} />
    }
    return this.props.children
  }
}

function ErrorPanel({ error, lang }) {
  const t = uiText[lang]
  return (
    <div className="error-panel" role="alert">
      <div className="error-title">
        <TriangleAlert size={15} aria-hidden="true" />
        {t.errorTitle}
      </div>
      <pre className="error-message">{error?.message || String(error)}</pre>
      <p className="error-tip">{t.errorTip}</p>
    </div>
  )
}

export default function Preview({ code, lang }) {
  const [debouncedCode, setDebouncedCode] = useState(code)
  const containerRef = useRef(null)
  const t = uiText[lang]

  // Wait a moment after typing stops before compiling, so we don't re-render on every keystroke
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedCode(code), 250)
    return () => clearTimeout(timer)
  }, [code])

  const compiled = useMemo(() => {
    try {
      return { App: compileUserCode(debouncedCode), error: null }
    } catch (error) {
      return { App: null, error }
    }
  }, [debouncedCode])

  useEffect(() => {
    const container = containerRef.current
    if (!compiled.App || !container) return

    const root = createRoot(container)
    const UserApp = compiled.App
    root.render(
      <PreviewErrorBoundary lang={lang}>
        <UserApp />
      </PreviewErrorBoundary>,
    )

    // Open external links in a new tab; stop form submissions from reloading the page
    function handleClick(event) {
      const link = event.target.closest?.('a')
      if (!link) return
      const href = link.getAttribute('href')
      if (href && /^https?:\/\//.test(href)) {
        event.preventDefault()
        window.open(href, '_blank', 'noopener,noreferrer')
      }
    }
    function handleSubmit(event) {
      event.preventDefault()
    }
    container.addEventListener('click', handleClick)
    container.addEventListener('submit', handleSubmit)

    return () => {
      container.removeEventListener('click', handleClick)
      container.removeEventListener('submit', handleSubmit)
      root.unmount()
    }
  }, [compiled, lang])

  return (
    <div className="preview">
      <div className="preview-bar">
        <span className="preview-title">
          <span className={`preview-dot ${compiled.error ? 'is-error' : ''}`} />
          {t.preview}
        </span>
        <span className={`preview-status ${compiled.error ? 'is-error' : ''}`}>
          {compiled.error ? t.error : t.live}
        </span>
      </div>
      <div className="preview-body">
        {compiled.error ? (
          <ErrorPanel error={compiled.error} lang={lang} />
        ) : (
          <div className="preview-content" ref={containerRef} />
        )}
      </div>
    </div>
  )
}
