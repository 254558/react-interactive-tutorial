# Context

```jsx
const ThemeContext = createContext('dark')

function ThemedText() {
  const theme = useContext(ThemeContext)
  return <p>Theme: {theme}</p>
}

<ThemeContext.Provider value="light">
  <ThemedText />
</ThemeContext.Provider>
```

> **Task**
>
> 1. Use `useContext(ThemeContext)` in `ThemedText`
> 2. Render `<ThemedText />` inside the provider
