# Button Library

A flexible, accessible button library for Angular with Tailwind CSS.

## Installation

```typescript
import { ButtonComponent, ButtonDirective } from '@matchday/shared/ui/button';
```

## Styles Configuration

To use the styles, you need to import the CSS file in your global styles (e.g., `styles.css`):

```css
@import '@matchday/shared/ui/button/src/lib/button.directive.css';
```

## Usage

You can use either the `ButtonComponent` (recommended) or the `ButtonDirective`.

### Using ButtonComponent

```html
<app-button variant="primary" size="lg">Click me</app-button>
```

### Using ButtonDirective

```html
<button appButton variant="primary" size="lg">Click me</button>
```

### Variants

```html
<!-- Primary (default) -->
<app-button variant="primary">Primary</app-button>

<!-- Secondary -->
<app-button variant="secondary">Secondary</app-button>

<!-- Outline -->
<app-button variant="outline">Outline</app-button>

<!-- Ghost -->
<app-button variant="ghost">Ghost</app-button>
```

### Sizes

```html
<!-- Small -->
<app-button size="sm">Small</app-button>

<!-- Medium (default) -->
<app-button size="md">Medium</app-button>

<!-- Large -->
<app-button size="lg">Large</app-button>
```

### States

```html
<!-- Loading -->
<app-button [loading]="isLoading">Loading...</app-button>

<!-- Disabled -->
<app-button [disabled]="true">Disabled</app-button>

<!-- Full Width -->
<app-button [fullWidth]="true">Full Width</app-button>
```

### With Links (Directive only)

For links, use the directive:

```html
<a appButton variant="primary" href="/home" role="button"> Go Home </a>
```

## API

### Inputs

| Input       | Type                                               | Default     | Description          |
| ----------- | -------------------------------------------------- | ----------- | -------------------- |
| `variant`   | `'primary' \| 'secondary' \| 'outline' \| 'ghost'` | `'primary'` | Button style variant |
| `size`      | `'sm' \| 'md' \| 'lg'`                             | `'md'`      | Button size          |
| `loading`   | `boolean`                                          | `false`     | Loading state        |
| `disabled`  | `boolean`                                          | `false`     | Disabled state       |
| `type`      | `'button' \| 'submit' \| 'reset'`                  | `'button'`  | Button type          |
| `fullWidth` | `boolean`                                          | `false`     | Full width button    |

## Accessibility

- ✅ ARIA attributes (`aria-busy`, `aria-disabled`)
- ✅ Focus ring with offset
- ✅ Keyboard navigation support
- ✅ Disabled state handling
- ✅ Semantic HTML preservation

## Features

- 🎨 4 variants (primary, secondary, outline, ghost)
- 📏 3 sizes (sm, md, lg)
- ⚡ Loading and disabled states
- ♿ Full accessibility support
- 🌙 Dark mode support
- ✅ Comprehensive tests
- 🎯 Works with `<button>` and `<a>`
