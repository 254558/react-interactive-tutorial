# Form Binding

Keep an input in sync with state using `value` and `onChange`:

```jsx
<input value={name} onChange={(e) => setName(e.target.value)} />
```

> **Your task**
>
> Make the input controlled by `name`. The greeting should update as you type.
