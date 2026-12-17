# useRef

```jsx
const inputRef = useRef(null)
<input ref={inputRef} />
<button onClick={() => inputRef.current.focus()}>Focus</button>
```

> **Task**
>
> 1. Attach `ref={inputRef}` to the input
> 2. Focus the input when the button is clicked
