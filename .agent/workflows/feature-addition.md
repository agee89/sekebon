---
description: How to add a new feature to Sekebon
---

# Feature Addition Workflow

## Prerequisites
- [ ] Feature requirements clear
- [ ] User personas understood
- [ ] User flow mapped

## Steps

1. **Requirements Gathering**
   - Confirm feature scope with user
   - Identify affected screens
   - Map user flow

2. **Update Documentation**
   - Add to feature-map.md
   - Add to user-flows.md
   - Document UX success criteria

3. **Design Phase**
   - Design UI for each screen
   - Identify new components needed
   - Identify data types needed
   - Get user approval

4. **MSW Setup**
   - Create mock endpoints
   - Add faker data generators
   - Document in mock-contracts.md

5. **Implementation**
   - Follow screen-creation.md for each screen
   - Follow component-creation.md for each component
   - Use TanStack Query for data fetching
   - Use Zustand for client state

6. **Quality Gates**
   - [ ] Loading state (skeleton)
   - [ ] Error state (message + retry)
   - [ ] Empty state (illustration + CTA)
   - [ ] Mobile responsive
   - [ ] Keyboard navigable
   - [ ] Accessible (WCAG 2.1 AA)
   - [ ] Tests written

7. **Documentation Update**
   - Update feature-map.md: Status = Done
   - Update component-library.md
   - Update design-system.md if new patterns
   - Update project-memory.md
