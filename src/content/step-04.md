# Conditional Rendering

```jsx
{isLoggedIn ? <p>Welcome back</p> : <p>Please log in</p>}
{unread > 0 && <p>{unread} unread</p>}
```

> **Task**
>
> 1. Show "Welcome back! " or "Please log in " based on `isLoggedIn`
> 2. Show the unread line only when `unread > 0`
