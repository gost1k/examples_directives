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
  v-badge:bottom-left.outline.square="{
    value: 7,
    color: '#2563eb',
    textColor: '#ffffff',
    size: 18,
    thickness: 2,
    offset: [0, 0],
    max: 9,
    clean: false
  }"
>
  Settings
</button>
```

## Аргументы (позиция)

`top-right` | `top-left` | `bottom-right` | `bottom-left`

```vue
<button v-badge:top-right="3">Inbox</button>
```

## Модификаторы

`dot` — точка без текста  
`outline` — прозрачный фон, видна рамка  
`square` — скругленный квадрат  
`static` — бейдж в потоке (не absolute)  
`hide` — принудительно скрыть  
`clean` — скрыть при пустом/нулевом значении

```vue
<span v-badge:top-right.dot="{ color: '#22c55e' }">Online</span>
```

## Объект‑конфиг

```ts
{
  value: number | string | null,
  color: string,       // фон
  textColor: string,   // текст
  size: number,        // диаметр
  thickness: number,   // толщина рамки
  offset: number | [x, y] | { x, y },
  max: number | null,  // 9 -> 9+
  clean: boolean       // скрывать пустой/нулевой
}
```

## Где смотреть код

- Директива: `src/directives/vBadge.js`
- Примеры: `src/App.vue`
