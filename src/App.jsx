import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { EditorView } from '@codemirror/view'
import { githubDark } from '@uiw/codemirror-theme-github'
import { marked } from 'marked'
import Preview from './Preview'
import { steps } from './steps'
import './App.css'

const STORAGE_PREFIX = 'react-interactive-tutorial:v2'
const draftKey = (stepId) => `${STORAGE_PREFIX}:draft:${stepId}`

marked.setOptions({ gfm: true, breaks: false })

function getStepIndexFromHash() {
  const match = window.location.hash.match(/^#step-(\d+)$/)
  if (!match) return 0
  const index = Number(match[1]) - 1
  return index >= 0 && index < steps.length ? index : 0
}

function loadDraft(stepId) {
  try {
    return localStorage.getItem(draftKey(stepId)) ?? undefined
  } catch {
    return undefined
  }
}

function saveDraft(stepId, value) {
  try {
    localStorage.setItem(draftKey(stepId), value)
  } catch {
    // Ignore if the browser disables localStorage
  }
}

function clearDraft(stepId) {
  try {
    localStorage.removeItem(draftKey(stepId))
  } catch {
    // Ignore, same as above
  }
}

const editorTheme = EditorView.theme({
  '&': {
    fontSize: '14px',
    height: '100%',
  },
  '.cm-scroller': {
    fontFamily:
      "'SF Mono', 'JetBrains Mono', ui-monospace, Menlo, Consolas, monospace",
    lineHeight: '1.65',
  },
  '.cm-content': {
    padding: '12px 0',
  },
  '.cm-gutters': {
    borderRight: 'none',
  },
  '.cm-focused': {
    outline: 'none',
  },
})

function ChevronIcon() {
  return (
    <svg
      className="step-menu-chevron"
      width="14"
      height="14"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 6l4 4 4-4"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function StepMenu({ currentIndex }) {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)

  useEffect(() => {
    if (!open) return

    function handlePointerDown(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpen(false)
      }
    }
    function handleKeyDown(event) {
      if (event.key === 'Escape') setOpen(false)
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div className="step-menu" ref={menuRef}>
      <button
        type="button"
        className="step-menu-button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
      >
        <span>Step</span>
        <span className="step-menu-count">
          {currentIndex + 1} / {steps.length}
        </span>
        <ChevronIcon />
      </button>

      {open && (
        <ul className="step-menu-list">
          {steps.map((item, index) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`step-menu-item${
                  index === currentIndex ? ' active' : ''
                }`}
                onClick={() => setOpen(false)}
              >
                <span className="step-menu-number">{index + 1}</span>
                <span>{item.title}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default function App() {
  const [stepIndex, setStepIndex] = useState(getStepIndexFromHash)
  const [code, setCode] = useState(() => {
    const index = getStepIndexFromHash()
    return loadDraft(steps[index].id) ?? steps[index].starter
  })
  const [showingSolution, setShowingSolution] = useState(false)
  const instructionRef = useRef(null)

  const step = steps[stepIndex]
  const prevStep = steps[stepIndex - 1]
  const nextStep = steps[stepIndex + 1]

  const descriptionHtml = useMemo(
    () => marked.parse(step.description),
    [step.description],
  )

  const editorExtensions = useMemo(
    () => [javascript({ jsx: true }), EditorView.lineWrapping, editorTheme],
    [],
  )

  // Sync the current step with the URL hash (also supports browser back/forward)
  useEffect(() => {
    if (!/^#step-\d+$/.test(window.location.hash)) {
      window.history.replaceState(null, '', `#${steps[getStepIndexFromHash()].id}`)
    }

    function handleHashChange() {
      const index = getStepIndexFromHash()
      const next = steps[index]
      setStepIndex(index)
      setShowingSolution(false)
      setCode(loadDraft(next.id) ?? next.starter)
      if (instructionRef.current) instructionRef.current.scrollTop = 0
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Restore the page title when leaving a step (demos may have changed it)
  useEffect(() => {
    return () => {
      document.title = 'React Interactive Tutorial'
    }
  }, [step.id])

  const handleCodeChange = useCallback(
    (value) => {
      setCode(value)
      setShowingSolution(false)
      saveDraft(step.id, value)
    },
    [step.id],
  )

  function handleReset() {
    setCode(step.starter)
    setShowingSolution(false)
    clearDraft(step.id)
  }

  function handleToggleSolution() {
    if (!step.solution) return
    if (showingSolution) {
      handleReset()
    } else {
      setCode(step.solution)
      setShowingSolution(true)
    }
  }

  return (
    <div className="tutorial-app">
      <main className="tutorial-layout">
        <aside className="instruction" ref={instructionRef}>
          <div className="instruction-head">
            <StepMenu currentIndex={stepIndex} />
          </div>

          <article
            className="doc"
            dangerouslySetInnerHTML={{ __html: descriptionHtml }}
          />

          {step.solution && (
            <div className="hint-area">
              <button
                type="button"
                className={`show-btn${showingSolution ? ' is-showing' : ''}`}
                onClick={handleToggleSolution}
              >
                {showingSolution ? 'Reset' : 'Show me!'}
              </button>
              <span className="hint-text">
                {showingSolution
                  ? 'Answer shown. Click Reset to restore the starter code.'
                  : 'Stuck? See the answer.'}
              </span>
            </div>
          )}

          <footer className="instruction-footer">
            {prevStep ? (
              <a className="nav-link prev" href={`#${prevStep.id}`}>
                ← Prev
              </a>
            ) : (
              <span />
            )}
            {nextStep ? (
              <a className="nav-link next" href={`#${nextStep.id}`}>
                Next →
              </a>
            ) : (
              <span className="completed-badge">🎉 All done</span>
            )}
          </footer>
        </aside>

        <section className="workbench" aria-label="Code editor and live preview">
          <div className="workbench-bar">
            <div className="file-tab">App.jsx</div>
            <button
              type="button"
              className="reset-btn"
              onClick={handleReset}
              disabled={code === step.starter}
            >
              Reset code
            </button>
          </div>

          <div className="editor-wrap">
            <CodeMirror
              value={code}
              height="100%"
              theme={githubDark}
              extensions={editorExtensions}
              onChange={handleCodeChange}
              basicSetup={{
                lineNumbers: true,
                foldGutter: false,
                highlightActiveLine: true,
                highlightActiveLineGutter: true,
                autocompletion: false,
                bracketMatching: true,
                closeBrackets: true,
                indentOnInput: true,
                tabSize: 2,
              }}
            />
          </div>

          <Preview key={step.id} code={code} />
        </section>
      </main>
    </div>
  )
}
