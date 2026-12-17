const descriptionModules = import.meta.glob('./content/step-*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

const codeByStep = {
  'step-01': {
    starter: `function App() {
  return (
    <div>
      <h1>Hello, React!</h1>
      <p>Try editing this text and watch the preview update instantly.</p>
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
      <p>You have {unread} unread messages 🔔</p>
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

      {isLoggedIn ? <p>Welcome back! 👋</p> : <p>Please log in 🔐</p>}

      {unread > 0 && <p>You have {unread} unread messages 🔔</p>}
    </div>
  )
}

export default App`,
  },
  'step-05': {
    starter: `function App() {
  const fruits = [
    { id: 1, name: '🍎 Apple', price: 5 },
    { id: 2, name: '🍌 Banana', price: 3 },
    { id: 3, name: '🍇 Grapes', price: 12 },
    { id: 4, name: '🍓 Strawberry', price: 18 },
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
    { id: 1, name: '🍎 Apple', price: 5 },
    { id: 2, name: '🍌 Banana', price: 3 },
    { id: 3, name: '🍇 Grapes', price: 12 },
    { id: 4, name: '🍓 Strawberry', price: 18 },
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
      <p className="note">👀 Watch the browser tab title</p>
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
      <p className="note">👀 Watch the browser tab title</p>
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
      <h1>📝 Todo List</h1>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      {todos.length === 0 ? (
        <p>All done! 🎉</p>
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
      <h1>📝 Todo List</h1>
      <form onSubmit={addTodo}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What needs to be done?"
        />
        <button type="submit">Add</button>
      </form>
      {todos.length === 0 ? (
        <p>All done! 🎉</p>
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
}

export const steps = Object.keys(descriptionModules)
  .sort()
  .map((file) => {
    const id = file.match(/step-\d+/)[0]
    const description = descriptionModules[file].trim()
    const titleMatch = description.match(/^#\s+(.+)$/m)
    const code = codeByStep[id]
    return {
      id,
      title: titleMatch ? titleMatch[1].trim() : id,
      description,
      starter: code.starter,
      solution: code.solution ?? null,
    }
  })
