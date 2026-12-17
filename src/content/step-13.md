# Composition

```jsx
function Card({ title, children }) {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  )
}

<Card title="Hello">Content</Card>
```

> **Task**
>
> 1. Render `children` inside `Card`
> 2. Put some content inside `<Card>`
