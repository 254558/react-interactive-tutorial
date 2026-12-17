# useRef

```jsx
const inputRef = useRef(null)
<input ref={inputRef} />
<button onClick={() => inputRef.current.focus()}>Focus</button>
```

> **任务**
>
> 1. 用 `ref={inputRef}` 绑定到输入框
> 2. 点击按钮时让输入框获得焦点
