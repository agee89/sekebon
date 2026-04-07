# UI-First Methodology

## Process
1. Design UI (mockup/wireframe)
2. Extract displayed data
3. Create types for UI data only
4. Mock API with MSW returning that data
5. Implement component with React 19
6. Add all UX states (loading via Suspense)
7. Test user interactions with Vitest + RTL

## Example: Product Card

```
UI Mockup:
┌─────────────────┐
│   [Image]       │
│ Product Name    │
│ $99.99         │
│ [Add to Cart]  │
└─────────────────┘

→ Data Type:
interface ProductCard {
  id: string
  name: string
  price: number
  image: string
}

→ DO NOT ADD:
- sku (not shown)
- description (not shown)
- category (not shown)
- createdAt (backend concern)
- inventory (backend concern)
```

## Stack Integration
- State: Zustand for client, TanStack Query for server
- Forms: React Hook Form + Zod
- Animations: Framer Motion or AutoAnimate
- Loading: React 19 Suspense + shadcn/ui Skeleton
- Routing: TanStack Router with loaders

## Anti-Pattern
- Creating types before UI design
- Adding fields "just in case"
- Designing backend structure
