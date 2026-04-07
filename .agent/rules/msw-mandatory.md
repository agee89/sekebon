# MSW is Mandatory

## Core Principle
ALL async data operations MUST use MSW. No exceptions.

## Setup Requirements
Every project MUST have:
- `frontend/src/mocks/browser.ts` - MSW worker for browser
- `frontend/src/mocks/server.ts` - MSW server for tests
- `frontend/src/mocks/handlers/` - All endpoint handlers
- `frontend/src/mocks/data/` - Faker data generators

## Handler Pattern
Every handler MUST:
1. Have `@mock` JSDoc annotation
2. Simulate network delay with `delay()`
3. Use @faker-js/faker for data
4. Include error scenarios (5-10% failure)
5. Be documented in mock-contracts.md

## Example Handler
```typescript
// frontend/src/mocks/handlers/products.ts
import { http, HttpResponse, delay } from 'msw'
import { faker } from '@faker-js/faker'

export const productsHandlers = [
  /** @mock - Get products list */
  http.get('/api/products', async () => {
    await delay(faker.number.int({ min: 200, max: 500 }))
    
    // Simulate errors (5%)
    if (Math.random() < 0.05) return HttpResponse.error()
    
    return HttpResponse.json({
      products: generateProducts(20)
    })
  })
]
```

## Enforcement
If Agent suggests real API:
1. User says: "Use MSW"
2. Agent creates mock handler instead
3. Document mock contract
