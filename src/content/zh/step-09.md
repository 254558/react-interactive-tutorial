# 子组件向父组件通信

```jsx
<Button onPick={setPicked} />
function Button({ onPick }) {
  return <button onClick={() => onPick('react')}>Pick</button>
}
```

> **任务**
>
> 1. 在 `ColorButton` 中调用 `onPick(color)`
> 2. 从 `App` 传入 `onPick`，更新 `picked`
