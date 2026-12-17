import * as Babel from '@babel/standalone'
import * as React from 'react'
import * as ReactDOMClient from 'react-dom/client'

const reactModule = { __esModule: true, default: React, ...React }

const supportedModules = {
  react: reactModule,
  'react-dom/client': {
    __esModule: true,
    default: ReactDOMClient,
    ...ReactDOMClient,
  },
}

/**
 * Compile the JSX code the user wrote in the editor into a renderable component.
 * Flow: Babel transforms JSX + ES Modules → run with new Function → grab the default export
 */
export function compileUserCode(source) {
  const { code } = Babel.transform(source, {
    filename: 'App.jsx',
    presets: [['react', { runtime: 'classic' }]],
    plugins: ['transform-modules-commonjs'],
  })

  const module = { exports: {} }
  const require = (name) => {
    if (supportedModules[name]) return supportedModules[name]
    throw new Error(`Importing "${name}" is not supported in the preview.`)
  }

  // The classic runtime emits React.createElement, so pass React in as well
  const run = new Function('require', 'module', 'exports', 'React', code)
  run(require, module, module.exports, React)

  const exported = module.exports
  const App = exported.default ?? exported.App ?? exported
  if (typeof App !== 'function') {
    throw new Error(
      'No component found to render. Make sure your code ends with `export default App`.',
    )
  }
  return App
}
