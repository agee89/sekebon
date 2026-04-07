# Agent Readme - Sekebon

## Governance Overview

This project uses AI Agent governance defined in `.agent/` directory.

### How It Works
1. Agent reads rules from `.agent/rules/`
2. Agent follows workflows from `.agent/workflows/`
3. Agent maintains memory in `.agent/context/`

### Tech Stack (IMMUTABLE)
The tech stack is FINAL and cannot be changed:
- React 19 + TypeScript + Vite
- Zustand (NOT Redux)
- TanStack Router (NOT React Router)
- TanStack Query
- Tailwind CSS + shadcn/ui
- MSW for ALL mocking (MANDATORY)
- Biome for format/lint (NOT Prettier)
- Playwright for E2E (NOT Cypress)

### Communication Protocol
- Agent loads context at session start
- Agent documents decisions immediately
- Agent asks before new patterns
- Agent summarizes at session end

### How to Provide Feedback
1. Review design-decisions.md for recent decisions
2. Review design-system.md for UI patterns
3. Comment on any changes needed
4. Agent will document in design-decisions.md

### MSW is Mandatory
ALL data comes from MSW mock handlers. No real API calls during development.

## Directory Structure
```
.agent/
├── changelog.md          # Governance version history
├── rules/                # Constraints and rules
├── workflows/            # Step-by-step processes
└── context/              # Project memory and docs
```
