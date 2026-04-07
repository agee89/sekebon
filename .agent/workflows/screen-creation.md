---
description: How to create a new screen/page in Sekebon
---

# Screen Creation Workflow

## Prerequisites
- [ ] Screen documented in feature-map.md
- [ ] User flow documented in user-flows.md
- [ ] Design system loaded

## Steps

1. **Confirm Requirements**
   - Review feature-map.md for screen description
   - Check user-flows.md for user journey
   - Ask user if any ambiguity exists

2. **Design UI First**
   - Sketch/describe UI layout
   - Identify data needed on screen
   - Get user approval on layout

3. **Create Types**
   - Create types ONLY for displayed data
   - Types go in `frontend/src/types/`

4. **Create MSW Handler**
   // turbo-all
   ```bash
   # Create handler file
   touch frontend/src/mocks/handlers/[feature].ts
   ```
   - Add mock endpoint with @faker-js/faker
   - Document in mock-contracts.md

5. **Create Page Component**
   - Use TanStack Router for routing
   - Use React 19 Suspense for loading
   - Add to routes in `frontend/src/routes/`

6. **Add States**
   - Loading state (Skeleton)
   - Error state (message + retry)
   - Empty state (illustration + CTA)
   - Success state (full UI)

7. **Test**
   - Keyboard navigation works
   - Mobile responsive
   - Screen reader compatible

8. **Document**
   - Update feature-map.md: Status = Done
   - Update component-library.md if new components
