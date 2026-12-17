# Side Effects & useEffect

Run code after render with `useEffect`. The dependency array controls when it runs:

```jsx
useEffect(() => {
  document.title = `You clicked ${count} times`
}, [count])
```

> **Your task**
>
> Update `document.title` to `You clicked {count} times` whenever `count` changes. Then check the browser tab.
