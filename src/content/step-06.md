# Event Handling

Pass a function to `onClick`. Use `useState` to store data that changes:

```jsx
const [count, setCount] = useState(0)
<button onClick={() => setCount(count + 1)}>{count}</button>
```

> **Your task**
>
> Make the buttons add 1 and subtract 1 from `count`.
