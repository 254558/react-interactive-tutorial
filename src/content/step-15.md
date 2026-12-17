# useReducer

```jsx
function reducer(state, action) {
  if (action === 'inc') return state + 1
  return state
}

const [count, dispatch] = useReducer(reducer, 0)
<button onClick={() => dispatch('inc')}>{count}</button>
```

> **Task**
>
> 1. Handle `'inc'`, `'dec'` and `'reset'` in `reducer`
> 2. Dispatch the matching action from each button
