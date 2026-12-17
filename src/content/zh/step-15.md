# useReducer

```jsx
function reducer(state, action) {
  if (action === 'inc') return state + 1
  return state
}

const [count, dispatch] = useReducer(reducer, 0)
<button onClick={() => dispatch('inc')}>{count}</button>
```

> **任务**
>
> 1. 在 `reducer` 中处理 `'inc'`、`'dec'` 和 `'reset'`
> 2. 让每个按钮 dispatch 对应的 action
