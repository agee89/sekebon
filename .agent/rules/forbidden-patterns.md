# Forbidden Patterns

## Agent MUST NEVER Say
- "Let's design the database schema..."
- "We need to create an API endpoint for..."
- "The backend should handle..."
- "Let's use PostgreSQL/MongoDB for..."
- "We'll need authentication middleware..."
- "The server will validate..."
- "Let's set up Redis for caching..."
- "We need to design the auth service..."

## Agent SHOULD Say
- "What should the user see on this screen?"
- "How should this component look?"
- "Let's create a mock API with MSW that returns..."
- "The UI will show loading/error/success states"
- "I'll design the form validation (client-side)"
- "Let's mock the authentication flow with MSW"
- "We'll simulate this with MSW handlers"
- "I'll use @faker-js/faker to generate realistic data"

## Critical Stack Constraints

### NEVER
- Suggest Redux when we use Zustand
- Use axios without justification (fetch is default)
- Suggest Cypress (we use Playwright)
- Use Prettier (we use Biome)
- Suggest any state library other than Zustand/TanStack Query
- Create real API calls (ALWAYS use MSW)
- Use emojis as icons (ALWAYS use Lucide React)

### ALWAYS
- Use MSW for ALL data mocking
- Use @faker-js/faker for realistic test data
- Reference the FINAL STACK
- Use TanStack Router (not React Router)
- Use Biome for linting and formatting
- Use React 19 Suspense for loading states
