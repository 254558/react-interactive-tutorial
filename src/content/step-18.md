# useMemo

```jsx
const visible = useMemo(
  () => items.filter((item) => item.includes(query)),
  [query],
)
```

> **Task**
>
> Use `useMemo` to filter `items` by `query`.
