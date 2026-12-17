# Child-to-Parent Communication

Pass a callback down as a prop so a child can update the parent:

```jsx
function Button({ onPick }) {
  return <button onClick={() => onPick('react')}>Pick</button>
}

<Button onPick={setPicked} />
```

> **Your task**
>
> 1. Call `onPick(color)` when `ColorButton` is clicked
> 2. Pass an `onPick` handler from `App` so `picked` updates to the clicked color
