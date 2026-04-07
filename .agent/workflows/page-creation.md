---
description: Step by step untuk membuat halaman baru di Sekebon
---

# Page Creation Workflow

## Prerequisites
- [ ] Page sudah ada di feature-map.md
- [ ] Route sudah ditentukan
- [ ] User flow sudah jelas

## Steps

1. **Update feature-map.md**
   Status: In Progress

2. **Create Route File**
   // turbo
   ```bash
   touch frontend/src/routes/[route-path].lazy.tsx
   ```

3. **Create Page Component**
   - Import dari shadcn/ui
   - Setup TanStack Router route
   - Add loading boundary dengan Suspense

4. **Create MSW Handler** (jika ada data)
   - Handler di `frontend/src/mocks/handlers/`
   - Generator di `frontend/src/mocks/data/`
   - Update mock-contracts.md

5. **Implement Page States**
   - Loading (Skeleton)
   - Error (message + action)
   - Empty (illustration + CTA)
   - Success (full UI)

6. **Link Update Checklist**
   - [ ] Navigation links updated
   - [ ] Breadcrumbs if applicable
   - [ ] Related pages linked
   - [ ] 404 fallback handled

7. **Test**
   - Desktop + Mobile responsive
   - Keyboard navigation
   - Screen reader

8. **Documentation**
   - Update feature-map.md: Status = Done
   - Update component-library.md jika ada komponen baru
