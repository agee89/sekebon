# Design System - Sekebon (LinkedIn-Inspired)

## Design Philosophy
Professional, trustworthy, and sophisticated. Inspired by LinkedIn's enterprise-oriented aesthetic with warm tones and subtle elevation.

## Colors

### Light Mode
| Variable | Hex | Usage |
|----------|-----|-------|
| --color-background | #F4F2EE | Page background (warm gray) |
| --color-surface | #FFFFFF | Cards, elevated surfaces |
| --color-border | #E0DFDC | Borders, dividers |
| --color-text | #191919 | Primary text (near black) |
| --color-text-secondary | #666666 | Secondary/muted text |
| --color-primary | #0077B5 | Brand/action color (LinkedIn Blue) |
| --color-primary-hover | #006097 | Primary hover state |
| --color-success | #057642 | Success states |
| --color-warning | #ED8B00 | Warnings (orange) |
| --color-danger | #CC1016 | Errors, destructive |
| --color-info | #0077B5 | Informational |

### Dark Mode
| Variable | Hex | Usage |
|----------|-----|-------|
| --color-background | #1B1F23 | Page background (dark gray) |
| --color-surface | #1D2226 | Cards, elevated surfaces |
| --color-border | #3D4144 | Borders, dividers |
| --color-text | #FFFFFF | Primary text |
| --color-text-secondary | #B0B0B0 | Secondary/muted text |
| --color-primary | #70B5F9 | Brand/action color (lighter for dark) |
| --color-primary-hover | #9ECAFF | Primary hover state |

## Typography
- Heading: System fonts (-apple-system, Segoe UI, Roboto)
- Body: System fonts
- Scale: Tailwind defaults (sm, base, lg, xl, 2xl, 3xl)
- Weight: Regular (400), Medium (500), Semibold (600), Bold (700)

## Spacing
- Scale: Tailwind defaults (0, 1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32)
- Card padding: 16-24px
- Section gaps: 16-24px

## Border Radius
| Element | Radius |
|---------|--------|
| Cards | 8px (rounded-lg) |
| Buttons | 24px (rounded-3xl) for primary, 8px for secondary |
| Inputs | 8px (rounded-lg) |
| Avatars | Full circle (rounded-full) |
| Badges | 4px (rounded) |

## Card Styling
- **Approach**: Border-only, no shadows (clean & minimal)
- **Border**: 1px solid var(--border)
- **Background**: White (--card) on warm gray (--background)

## Components

### UI Components (shadcn/ui)
| Component | File | Status |
|-----------|------|--------|
| Avatar | avatar.tsx | ✓ |
| Badge | badge.tsx | ✓ |
| Button | button.tsx | ✓ |
| Card | card.tsx | ✓ |
| Input | input.tsx | ✓ |
| Progress | progress.tsx | ✓ |
| ScrollArea | scroll-area.tsx | ✓ |
| Separator | separator.tsx | ✓ |
| Textarea | textarea.tsx | ✓ |

### App Components
| Component | File | Purpose |
|-----------|------|---------|
| Navbar | navbar.tsx | LinkedIn-style top navigation |
| Sidebar | sidebar.tsx | Left profile card and links |
| RightPanel | right-panel.tsx | Right panel (trending, suggestions) |
| PostCard | post-card.tsx | Individual post display |
| ComposeBox | compose-box.tsx | New post composer |

## Animation Standards
| Type | Duration | Easing |
|------|----------|--------|
| Micro (hover, focus) | 150-200ms | ease-out |
| Transition (page, modal) | 200-250ms | ease-in-out |
| Emphasis (attention) | 300-400ms | ease |

## Layout Patterns
- **3-Column Layout**: Sidebar (left) + Main Feed (center) + Right Panel
- **Max Width**: 1128px centered (LinkedIn standard)
- **Feed Width**: 552px max
- **Sidebar Width**: 225px
- **Right Panel Width**: 300px
- **Messages Layout**: 2-Column (Sidebar 320px + Chat Window flex-grow), max-width 5xl centered.

## Patterns
- Loading: Skeleton components with shimmer
- Empty states: Illustration + descriptive text + CTA
- Error states: Message + Retry button
- Cards: White background with subtle border/shadow on warm gray page

## IQ Badge Styling
- Background: Light blue (#E8F3FC)
- Text: Primary blue (#0077B5)
- Border radius: 4px
- Font size: 12px
- Font size: 12px
- Padding: 2px 8px

## Visual Effects
- **Smart Background**: For image modals, use the image itself as background with `absolute inset-0 bg-cover blur-3xl opacity-50 scale-110`. Creates an immersive, color-adaptive backdrop.
