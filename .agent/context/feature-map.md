# Feature Map - Sekebon

## MVP Screens

| Screen | Route | Description | Depends On | Status |
|--------|-------|-------------|------------|--------|
| Landing | / | Homepage with CTA to register | - | Done |
| Login | /login | User authentication | - | Done |
| Register | /register | New user signup | - | Done |
| IQ Test | /test | Mandatory onboarding IQ test | Auth | Done |
| Test Result | /test/result | Display IQ score result | Test | Done |
| **Profile Setup** | /profile/setup | Bio and photo setup | Test | **Done** |
| Home Feed | /home | Feed Diskusi Utama | Profile | Done |
| **Post Detail** | /post/:id | Detail Diskusi & Argumen | Feed | **Done** |
| **Profile** | /profile/:username | User profile with score | Auth | **Done** |
| **Settings** | /settings | User preferences | Auth | **Done** |
| **Notifications** | /notifications | User activity feed | - | **Done** |
| **Messages** | /messages | Direct messaging | - | **Done** |
| **Search** | /search | Search users/posts | - | **Done** |
| 404 | * | Not found page | - | Done |
| 500 | /error | Server error page | - | Done |

## MVP Features

| Feature | Description | Screens Affected | Status |
|---------|-------------|-----------------|--------|
| **Auth** | Login/Register/Logout (Valibot) | Login, Register | **Done** |
| IQ Test | Mandatory onboarding test | IQ Test, Result | Done |
| **Profile** | User profile with IQ score | Profile, Setup | **Done** |
| Feed | Feed Diskusi Publik | Home, Search | Done |
| **Discussion** | Struktur Diskusi Bertingkat | Post Detail | **Done** |
| **Interactions** | Like, Reply, Repost | Feed, Post | **Done** |
| **Privacy** | Hide IQ score option | Settings | **Done** |
| **Notifications** | Activity alerts | Notifications | **Done** |
| **Messaging** | Direct messages between users | Messages | **Done** |
| Retest | 6-month cooldown retest | Profile | Planned |

## System & Infrastructure

| Area | Description | Status | Note |
|------|-------------|--------|------|
| **Performance** | Bundle Optimization | **Done** | 697KB -> 225KB (68% reduced) |
| **Deployment** | Vercel SPA Config | **Done** | Rewrite rules + Env Setup |
| **Rollback** | Version Control | **Done** | Workflow created |
| **Validation** | Form Schema | **Done** | Migrated Zod -> Valibot |
| **Routing** | Lazy Loading | **Done** | 100% Route Coverage |
