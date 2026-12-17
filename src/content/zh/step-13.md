# 组件组合

```jsx
function Card({ title, children }) {
  return (
    <div>
      <h2>{title}</h2>
      {children}
    </div>
  )
}

<Card title="Hello">Content</Card>
```

> **任务**
>
> 1. 在 `Card` 中渲染 `children`
> 2. 在 `<Card>` 中放入内容
