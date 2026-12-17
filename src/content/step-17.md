# Data Fetching

```jsx
useEffect(() => {
  fetchUser().then(setUser)
}, [])
```

> **Task**
>
> Load the user when the component mounts, so the page shows their name instead of "Loading...".
