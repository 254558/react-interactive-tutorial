# 自定义 Hook

```jsx
function useToggle(initial = false) {
  const [value, setValue] = useState(initial)
  return [value, () => setValue((v) => !v)]
}

const [on, toggle] = useToggle()
<button onClick={toggle}>{on ? '开' : '关'}</button>
```

> **任务**
>
> 1. 让 `useToggle` 返回当前值和切换函数
> 2. 点击按钮时调用 `toggle`
