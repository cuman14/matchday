---
trigger: always_on
---

Testing Strategy
Coverage Rules
Universal Testing: Every single .ts file generated (Components, Services, Pipes, Utils) must have a corresponding .spec.ts file. No exceptions.

Test Logic: Tests must be meaningful (check behavior, not just existence).

Stack
Runner: Vitest.

Environment: Use jsdom or happy-dom.