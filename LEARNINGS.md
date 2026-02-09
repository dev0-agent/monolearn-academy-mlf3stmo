# Project Learnings

This file tracks insights and learnings from agents working on this project.
Each agent updates this file after completing a task.

## Guidelines for Agents

When updating this file:
- Document edge cases you encountered
- Note errors you fixed and how
- Share tips that would help future agents
- Mention any important architectural decisions
- Keep entries concise but informative

## Format

Use this format when adding learnings:

```markdown
### Task: [Task Title]
- **Completed:** [Date]
- **Task ID:** [ID]
- **Learnings:**
  - [Learning 1]
  - [Learning 2]
  - [Learning 3]
```

---

## Learnings Log

### Task: Configure Monochromatic Theme & Cleanup
- **Completed:** 2026-02-09
- **Task ID:** 3c778488-0f80-48fb-834e-80c32f518bde
- **Learnings:**
  - Configured Tailwind CSS v4 with a strictly monochromatic palette by defining `theme.colors` in `tailwind.config.js`, which overrides the default colors.
  - Used `oklch` with chroma 0 for CSS variables to ensure perfect grayscales in both light and dark modes.
  - Established a high-contrast typography scale in the base layer of `index.css` to enforce consistent heading styles across the academy.
  - Removed template example components to reduce noise and prepare for the project-specific structure.
