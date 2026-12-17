# 副作用与 useEffect

```jsx
useEffect(() => {
  document.title = `You clicked ${count} times`
}, [count])
```

> **任务**
>
> 当 `count` 变化时，把 `document.title` 设为 `你点了 {count} 次`。
