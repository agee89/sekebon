---
description: Animation standards untuk Sekebon
---

# Animation Patterns

## Duration Standards

| Type | Duration | Easing | Use Case |
|------|----------|--------|----------|
| Micro | 150-200ms | ease-out | Hover, focus |
| Transition | 250-300ms | ease-in-out | Page, modal |
| Emphasis | 400-500ms | spring | Attention |

## Framer Motion Patterns

### Page Transition
```tsx
const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
}

const pageTransition = {
  type: "tween",
  ease: "anticipate",
  duration: 0.3
}
```

### Modal/Dialog
```tsx
const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 }
}
```

### List Item
```tsx
const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0 }
}
```

## AutoAnimate

Use for simple lists:
```tsx
import { useAutoAnimate } from '@formkit/auto-animate/react'

const [parent] = useAutoAnimate()
<ul ref={parent}>
  {items.map(item => <li key={item.id}>{item.name}</li>)}
</ul>
```

## Rules
- Use Framer Motion for complex/custom animations
- Use AutoAnimate for simple list animations
- Always respect reduced-motion preference
- Document new patterns in design-system.md
