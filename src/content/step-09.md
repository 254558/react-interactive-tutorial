# Child-to-Parent Communication

```jsx
<Button onPick={setPicked} />
function Button({ onPick }) {
  return <button onClick={() => onPick('react')}>Pick</button>
}
```

> **Task**
>
> 1. Call `onPick(color)` in `ColorButton`
> 2. Pass `onPick` from `App` to update `picked`
