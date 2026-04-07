# Design Decisions Log

## 2026-01-09 - Project Initialization
**Context**: Starting new Sekebon project - social media with IQ gating
**Decision**: Follow ProjectFE_INIT.md governance with immutable tech stack
**Rationale**: Ensures consistency and quality across development
**Alternatives Considered**: None - governance is mandatory
**Impact**: All future development follows established patterns

## 2026-01-09 - Color Palette Selection (SUPERSEDED)
**Context**: Need to define primary UI colors
**Decision**: Twitter-inspired palette (Blue primary, Dark mode support)
**Rationale**: IDE.md specifies Twitter-like UX, blue conveys trust/intelligence
**Alternatives Considered**: Custom palette
**Impact**: All UI components use this palette
**Status**: SUPERSEDED by LinkedIn Design System Migration

## 2026-01-09 - LinkedIn Design System Migration
**Context**: User requested design change from Twitter-inspired to LinkedIn-inspired for more professional appearance
**Decision**: Adopt LinkedIn design system with:
- Primary color: #0077B5 (LinkedIn Blue)
- Background: Warm gray (#F4F2EE) instead of pure white
- Cards with subtle shadows and elevation
- Rounded corners: rounded-lg (8-12px) instead of rounded-full
- Professional, enterprise-oriented tone
**Rationale**: 
- LinkedIn's design conveys professionalism and trust
- Better suited for an IQ-focused platform with intellectual discussions
- Warm gray background reduces eye strain and adds sophistication
**Alternatives Considered**: 
- Keep Twitter design (rejected - user preference)
- Custom hybrid design (rejected - consistency concerns)
**Impact**: 
- All existing components and pages refactored
- New color palette in index.css
- Design system documentation updated

## 2026-01-09 - Messages / Direct Messaging Feature
**Context**: need a UI for private conversations
**Decision**: 
- **Split View Layout**: Sidebar list + Main chat window. Optimized for desktop but responsive.
- **Input**: Use `Textarea` (multi-line) instead of `Input` (single-line) for better typing experience.
- **Auto-Scroll**: Robust `scrollIntoView` with dummy anchor.
- **Settings UI**: Adopt Facebook-style "Clean List" layout.
  - Sidebar: Minimalist, transparent background, rounded hover states.
  - Content: Focus on content rows or subtle sections rather than heavy cards.
**Rationale**: 
- Standard messaging UX pattern users expect.
- Facebook's settings layout is widely understood and handles density well.
**Status**: COMPLETED

## 2026-01-09 - Settings Page (Individual Bordered Cards)
**Context**: Settings page needed refinement for consistency with design system
**Decision**: 
- Use **border-only cards** (no shadows) for all settings items
- Each setting displayed in its own bordered, rounded card
- White (`bg-card`) background for all items
- Compact sidebar with `py-3` padding, `hover:bg-secondary` states
**Rationale**: 
- Matches LinkedIn design system's "clean & minimal" approach
- Easier visual scanning for users
**Status**: COMPLETED

## 2026-01-09 - Landing Page Redesign (Social Hub)
**Context**: Landing page looked like a "startup pitch" — needed to feel like an active social media platform
**Decision**: 
- **Two-column layout**: Value prop + CTA (left), Live feed preview (right)
- **Above-the-fold**: Everything visible without scrolling
- **Quality metrics** instead of vanity stats (e.g., "8+ argumen/diskusi" vs "12.000+ diskusi")
- **Messaging reframe**: "IQ terverifikasi" → "kapasitas berpikir berbasis kontribusi"
- **Contributor badges**: "Top Arguer" / "Contributor" instead of "IQ 138"
- **Intellectual reactions** (landing preview only): Insightful, Sourced, Discuss
- **Trust signal**: "Bagaimana ini bekerja?" explainer section
**Rationale**: 
- IQ is controversial; contribution-based badges are more credible
- Quality metrics appeal to intellectual target audience
- Two-column with feed preview makes platform feel "alive"
**Scope**: Landing page ONLY — main post-card.tsx kept original IQ badge and Twitter-style reactions
**Status**: COMPLETED

## 2026-01-09 - Architecture & Performance Optimization
**Context**: Initial bundle size was large (697KB) with heavy dependencies.
**Decision**:
- **Lazy Loading**: Route-based splitting for all heavy pages (Home, Profile, Messages, etc.).
- **Validation**: Migrated from **Zod** (heavy) to **Valibot** (tree-shakable).
- **Animation**: Removed `framer-motion` in favor of CSS/Tailwind animations.
- **Deployment**: Enabled SPA routing and production MSW for Vercel demo.
**Rationale**:
- Achieving sub-250KB bundle size for fast initial load.
- Valibot provides similar DX to Zod but with fraction of the size.
**Status**: COMPLETED

## 2026-01-10 - Collapsible Nested Comments
**Context**: Deeply nested discussions were cluttering the timeline and making it hard to scan top-level arguments.
**Decision**:
- **Default Closed**: All nested replies (> depth 0) are hidden by default.
- **Interactive Toggle**: The comment reply count/icon acts as a toggle button.
- **Visual State**: Button highlights blue when replies are open.
**Rationale**:
- Improves readability of the main discussion thread.
- "Accordion" style is a common pattern for dense threaded conversations (e.g., Reddit, Hacker News).
**Status**: COMPLETED

## 2026-01-10 - Post Detail & Repost UX
**Context**: Post Detail page had separated comments and visible compose trigger which looked messy. Stats were generic.
**Decision**:
- **Unified Card**: Comments rendered as children of `PostCard` for a single white unit.
- **Social Proof**: stats showing "Friend Name and X others" to increase engagement.
- **Controlled ComposeBox**: Hidden trigger, activated programmatically for Reposts.
**Rationale**:
- Cleaner UI, matches "Quora/LinkedIn" unified aesthetic.
- Social proof increases trust and likelihood of interaction.
**Status**: COMPLETED

## 2026-01-10 - Image Modal "Smart Background"
**Context**: Black background for image modal felt generic and disconnected from the content.
**Decision**:
- **Smart Background**: Use a heavily blurred (blur-3xl), zoomed, and darkened version of the image itself as the backdrop.
**Rationale**:
- Creates a more immersive, premium feel.
- Adapts dynamically to the content's color palette.
**Status**: COMPLETED
