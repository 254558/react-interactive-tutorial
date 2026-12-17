import { advancedCodeByStep } from './stepsAdvanced'

const descriptionModules = {
  en: import.meta.glob('./content/step-*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
  zh: import.meta.glob('./content/zh/step-*.md', {
    query: '?raw',
    import: 'default',
    eager: true,
  }),
}

const codeByStep = {
  en: {
    'step-01': {
      starter: `function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>Try changing the text above.</p>
    </div>
  )
}

export default App`,
    },
    'step-02': {
      starter: `function App() {
  const name = 'React'
  const year = 2026

  return (
    <div>
      <h1>Hello, React!</h1>
      <p>The year is ____, and React is ____ years old.</p>
    </div>
  )
}

export default App`,
      solution: `function App() {
  const name = 'React'
  const year = 2026

  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>The year is {year}, and React is {year - 2013} years old.</p>
    </div>
  )
}

export default App`,
    },
    'step-03': {
      starter: `function App() {
  const url = 'https://react.dev'
  const isDisabled = true

  return (
    <div>
      <h1>Attribute Binding</h1>
      <p>
        Official docs: <a href="https://example.com">react.dev</a>
      </p>
      <button disabled={false}>Submit</button>
      <p className="note">The button should be disabled right now</p>
    </div>
  )
}

export default App`,
      solution: `function App() {
  const url = 'https://react.dev'
  const isDisabled = true

  return (
    <div>
      <h1>Attribute Binding</h1>
      <p>
        Official docs: <a href={url}>react.dev</a>
      </p>
      <button disabled={isDisabled}>Submit</button>
      <p className="note">The button should be disabled right now</p>
    </div>
  )
}

export default App`,
    },
    'step-04': {
      starter: `function App() {
  const isLoggedIn = false
  const unread = 3

  return (
    <div>
      <h1>Conditional Rendering</h1>

      {/* Task 1: use a ternary operator to show login status based on isLoggedIn */}
      <p>Login status should show here</p>

      {/* Task 2: only show the line below when unread is greater than 0 */}
      <p>You have {unread} unread messages</p>
    </div>
  )
}

export default App`,
      solution: `function App() {
  const isLoggedIn = false
  const unread = 3

  return (
    <div>
      <h1>Conditional Rendering</h1>

      {isLoggedIn ? <p>Welcome back! </p> : <p>Please log in </p>}

      {unread > 0 && <p>You have {unread} unread messages</p>}
    </div>
  )
}

export default App`,
    },
    'step-05': {
      starter: `function App() {
  const fruits = [
    { id: 1, name: 'Apple', price: 5 },
    { id: 2, name: 'Banana', price: 3 },
    { id: 3, name: 'Grapes', price: 12 },
    { id: 4, name: 'Strawberry', price: 18 },
  ]

  return (
    <div>
      <h1>Fruit List</h1>
      <ul>
        {/* Task: use map to render the fruits list */}
        <li>Just a placeholder item</li>
      </ul>
    </div>
  )
}

export default App`,
      solution: `function App() {
  const fruits = [
    { id: 1, name: 'Apple', price: 5 },
    { id: 2, name: 'Banana', price: 3 },
    { id: 3, name: 'Grapes', price: 12 },
    { id: 4, name: 'Strawberry', price: 18 },
  ]

  return (
    <div>
      <h1>Fruit List</h1>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>
            {fruit.name}: \${fruit.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App`,
    },
    'step-06': {
      starter: `import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Event Handling</h1>
      <p>You clicked {count} times</p>

      {/* Task: attach onClick handlers to the two buttons below */}
      <button>Click +1</button>
      <button>Click -1</button>
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>Event Handling</h1>
      <p>You clicked {count} times</p>

      <button onClick={() => setCount(count + 1)}>Click +1</button>
      <button onClick={() => setCount(count - 1)}>Click -1</button>
    </div>
  )
}

export default App`,
    },
    'step-07': {
      starter: `import { useState } from 'react'

function App() {
  const [name, setName] = useState('')

  return (
    <div>
      <h1>Form Binding</h1>

      {/* Task: turn the input into a controlled component */}
      <input placeholder="Type your name" />

      <p>Hello, {name || 'stranger'}!</p>
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function App() {
  const [name, setName] = useState('')

  return (
    <div>
      <h1>Form Binding</h1>

      <input
        placeholder="Type your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>Hello, {name || 'stranger'}!</p>
    </div>
  )
}

export default App`,
    },
    'step-08': {
      starter: `// Task 1: update the Welcome component to accept a name prop
function Welcome() {
  return <p>Welcome, ____!</p>
}

function App() {
  return (
    <div>
      <h1>Components & Props</h1>
      {/* Task 2: render Welcome for "Alice" and "Bob" */}
      <p>Two greetings should show here</p>
    </div>
  )
}

export default App`,
      solution: `function Welcome({ name }) {
  return <p>Welcome, {name}!</p>
}

function App() {
  return (
    <div>
      <h1>Components & Props</h1>
      <Welcome name="Alice" />
      <Welcome name="Bob" />
    </div>
  )
}

export default App`,
    },
    'step-09': {
      starter: `import { useState } from 'react'

function ColorButton({ color, onPick }) {
  return (
    <button
      className="color-btn"
      style={{ backgroundColor: color }}
      onClick={() => {
        /* Task 1: call onPick(color) */
      }}
    >
      {color}
    </button>
  )
}

function App() {
  const [picked, setPicked] = useState('Nothing yet')
  const colors = ['#61dafb', '#f97316', '#a855f7']

  return (
    <div>
      <h1>Child-to-Parent Communication</h1>
      <p>You picked: {picked}</p>
      {/* Task 2: pass onPick to ColorButton to update picked */}
      {colors.map((color) => (
        <ColorButton key={color} color={color} onPick={() => {}} />
      ))}
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function ColorButton({ color, onPick }) {
  return (
    <button
      className="color-btn"
      style={{ backgroundColor: color }}
      onClick={() => onPick(color)}
    >
      {color}
    </button>
  )
}

function App() {
  const [picked, setPicked] = useState('Nothing yet')
  const colors = ['#61dafb', '#f97316', '#a855f7']

  return (
    <div>
      <h1>Child-to-Parent Communication</h1>
      <p>You picked: {picked}</p>
      {colors.map((color) => (
        <ColorButton
          key={color}
          color={color}
          onPick={(pickedColor) => setPicked(pickedColor)}
        />
      ))}
    </div>
  )
}

export default App`,
    },
    'step-10': {
      starter: `import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  // Task: update document.title whenever count changes

  return (
    <div>
      <h1>Side Effects & useEffect</h1>
      <p>Clicks: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <p className="note">Watch the browser tab title</p>
    </div>
  )
}

export default App`,
      solution: `import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = \`You clicked \${count} times\`
  }, [count])

  return (
    <div>
      <h1>Side Effects & useEffect</h1>
      <p>Clicks: {count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <p className="note">Watch the browser tab title</p>
    </div>
  )
}

export default App`,
    },
    'step-11': {
      starter: `import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.done ? 'done' : ''}>
      <label>
        {/* Task 4: bind checked and onChange */}
        <input type="checkbox" />
        {todo.text}
      </label>
      <button onClick={() => { /* Task 4: call onDelete(todo.id) */ }}>
        Delete
      </button>
    </li>
  )
}

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', done: false },
    { id: 2, text: 'Finish the tutorial', done: true },
  ])
  const [text, setText] = useState('')

  function addTodo(e) {
    e.preventDefault()
    if (!text.trim()) return
    // Task 1: add the new todo to the list
    setText('')
  }

  function toggleTodo(id) {
    // Task 2: toggle the done flag of the matching todo
  }

  function deleteTodo(id) {
    // Task 3: delete the matching todo
  }

  return (
    <div>
      <h1>Todo List</h1>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      {todos.length === 0 ? (
        <p>All done!</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.done ? 'done' : ''}>
      <label>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        {todo.text}
      </label>
      <button onClick={() => onDelete(todo.id)}>Delete</button>
    </li>
  )
}

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Learn React', done: false },
    { id: 2, text: 'Finish the tutorial', done: true },
  ])
  const [text, setText] = useState('')

  function addTodo(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos([...todos, { id: Date.now(), text: trimmed, done: false }])
    setText('')
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  return (
    <div>
      <h1>Todo List</h1>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      {todos.length === 0 ? (
        <p>All done!</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default App`,
    },
  },

  zh: {
    'step-01': {
      starter: `function App() {
  return (
    <div>
      <h1>你好，React！</h1>
      <p>试着修改这行文字，右侧预览会立刻更新。</p>
    </div>
  )
}

export default App`,
    },
    'step-02': {
      starter: `function App() {
  const name = 'React'
  const year = 2026

  return (
    <div>
      <h1>你好，React！</h1>
      <p>今年是 ____ 年，React 已经 ____ 岁了。</p>
    </div>
  )
}

export default App`,
      solution: `function App() {
  const name = 'React'
  const year = 2026

  return (
    <div>
      <h1>你好，{name}！</h1>
      <p>今年是 {year} 年，React 已经 {year - 2013} 岁了。</p>
    </div>
  )
}

export default App`,
    },
    'step-03': {
      starter: `function App() {
  const url = 'https://react.dev'
  const isDisabled = true

  return (
    <div>
      <h1>属性绑定</h1>
      <p>
        官方文档：<a href="https://example.com">react.dev</a>
      </p>
      <button disabled={false}>提交</button>
      <p className="note">按钮现在应该是禁用状态</p>
    </div>
  )
}

export default App`,
      solution: `function App() {
  const url = 'https://react.dev'
  const isDisabled = true

  return (
    <div>
      <h1>属性绑定</h1>
      <p>
        官方文档：<a href={url}>react.dev</a>
      </p>
      <button disabled={isDisabled}>提交</button>
      <p className="note">按钮现在应该是禁用状态</p>
    </div>
  )
}

export default App`,
    },
    'step-04': {
      starter: `function App() {
  const isLoggedIn = false
  const unread = 3

  return (
    <div>
      <h1>条件渲染</h1>

      {/* 任务 1：用三元运算符根据 isLoggedIn 显示不同内容 */}
      <p>这里应该显示登录状态</p>

      {/* 任务 2：只有 unread 大于 0 时才显示下面这行 */}
      <p>你有 {unread} 条未读消息</p>
    </div>
  )
}

export default App`,
      solution: `function App() {
  const isLoggedIn = false
  const unread = 3

  return (
    <div>
      <h1>条件渲染</h1>

      {isLoggedIn ? <p>欢迎回来！</p> : <p>请先登录 </p>}

      {unread > 0 && <p>你有 {unread} 条未读消息</p>}
    </div>
  )
}

export default App`,
    },
    'step-05': {
      starter: `function App() {
  const fruits = [
    { id: 1, name: '苹果', price: 5 },
    { id: 2, name: '香蕉', price: 3 },
    { id: 3, name: '葡萄', price: 12 },
    { id: 4, name: '草莓', price: 18 },
  ]

  return (
    <div>
      <h1>水果清单</h1>
      <ul>
        {/* 任务：用 map 渲染 fruits 列表 */}
        <li>这里只有一项占位内容</li>
      </ul>
    </div>
  )
}

export default App`,
      solution: `function App() {
  const fruits = [
    { id: 1, name: '苹果', price: 5 },
    { id: 2, name: '香蕉', price: 3 },
    { id: 3, name: '葡萄', price: 12 },
    { id: 4, name: '草莓', price: 18 },
  ]

  return (
    <div>
      <h1>水果清单</h1>
      <ul>
        {fruits.map((fruit) => (
          <li key={fruit.id}>
            {fruit.name}：¥{fruit.price}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App`,
    },
    'step-06': {
      starter: `import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>事件处理</h1>
      <p>你点了 {count} 次</p>

      {/* 任务：给下面两个按钮绑定 onClick */}
      <button>点我 +1</button>
      <button>点我 -1</button>
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <h1>事件处理</h1>
      <p>你点了 {count} 次</p>

      <button onClick={() => setCount(count + 1)}>点我 +1</button>
      <button onClick={() => setCount(count - 1)}>点我 -1</button>
    </div>
  )
}

export default App`,
    },
    'step-07': {
      starter: `import { useState } from 'react'

function App() {
  const [name, setName] = useState('')

  return (
    <div>
      <h1>表单绑定</h1>

      {/* 任务：把输入框变成受控组件 */}
      <input placeholder="输入你的名字" />

      <p>你好，{name || '陌生人'}！</p>
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function App() {
  const [name, setName] = useState('')

  return (
    <div>
      <h1>表单绑定</h1>

      <input
        placeholder="输入你的名字"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p>你好，{name || '陌生人'}！</p>
    </div>
  )
}

export default App`,
    },
    'step-08': {
      starter: `// 任务 1：让 Welcome 组件接收 name 属性
function Welcome() {
  return <p>欢迎，____！</p>
}

function App() {
  return (
    <div>
      <h1>组件与 Props</h1>
      {/* 任务 2：用 Welcome 组件渲染 Alice 和 Bob */}
      <p>这里应该显示两条欢迎语</p>
    </div>
  )
}

export default App`,
      solution: `function Welcome({ name }) {
  return <p>欢迎，{name}！</p>
}

function App() {
  return (
    <div>
      <h1>组件与 Props</h1>
      <Welcome name="Alice" />
      <Welcome name="Bob" />
    </div>
  )
}

export default App`,
    },
    'step-09': {
      starter: `import { useState } from 'react'

function ColorButton({ color, onPick }) {
  return (
    <button
      className="color-btn"
      style={{ backgroundColor: color }}
      onClick={() => {
        /* 任务 1：调用 onPick(color) */
      }}
    >
      {color}
    </button>
  )
}

function App() {
  const [picked, setPicked] = useState('还没有选择')
  const colors = ['#61dafb', '#f97316', '#a855f7']

  return (
    <div>
      <h1>子组件向父组件通信</h1>
      <p>你选择了：{picked}</p>
      {/* 任务 2：给 ColorButton 传 onPick，点击后更新 picked */}
      {colors.map((color) => (
        <ColorButton key={color} color={color} onPick={() => {}} />
      ))}
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function ColorButton({ color, onPick }) {
  return (
    <button
      className="color-btn"
      style={{ backgroundColor: color }}
      onClick={() => onPick(color)}
    >
      {color}
    </button>
  )
}

function App() {
  const [picked, setPicked] = useState('还没有选择')
  const colors = ['#61dafb', '#f97316', '#a855f7']

  return (
    <div>
      <h1>子组件向父组件通信</h1>
      <p>你选择了：{picked}</p>
      {colors.map((color) => (
        <ColorButton
          key={color}
          color={color}
          onPick={(pickedColor) => setPicked(pickedColor)}
        />
      ))}
    </div>
  )
}

export default App`,
    },
    'step-10': {
      starter: `import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  // 任务：当 count 变化时更新 document.title

  return (
    <div>
      <h1>副作用与 useEffect</h1>
      <p>点击次数：{count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <p className="note">观察浏览器标签页的标题</p>
    </div>
  )
}

export default App`,
      solution: `import { useEffect, useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  useEffect(() => {
    document.title = \`你点了 \${count} 次\`
  }, [count])

  return (
    <div>
      <h1>副作用与 useEffect</h1>
      <p>点击次数：{count}</p>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <p className="note">观察浏览器标签页的标题</p>
    </div>
  )
}

export default App`,
    },
    'step-11': {
      starter: `import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.done ? 'done' : ''}>
      <label>
        {/* 任务 4：绑定 checked 和 onChange */}
        <input type="checkbox" />
        {todo.text}
      </label>
      <button onClick={() => { /* 任务 4：调用 onDelete(todo.id) */ }}>
        删除
      </button>
    </li>
  )
}

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: '学 React', done: false },
    { id: 2, text: '完成互动教程', done: true },
  ])
  const [text, setText] = useState('')

  function addTodo(e) {
    e.preventDefault()
    if (!text.trim()) return
    // 任务 1：把新待办加入列表
    setText('')
  }

  function toggleTodo(id) {
    // 任务 2：切换对应待办的 done 状态
  }

  function deleteTodo(id) {
    // 任务 3：删除对应待办
  }

  return (
    <div>
      <h1>待办清单</h1>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="今天要做什么？"
        />
        <button type="submit">添加</button>
      </form>
      {todos.length === 0 ? (
        <p>全部完成啦</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default App`,
      solution: `import { useState } from 'react'

function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className={todo.done ? 'done' : ''}>
      <label>
        <input
          type="checkbox"
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
        />
        {todo.text}
      </label>
      <button onClick={() => onDelete(todo.id)}>删除</button>
    </li>
  )
}

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: '学 React', done: false },
    { id: 2, text: '完成互动教程', done: true },
  ])
  const [text, setText] = useState('')

  function addTodo(e) {
    e.preventDefault()
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos([...todos, { id: Date.now(), text: trimmed, done: false }])
    setText('')
  }

  function toggleTodo(id) {
    setTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  function deleteTodo(id) {
    setTodos(todos.filter((t) => t.id !== id))
  }

  return (
    <div>
      <h1>待办清单</h1>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="今天要做什么？"
        />
        <button type="submit">添加</button>
      </form>
      {todos.length === 0 ? (
        <p>全部完成啦</p>
      ) : (
        <ul>
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))}
        </ul>
      )}
    </div>
  )
}

export default App`,
    },
  },
}

function buildSteps(lang) {
  const modules = descriptionModules[lang]
  return Object.keys(modules)
    .sort()
    .map((file) => {
      const id = file.match(/step-\d+/)[0]
      const description = modules[file].trim()
      const titleMatch = description.match(/^#\s+(.+)$/m)
      const code = codeByStep[lang][id] ?? advancedCodeByStep[lang][id]
      return {
        id,
        title: titleMatch ? titleMatch[1].trim() : id,
        description,
        starter: code.starter,
        solution: code.solution ?? null,
      }
    })
}

export const stepsByLang = {
  en: buildSteps('en'),
  zh: buildSteps('zh'),
}
