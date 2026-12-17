# useMemo

```jsx
const visible = useMemo(
  () => items.filter((item) => item.includes(query)),
  [query],
)
```

> **任务**
>
> 用 `useMemo` 根据 `query` 过滤 `items`。
