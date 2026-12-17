export const advancedCodeByStep = {
  en: {
    'step-12': {
      starter: `import { useRef } from 'react'

function App() {
  const inputRef = useRef(null)

  return (
    <div>
      <h1>useRef</h1>
      {/* Task 1: attach ref={inputRef} to the input */}
      <input placeholder="Click the button to focus me" />
      {/* Task 2: focus the input onClick */}
      <button>Focus input</button>
    </div>
  )
}

export default App`,
      solution: `import { useRef } from 'react'

function App() {
  const inputRef = useRef(null)

  return (
    <div>
      <h1>useRef</h1>
      <input ref={inputRef} placeholder="Click the button to focus me" />
      <button onClick={() => inputRef.current.focus()}>Focus input</button>
    </div>
  )
}

export default App`,
    },
    'step-13': {
      starter: `// Task 1: accept title and children in Card
function Card({ title }) {
  return (
    <div>
      <h2>{title}</h2>
      {/* Task 2: render children here */}
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>Composition</h1>
      {/* Task 3: put some content inside Card */}
      <Card title="Card title" />
    </div>
  )
}

export default App`,
      solution: `function Card({ title, children }) {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>Composition</h1>
      <Card title="Card title">
        <p>This content is passed as children.</p>
      </Card>
    </div>
  )
}

export default App`,
    },
    'step-14': {
      starter: `import { createContext, useContext } from 'react'

const ThemeContext = createContext('dark')

function ThemedText() {
  // Task 1: read the theme from ThemeContext
  const theme = 'dark'
  return <p>Current theme: {theme}</p>
}

function App() {
  return (
    <ThemeContext.Provider value="light">
      <h1>Context</h1>
      {/* Task 2: render ThemedText */}
      <p>Theme text should show here</p>
    </ThemeContext.Provider>
  )
}

export default App`,
      solution: `import { createContext, useContext } from 'react'

const ThemeContext = createContext('dark')

function ThemedText() {
  const theme = useContext(ThemeContext)
  return <p>Current theme: {theme}</p>
}

function App() {
  return (
    <ThemeContext.Provider value="light">
      <h1>Context</h1>
      <ThemedText />
    </ThemeContext.Provider>
  )
}

export default App`,
    },
    'step-15': {
      starter: `import { useReducer } from 'react'

function reducer(state, action) {
  // Task 1: handle 'inc', 'dec' and 'reset'
  return state
}

function App() {
  const [count, dispatch] = useReducer(reducer, 0)

  return (
    <div>
      <h1>useReducer</h1>
      <p>Count: {count}</p>
      {/* Task 2: dispatch the matching action from each button */}
      <button>+1</button>
      <button>-1</button>
      <button>Reset</button>
    </div>
  )
}

export default App`,
      solution: `import { useReducer } from 'react'

function reducer(state, action) {
  if (action === 'inc') return state + 1
  if (action === 'dec') return state - 1
  if (action === 'reset') return 0
  return state
}

function App() {
  const [count, dispatch] = useReducer(reducer, 0)

  return (
    <div>
      <h1>useReducer</h1>
      <p>Count: {count}</p>
      <button onClick={() => dispatch('inc')}>+1</button>
      <button onClick={() => dispatch('dec')}>-1</button>
      <button onClick={() => dispatch('reset')}>Reset</button>
    </div>
  )
}

export default App`,
    },
    'step-16': {
      starter: `import { useState } from 'react'

// Task 1: return the value and a toggle function
function useToggle(initial = false) {
  const [value, setValue] = useState(initial)

  return [value, () => {}]
}

function App() {
  const [on, toggle] = useToggle()

  return (
    <div>
      <h1>Custom Hook</h1>
      <p>Status: {on ? 'ON' : 'OFF'}</p>
      {/* Task 2: call toggle on click */}
      <button>Toggle</button>
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function useToggle(initial = false) {
  const [value, setValue] = useState(initial)

  return [value, () => setValue((v) => !v)]
}

function App() {
  const [on, toggle] = useToggle()

  return (
    <div>
      <h1>Custom Hook</h1>
      <p>Status: {on ? 'ON' : 'OFF'}</p>
      <button onClick={toggle}>Toggle</button>
    </div>
  )
}

export default App`,
    },
    'step-17': {
      starter: `import { useEffect, useState } from 'react'

function fetchUser() {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ name: 'Alice', role: 'Developer' }), 500),
  )
}

function App() {
  const [user, setUser] = useState(null)

  // Task: load the user when the component mounts
  // useEffect(() => { ... }, [])

  if (!user) return <p>Loading...</p>

  return (
    <div>
      <h1>Data Fetching</h1>
      <p>
        {user.name} - {user.role}
      </p>
    </div>
  )
}

export default App`,
      solution: `import { useEffect, useState } from 'react'

function fetchUser() {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ name: 'Alice', role: 'Developer' }), 500),
  )
}

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetchUser().then(setUser)
  }, [])

  if (!user) return <p>Loading...</p>

  return (
    <div>
      <h1>Data Fetching</h1>
      <p>
        {user.name} - {user.role}
      </p>
    </div>
  )
}

export default App`,
    },
    'step-18': {
      starter: `import { useMemo, useState } from 'react'

const items = ['React', 'Vue', 'Angular', 'Svelte']

function App() {
  const [query, setQuery] = useState('')

  // Task: filter items with useMemo based on query
  const visible = items

  return (
    <div>
      <h1>useMemo</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <ul>
        {visible.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default App`,
      solution: `import { useMemo, useState } from 'react'

const items = ['React', 'Vue', 'Angular', 'Svelte']

function App() {
  const [query, setQuery] = useState('')

  const visible = useMemo(
    () =>
      items.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  )

  return (
    <div>
      <h1>useMemo</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search..."
      />
      <ul>
        {visible.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default App`,
    },
  },

  zh: {
    'step-12': {
      starter: `import { useRef } from 'react'

function App() {
  const inputRef = useRef(null)

  return (
    <div>
      <h1>useRef</h1>
      {/* 任务 1：给输入框加上 ref={inputRef} */}
      <input placeholder="点击按钮让输入框获得焦点" />
      {/* 任务 2：点击按钮时让输入框获得焦点 */}
      <button>聚焦输入框</button>
    </div>
  )
}

export default App`,
      solution: `import { useRef } from 'react'

function App() {
  const inputRef = useRef(null)

  return (
    <div>
      <h1>useRef</h1>
      <input ref={inputRef} placeholder="点击按钮让输入框获得焦点" />
      <button onClick={() => inputRef.current.focus()}>聚焦输入框</button>
    </div>
  )
}

export default App`,
    },
    'step-13': {
      starter: `// 任务 1：让 Card 接收 title 和 children
function Card({ title }) {
  return (
    <div>
      <h2>{title}</h2>
      {/* 任务 2：在这里渲染 children */}
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>组件组合</h1>
      {/* 任务 3：在 Card 里放入内容 */}
      <Card title="卡片标题" />
    </div>
  )
}

export default App`,
      solution: `function Card({ title, children }) {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  )
}

function App() {
  return (
    <div>
      <h1>组件组合</h1>
      <Card title="卡片标题">
        <p>这段内容通过 children 传入。</p>
      </Card>
    </div>
  )
}

export default App`,
    },
    'step-14': {
      starter: `import { createContext, useContext } from 'react'

const ThemeContext = createContext('dark')

function ThemedText() {
  // 任务 1：从 ThemeContext 读取主题
  const theme = 'dark'
  return <p>当前主题：{theme}</p>
}

function App() {
  return (
    <ThemeContext.Provider value="light">
      <h1>Context</h1>
      {/* 任务 2：渲染 ThemedText */}
      <p>这里应该显示主题文字</p>
    </ThemeContext.Provider>
  )
}

export default App`,
      solution: `import { createContext, useContext } from 'react'

const ThemeContext = createContext('dark')

function ThemedText() {
  const theme = useContext(ThemeContext)
  return <p>当前主题：{theme}</p>
}

function App() {
  return (
    <ThemeContext.Provider value="light">
      <h1>Context</h1>
      <ThemedText />
    </ThemeContext.Provider>
  )
}

export default App`,
    },
    'step-15': {
      starter: `import { useReducer } from 'react'

function reducer(state, action) {
  // 任务 1：处理 'inc'、'dec' 和 'reset'
  return state
}

function App() {
  const [count, dispatch] = useReducer(reducer, 0)

  return (
    <div>
      <h1>useReducer</h1>
      <p>计数：{count}</p>
      {/* 任务 2：让按钮 dispatch 对应的 action */}
      <button>+1</button>
      <button>-1</button>
      <button>重置</button>
    </div>
  )
}

export default App`,
      solution: `import { useReducer } from 'react'

function reducer(state, action) {
  if (action === 'inc') return state + 1
  if (action === 'dec') return state - 1
  if (action === 'reset') return 0
  return state
}

function App() {
  const [count, dispatch] = useReducer(reducer, 0)

  return (
    <div>
      <h1>useReducer</h1>
      <p>计数：{count}</p>
      <button onClick={() => dispatch('inc')}>+1</button>
      <button onClick={() => dispatch('dec')}>-1</button>
      <button onClick={() => dispatch('reset')}>重置</button>
    </div>
  )
}

export default App`,
    },
    'step-16': {
      starter: `import { useState } from 'react'

// 任务 1：返回当前值和切换函数
function useToggle(initial = false) {
  const [value, setValue] = useState(initial)

  return [value, () => {}]
}

function App() {
  const [on, toggle] = useToggle()

  return (
    <div>
      <h1>自定义 Hook</h1>
      <p>状态：{on ? '开' : '关'}</p>
      {/* 任务 2：点击按钮时调用 toggle */}
      <button>切换</button>
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function useToggle(initial = false) {
  const [value, setValue] = useState(initial)

  return [value, () => setValue((v) => !v)]
}

function App() {
  const [on, toggle] = useToggle()

  return (
    <div>
      <h1>自定义 Hook</h1>
      <p>状态：{on ? '开' : '关'}</p>
      <button onClick={toggle}>切换</button>
    </div>
  )
}

export default App`,
    },
    'step-17': {
      starter: `import { useEffect, useState } from 'react'

function fetchUser() {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ name: '小明', role: '开发者' }), 500),
  )
}

function App() {
  const [user, setUser] = useState(null)

  // 任务：组件挂载时加载用户数据
  // useEffect(() => { ... }, [])

  if (!user) return <p>加载中...</p>

  return (
    <div>
      <h1>数据请求</h1>
      <p>
        {user.name} - {user.role}
      </p>
    </div>
  )
}

export default App`,
      solution: `import { useEffect, useState } from 'react'

function fetchUser() {
  return new Promise((resolve) =>
    setTimeout(() => resolve({ name: '小明', role: '开发者' }), 500),
  )
}

function App() {
  const [user, setUser] = useState(null)

  useEffect(() => {
    fetchUser().then(setUser)
  }, [])

  if (!user) return <p>加载中...</p>

  return (
    <div>
      <h1>数据请求</h1>
      <p>
        {user.name} - {user.role}
      </p>
    </div>
  )
}

export default App`,
    },
    'step-18': {
      starter: `import { useMemo, useState } from 'react'

const items = ['React', 'Vue', 'Angular', 'Svelte']

function App() {
  const [query, setQuery] = useState('')

  // 任务：用 useMemo 根据 query 过滤 items
  const visible = items

  return (
    <div>
      <h1>useMemo</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="搜索..."
      />
      <ul>
        {visible.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default App`,
      solution: `import { useMemo, useState } from 'react'

const items = ['React', 'Vue', 'Angular', 'Svelte']

function App() {
  const [query, setQuery] = useState('')

  const visible = useMemo(
    () =>
      items.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase()),
      ),
    [query],
  )

  return (
    <div>
      <h1>useMemo</h1>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="搜索..."
      />
      <ul>
        {visible.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default App`,
    },
  },
}
