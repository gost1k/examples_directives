# v-badge directive (Vue 3)

Минимальный пример директивы, которая добавляет бейдж с цифрой к любому
элементу. Показаны аргументы, модификаторы и объект‑конфиг.

## Запуск

```bash
npm install
npm run dev
```

## Быстрый пример

```vue
<button
  v-badge:bottom-left.outline="{
    value: 7,
    color: '#2563eb',
    size: 18
  }"
>
  Settings
</button>
```

## Аргументы (позиция)

`top-right` | `bottom-left`

```vue
<button v-badge:top-right="3">Inbox</button>
```

## Модификаторы

`dot` — точка без текста  
`outline` — прозрачный фон, видна рамка

```vue
<span v-badge:top-right.dot="{ color: '#22c55e' }">Online</span>
```

## Объект‑конфиг

```ts
{
  value: number | string | null,
  color: string, // фон
  size: number   // диаметр
}
```

## Где смотреть код

- Директива: `src/directives/vBadge.js`
- Примеры: `src/App.vue`
