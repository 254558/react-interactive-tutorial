# Conditional Rendering

Use JavaScript conditions in JSX:

```jsx
{isLoggedIn ? <p>Welcome back</p> : <p>Please log in</p>}
{unread > 0 && <p>You have {unread} unread messages</p>}
```

> **Your task**
>
> 1. Show "Welcome back! 👋" when `isLoggedIn` is `true`, otherwise "Please log in 🔐"
> 2. Show the unread line only when `unread > 0`
