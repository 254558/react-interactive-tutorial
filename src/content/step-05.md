# List Rendering

Use `map()` to render arrays, and give each item a unique `key`:

```jsx
{fruits.map((fruit) => <li key={fruit.id}>{fruit.name}</li>)}
```

> **Your task**
>
> Render `fruits` as a list showing each name and price, with `key={fruit.id}`.
