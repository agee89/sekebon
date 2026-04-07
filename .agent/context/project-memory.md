# Project Memory

Last Updated: 2026-01-10
Session Count: 7

## Current State
- Phase: Development (Refinement & Production Feature)
- Active Feature: Profile Setup & Comment UX
- Blocked On: None

## Tech Stack (Final)
- Framework: React 19 + TypeScript + Vite
- State: Zustand + TanStack Query
- Routing: TanStack Router (Lazy Loading Enabled)
- Styling: Tailwind CSS + shadcn/ui
- Mocking: MSW + @faker-js/faker
- Testing: Vitest + Playwright
- Validation: Valibot (Migrated from Zod)
- Format: Biome

## Design System (LinkedIn-Inspired)
- Primary: #0077B5 (LinkedIn Blue)
- Background: Warm gray (#F4F2EE) / Dark (#1B1F23)
- Cards: Border-only, no shadows (clean & minimal)
- Border Radius: rounded-lg (8px)
- Tone: Professional, trustworthy

## Completed Features
- [x] Project Setup (Vite + React 19)
- [x] Tailwind CSS + shadcn/ui configured
- [x] TanStack Router setup
- [x] MSW mocking foundation
- [x] Theme store (dark mode)
- [x] Landing page (social media hub style)
- [x] Login page (split layout)
- [x] Register page (split layout with benefits)
- [x] Error page (404/500)
- [x] Home/Feed page with 3-column layout
- [x] Profile setup page (Recreated & Verified)
- [x] LinkedIn Design System Migration
- [x] Messages / DM Feature
- [x] Settings Page (Facebook-style)
- [x] Landing Page Redesign (Social Hub)
- [x] Performance Optimization (Lazy Loading, Valibot)
- [x] Vercel Deployment (Preview & Production)

## Components Created
### UI Components (shadcn/ui)
- avatar.tsx
- badge.tsx
- button.tsx
- card.tsx
- input.tsx (with label & error props)
- progress.tsx
- scroll-area.tsx
- separator.tsx
- textarea.tsx
- switch.tsx

### App Components
- sidebar.tsx (LinkedIn card sections)
- right-panel.tsx (widget cards, user suggestions)
- post-card.tsx (LinkedIn actions: Suka, Komentar, Bagikan, Kirim)
- compose-box.tsx (expandable composer)
- landing-navbar.tsx (sticky nav with search)
- feed-preview.tsx (landing page posts with contributor badges)
- trending-preview.tsx (hot debates module)
- settings-sidebar.tsx (Facebook-style sidebar)
- profile-form.tsx, account-form.tsx, privacy-form.tsx

## MSW Handlers
- posts.ts (GET /api/posts, POST /api/posts, POST /api/posts/:id/like)
- users.ts
- iq-test.ts
- messages.ts
- profile.ts

## Stores
- themeStore.ts (dark mode toggle)
- iqTestStore.ts (IQ test state management)

## Session History

### Session 1 - 2026-01-09
Worked on: Project Initialization & Core Setup
Completed: Vite project setup, Tailwind + shadcn, MSW foundation, Landing/Login/Register/Error/Home pages

### Session 2 - 2026-01-09
Worked on: LinkedIn Design System Migration
Completed: Color palette, shadows, 4 components refactored, 5 pages refactored

### Session 3 - 2026-01-09
Worked on: Messages / Direct Messaging Feature
Completed: Messages page, Conversation List, Chat Window, Message Bubbles, MSW handlers

### Session 4 - 2026-01-09
Worked on: Settings Page & Landing Page Redesign
Decisions:
- Settings: Facebook-style "Individual Bordered Cards" layout
- Settings: Removed all shadows, border-only design
- Landing: Transformed from startup pitch to social media hub
- Landing: Two-column layout (value prop left, feed right)
- Landing: Reframed messaging from "IQ" to "kapasitas berpikir"
- Landing: Quality metrics instead of vanity metrics
- Landing: Intellectual reactions for landing preview only
Completed:
- Settings page with 4 tabs (Profile, Account, Privacy, Notifications)
- All settings forms use individual bordered cards
- Landing page complete redesign (above-the-fold)
- New components: landing-navbar, feed-preview, trending-preview
- Trust signal "Bagaimana ini bekerja?" section
- Contributor badges (Top Arguer, Contributor) for landing preview
Next:
- IQ Test Flow implementation
- Profile page enhancements
- Authentication flow

### Session 5 - 2026-01-10
Worked on: Performance Optimization & Vercel Deployment
Completed:
- **Optimization**: Bundle size reduced 697KB -> 225KB (68%↓).
- **Architecture**: Implemented route-based lazy loading (100% coverage).
- **Validation**: Migrated all forms from Zod to Valibot (saved 57KB).
- **Deployment**: Configured Vercel, Fix MSW for Production, Live Verification.
- **Workflow**: Created deployment and rollback workflows.
Next: 
- Implement IQ Test Logic (Real)
- Backend Integration (Python/FastAPI)
- Mobile responsiveness polish

### Session 6 - 2026-01-10
Worked on: Profile Setup Recreation, Comment UX, & Production Deployment
Decisions:
- **Comment UX**: Collapsible Nested Comments (Accordion style, default closed).
- **Profile Setup**: Re-implemented with Valibot & Native HTML Labels for reduced dependency.
Completed:
- **Recreated** `/profile/setup` page (missing previously) with interactive Avatar simulation.
- **Fixed** `useToast` and `Label` dependency errors by using native implementations/fallbacks.
- **Implemented** Collapsible/Toggleable Nested Comments.
- **Fixed** Build errors (unused imports, logic errors).
- **Deployed** to Vercel Production (`sekebon-frontend.vercel.app`).
Next:
- Integration with Real Backend
- Mobile responsiveness testing

### Session 7 - 2026-01-10
Worked on: Post Detail Refinement, Repost Logic, & Image Modal Polish
Decisions:
- **Post Stats**: Adopted LinkedIn style (Likes left, Comments/Reposts right).
- **Social Proof**: "User X dan 10 lainnya" logic for likes.
- **Image Modal**: Used "Smart Background" (blurred image) instead of black.
- **Repost Action**: Closing image modal before opening repost dialog.
Completed:
- **Refined** Post Detail page (Unified Card UI, Controlled ComposeBox).
- **Implemented** Mock Repost logic with `repostsCount`.
- **Removed** Hardcoded `demoPost`, switched to pure dynamic generation.
- **Optimized** Image Modal for mobile (Circular close button, better padding).
- **Implemented** Smart Background for Image Modal.
Next:
- Real API Integration
- Profile Page Repost verification
- Further mobile polish
