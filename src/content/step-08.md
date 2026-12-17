# Components & Props

Components are functions that receive `props`:

```jsx
function Welcome({ name }) {
  return <p>Welcome, {name}!</p>
}

<Welcome name="Alice" />
```

> **Your task**
>
> 1. Accept `name` in `Welcome` and render it
> 2. Render `<Welcome name="Alice" />` and `<Welcome name="Bob" />`
