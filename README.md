# React Interactive Tutorial

An in-browser interactive React tutorial inspired by the [official Vue interactive tutorial](https://vuejs.org/tutorial/): instructions and tasks on the left, a live editor and preview on the right.

## Features

- **18 steps**: JSX, declarative rendering, attribute binding, conditional/list rendering, event handling, form binding, components & props, callback props, `useEffect`, and a todo list exercise, plus advanced steps on `useRef`, composition (`children`), Context, `useReducer`, custom hooks, data fetching, and `useMemo`.
- **Live preview**: edit `App.jsx` and Babel compiles the JSX in the browser and renders it instantly.
- **Reference answers**: every exercise has a `Show me!` button to reveal/reset the solution.
- **Progress saved**: visited steps and per-step code drafts are stored in `localStorage`, so a refresh won't lose your work.
- **Friendly errors**: syntax or runtime errors show up as a readable error panel in the preview.
- **Responsive**: split layout on desktop, stacked layout on narrow screens.

## Run

```bash
npm install
npm run dev
```

## Project structure

```
src/
  content/step-01.md … step-18.md (EN) + content/zh/)   Lesson text for each step (Markdown)
  steps.js                          Step list, starter code, and solutions
  compiler.js                       In-browser JSX compilation (Babel standalone)
  Preview.jsx                       Renders the compiled component + error boundary
  App.jsx                           Tutorial UI (step menu, editor, navigation)
  App.css / index.css               Styles
```

## Adding a step

1. Add `src/content/step-12.md` with `# Your Title` on the first line.
2. Add a `'step-12'` entry with `starter` (and optional `solution`) to `codeByStep` in `src/steps.js`.
