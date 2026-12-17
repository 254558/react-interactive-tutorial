# Custom Hook

```jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  return [value, () => setValue((v) => !v)]
}

const [on, toggle] = useToggle()
<button onClick={toggle}>{on ? 'ON' : 'OFF'}</button>
```

> **Task**
>
> 1. Return the value and a toggle function from `useToggle`
> 2. Call `toggle` when the button is clicked
