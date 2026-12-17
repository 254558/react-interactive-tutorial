import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { EditorView } from '@codemirror/view'
import { vscodeDark } from '@uiw/codemirror-theme-vscode'
import { unifiedMergeView } from '@codemirror/merge'
import { marked } from 'marked'
import { ArrowLeft, ArrowRight, PartyPopper } from 'lucide-react'
import Preview from './Preview'
import { stepsByLang } from './steps'
import { uiText } from './i18n'
import { computeDiffInfo } from './diff'
import './App.css'

const STORAGE_PREFIX = 'react-interactive-tutorial:v3'
const LANG_KEY = `${STORAGE_PREFIX}:lang`
const draftKey = (lang, stepId) => `${STORAGE_PREFIX}:draft:${lang}:${stepId}`

marked.setOptions({ gfm: true, breaks: false })

function getStepIndexFromHash() {
  const match = window.location.hash.match(/^#step-(\d+)$/)
  if (!match) return 0
  const index = Number(match[1]) - 1
  return index >= 0 && index < stepsByLang.en.length ? index : 0
}

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    return saved === 'zh' || saved === 'en' ? saved : 'en'
  } catch {
    return 'en'
  }
}

function saveLang(lang) {
  try {
    localStorage.setItem(LANG_KEY, lang)
  } catch {
    // Ignore if the browser disables localStorage
  }
}

function loadDraft(lang, stepId) {
  try {
    return localStorage.getItem(draftKey(lang, stepId)) ?? undefined
  } catch {
    return undefined
  }
}

function saveDraft(lang, stepId, value) {
  try {
    localStorage.setItem(draftKey(lang, stepId), value)
  } catch {
    // Ignore if the browser disables localStorage
  }
}

function clearDraft(lang, stepId) {
  try {
    localStorage.removeItem(draftKey(lang, stepId))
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

function StepMenu({ steps, currentIndex, label }) {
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
        <span>{label}</span>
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
  const [lang, setLang] = useState(loadLang)
  const [stepIndex, setStepIndex] = useState(getStepIndexFromHash)
  const [code, setCode] = useState(() => {
    const initialLang = loadLang()
    const index = getStepIndexFromHash()
    const initialStep = stepsByLang[initialLang][index]
    return loadDraft(initialLang, initialStep.id) ?? initialStep.starter
  })
  const [showingSolution, setShowingSolution] = useState(false)
  const [diffBase, setDiffBase] = useState(null)
  const instructionRef = useRef(null)

  const steps = stepsByLang[lang]
  const t = uiText[lang]
  const step = steps[stepIndex]
  const prevStep = steps[stepIndex - 1]
  const nextStep = steps[stepIndex + 1]

  const descriptionHtml = useMemo(
    () => marked.parse(step.description),
    [step.description],
  )

  const diffInfo = useMemo(() => {
    if (!showingSolution || !step.solution) return null
    return computeDiffInfo(diffBase ?? step.starter, step.solution)
  }, [showingSolution, diffBase, step.solution, step.starter])

  const editorExtensions = useMemo(() => {
    const extensions = [
      javascript({ jsx: true }),
      EditorView.lineWrapping,
      editorTheme,
    ]
    if (showingSolution && step.solution) {
      extensions.push(
        unifiedMergeView({
          original: diffBase ?? step.starter,
          highlightChanges: true,
          gutter: true,
          syntaxHighlightDeletions: false,
          mergeControls: false,
        }),
      )
    }
    return extensions
  }, [showingSolution, diffBase, step.solution, step.starter])

  // Sync the current step with the URL hash (also supports browser back/forward)
  useEffect(() => {
    if (!/^#step-\d+$/.test(window.location.hash)) {
      window.history.replaceState(
        null,
        '',
        `#${stepsByLang[lang][getStepIndexFromHash()].id}`,
      )
    }

    function handleHashChange() {
      const index = getStepIndexFromHash()
      const next = stepsByLang[lang][index]
      setStepIndex(index)
      setShowingSolution(false)
      setDiffBase(null)
      setCode(loadDraft(lang, next.id) ?? next.starter)
      if (instructionRef.current) instructionRef.current.scrollTop = 0
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [lang])

  // Keep the document language and base title in sync
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = uiText[lang].docTitle
  }, [lang, step.id])

  const handleCodeChange = useCallback(
    (value) => {
      setCode(value)
      setShowingSolution(false)
      setDiffBase(null)
      saveDraft(lang, step.id, value)
    },
    [lang, step.id],
  )

  function handleSwitchLang(nextLang) {
    if (nextLang === lang) return
    setLang(nextLang)
    saveLang(nextLang)
    setShowingSolution(false)
    setDiffBase(null)
    const nextStep = stepsByLang[nextLang][stepIndex]
    setCode(loadDraft(nextLang, nextStep.id) ?? nextStep.starter)
  }

  function handleReset() {
    setCode(step.starter)
    setShowingSolution(false)
    setDiffBase(null)
    clearDraft(lang, step.id)
  }

  function handleToggleSolution() {
    if (!step.solution) return
    if (showingSolution) {
      handleReset()
    } else {
      setDiffBase(code)
      setCode(step.solution)
      setShowingSolution(true)
    }
  }

  return (
    <div className="tutorial-app">
      <main className="tutorial-layout">
        <aside className="instruction" ref={instructionRef}>
          <div className="instruction-head">
            <StepMenu steps={steps} currentIndex={stepIndex} label={t.step} />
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
                {showingSolution ? t.reset : t.show}
              </button>
            </div>
          )}

          <footer className="instruction-footer">
            {prevStep ? (
              <a className="nav-link prev" href={`#${prevStep.id}`}>
                <ArrowLeft size={15} aria-hidden="true" />
                {t.prev}
              </a>
            ) : (
              <span />
            )}
            {nextStep ? (
              <a className="nav-link next" href={`#${nextStep.id}`}>
                {t.next}
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            ) : (
              <span className="completed-badge">
                <PartyPopper size={15} aria-hidden="true" />
                {t.done}
              </span>
            )}
          </footer>
        </aside>

        <section
          className="workbench"
          aria-label={
            lang === 'zh'
              ? '代码编辑与实时预览'
              : 'Code editor and live preview'
          }
        >
          <div className="workbench-bar">
            <div className="workbench-left">
              <span className="file-tab">App.jsx</span>
              {showingSolution && diffInfo && (
                <span className="diff-stats" title="Changed lines">
                  <span className="diff-plus">+{diffInfo.added}</span>
                  {diffInfo.removed > 0 && (
                    <span className="diff-minus">−{diffInfo.removed}</span>
                  )}
                </span>
              )}
            </div>
            <div className="lang-switch" role="group" aria-label="Language">
              <button
                type="button"
                className={lang === 'en' ? 'active' : ''}
                aria-pressed={lang === 'en'}
                onClick={() => handleSwitchLang('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={lang === 'zh' ? 'active' : ''}
                aria-pressed={lang === 'zh'}
                onClick={() => handleSwitchLang('zh')}
              >
                中文
              </button>
            </div>
          </div>

          <div className="editor-wrap">
            <CodeMirror
              value={code}
              height="100%"
              theme={vscodeDark}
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

          <Preview key={`${lang}-${step.id}`} code={code} lang={lang} />
        </section>
      </main>
    </div>
  )
}
