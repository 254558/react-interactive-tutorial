# Context

```jsx
const ThemeContext = createContext('dark')

function ThemedText() {
  const theme = useContext(ThemeContext)
  return <p>当前主题：{theme}</p>
}

<ThemeContext.Provider value="light">
  <ThemedText />
</ThemeContext.Provider>
```

> **任务**
>
> 1. 在 `ThemedText` 中使用 `useContext(ThemeContext)`
> 2. 在 Provider 中渲染 `<ThemedText />`
