---
description: How to create a new reusable component in Sekebon
---

# Component Creation Workflow

## Prerequisites
- [ ] Component need identified
- [ ] Check if shadcn/ui has similar component
- [ ] Check component-library.md for existing patterns

## Steps

1. **Check Existing**
   - Review shadcn/ui components first
   - Check component-library.md for similar component
   - If exists, use/extend it

2. **If New Component Needed**
   - Confirm with user if design system pattern
   - Get approval for new pattern

3. **Create Component**
   // turbo-all
   ```bash
   # Create component file
   mkdir -p frontend/src/components/ui
   touch frontend/src/components/ui/[ComponentName].tsx
   ```

4. **Implement**
   - TypeScript types for all props
   - Use Tailwind CSS for styling
   - Use cva for variants
   - Use Lucide React for icons (NO emoji)
   - Add ARIA attributes
   - Make keyboard navigable

5. **Add States**
   - Default, hover, active, focus, disabled
   - All variants documented

6. **Document**
   Update component-library.md:
   ```markdown
   ## ComponentName
   **Location**: `frontend/src/components/ui/ComponentName.tsx`
   **Props**: [table of props]
   **Variants**: [list variants]
   **Usage Example**: [code example]
   ```

7. **Test**
   - Create Vitest test
   - Test keyboard navigation
   - Test all variants
