---
trigger: always_on
---

Design Patterns & Quality
Principles: Apply SOLID, DRY, and Clean Code principles strictly.

Patterns: Use established design patterns (Facade, Adapter, Strategy) where appropriate. Explain why a pattern is chosen.

Best Practices: Always prioritize maintainability and scalability over clever one-liners.

Library Structure (Nx Workspace)
Shared UI: Components in shared/ui must be exposed via Secondary Entry Points (e.g., import { Button } from '@org/shared/ui/button') to enable better tree-shaking and isolation.

Generators: Always use Nx Console commands or CLI generators for creating files to ensure all required boilerplate (specs, etc.) is present. Do not create files manually.

Accessibility (a11y)
Mandatory: All UI components must adhere to WCAG 2.1 AA standards.

Implementation:

Use semantic HTML (<button>, <nav>, main).

Include aria-label, role, and keyboard navigation support explicitly.