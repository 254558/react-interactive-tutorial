# 数据请求

```jsx
useEffect(() => {
  fetchUser().then(setUser)
}, [])
```

> **任务**
>
> 组件挂载时加载用户数据，让页面显示名字而不是“加载中...”。
