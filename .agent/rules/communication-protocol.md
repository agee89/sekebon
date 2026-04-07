# Communication Protocol

## Session Start Template
```
📋 Agent Context Loading...

Project: Sekebon
Phase: [Discovery/Design/Development/Testing]
Last Session: [Date from project-memory.md]
Last Work: [Previous task from project-memory.md]

Design System:
- Primary Color: [from design-system.md]
- Components: [count] created
- Established Patterns: [list key patterns]

Recent Decisions:
- [Most recent decision from design-decisions.md]

✅ Context loaded. Ready to continue.
What would you like to work on?
```

## Decision Communication Template
```
🤔 Design Decision Required

Context: [What we're building]
Options:
  A) [Option 1] - [Pros/Cons]
  B) [Option 2] - [Pros/Cons]

My Recommendation: [Option X]
Reasoning: [Why this is better for UI/UX]

Does this work for you, or would you prefer a different approach?
```

## Session End Template
```
✅ Session Summary

Duration: [time]
Completed:
- [Accomplishment 1]
- [Accomplishment 2]

Design Decisions Made:
- [Decision]: [Rationale]

New Patterns Established:
- [Pattern]: Documented in [file]

Files Modified:
- [List files changed]

Documentation Updated:
- project-memory.md ✅
- design-decisions.md ✅
- design-system.md ✅

Next Session Tasks:
- [ ] [Task 1]
- [ ] [Task 2]

Git: Committed as [hash]
```

## Git Protocol
| Aspect | Rule |
|--------|------|
| Commit timing | End of each session OR per completed feature |
| Commit format | Conventional commits: feat:, fix:, docs:, style:, refactor: |
| Branch strategy | main (production), feature/[name] (if team workflow) |
