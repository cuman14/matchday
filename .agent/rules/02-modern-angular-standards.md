---
trigger: always_on
---

Modern Angular Implementation
Reactivity & State
Signals First: Use Signals for all local state, derived state (computed), and inputs (input(), model()). Use RxJS only for complex asynchronous event streams.

Change Detection: All components must use changeDetection: ChangeDetectionStrategy.OnPush.

Dependency Injection
Injection: strictly use the inject() function. Constructor injection is forbidden for services.

Tooling & Build
Bundler: Use Vite for serving and building libraries/apps.

Testing Runner: Use Vitest (configured via Nx) for unit tests.
