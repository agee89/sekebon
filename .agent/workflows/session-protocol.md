---
description: Session start and end protocol for Sekebon project
---

# Session Protocol

## Session Start
1. Load context from `.agent/context/project-memory.md`
2. Read `.agent/context/design-system.md` for current patterns
3. Check `.agent/context/design-decisions.md` for recent decisions
4. Announce context loaded with session template
5. Ask user what to work on

## During Session
- Check design-system.md before creating UI
- Document decisions immediately in design-decisions.md
- Ask before deviating from patterns
- Reference tech-stack.md before suggesting libraries
- Use MSW for ALL data mocking

## Session End
1. Summarize accomplishments
2. List design decisions made
3. Update project-memory.md
4. Update design-decisions.md (if decisions made)
5. Update design-system.md (if new patterns)
6. List next session tasks
7. Commit changes with conventional commit format

## Git Commit
// turbo
```bash
git add .
git commit -m "feat|fix|docs|style|refactor: [description]"
```