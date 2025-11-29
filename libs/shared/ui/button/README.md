# Button Directive

A flexible, accessible button directive for Angular with Tailwind CSS.

## Installation

```typescript
import { ButtonDirective } from '@matchday/shared/ui/button';
```

## Usage

### Basic Usage

```html
<button appButton>Click me</button>
```

### Variants

```html
<!-- Primary (default) -->
<button appButton variant="primary">Primary</button>

<!-- Secondary -->
<button appButton variant="secondary">Secondary</button>

<!-- Outline -->
<button appButton variant="outline">Outline</button>

<!-- Ghost -->
<button appButton variant="ghost">Ghost</button>
```

### Sizes

```html
<!-- Small -->
<button appButton size="sm">Small</button>

<!-- Medium (default) -->
<button appButton size="md">Medium</button>

<!-- Large -->
<button appButton size="lg">Large</button>
```

### States

```html
<!-- Loading -->
<button appButton [loading]="isLoading">Loading...</button>

<!-- Disabled -->
<button appButton [disabled]="true">Disabled</button>

<!-- Full Width -->
<button appButton [fullWidth]="true">Full Width</button>
```

### Complete Example

```html
<button appButton variant="primary" size="lg" [fullWidth]="true" [loading]="isSubmitting" type="submit">Empezar</button>
```

### With Links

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
- ✅ 20+ comprehensive tests
- 🎯 Works with `<button>` and `<a>`
