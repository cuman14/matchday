# Icon Button Component

Botón circular que contiene solo un icono. Ideal para acciones de navegación, menús y controles compactos.

## Uso

```typescript
import { IconButtonComponent } from '@matchday/shared/ui';

@Component({
  imports: [IconButtonComponent]
})
```

```html
<!-- Ghost variant (default) -->
<ui-icon-button icon="chevron-left" (clicked)="goBack()" ariaLabel="Volver" />

<!-- Filled variant -->
<ui-icon-button icon="plus" variant="filled" size="lg" (clicked)="add()" />

<!-- Disabled -->
<ui-icon-button icon="trash" [disabled]="true" />
```

## Inputs

| Input | Type | Default | Description |
|-------|------|---------|-------------|
| `icon` | `string` | required | Nombre del icono de Tabler |
| `variant` | `'ghost' \| 'filled'` | `'ghost'` | Estilo visual del botón |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Tamaño del botón |
| `disabled` | `boolean` | `false` | Estado deshabilitado |
| `ariaLabel` | `string` | `''` | Etiqueta de accesibilidad |

## Outputs

| Output | Type | Description |
|--------|------|-------------|
| `clicked` | `MouseEvent` | Emitido al hacer click (si no está disabled) |

## Tamaños

- `sm`: 32px (icono 16px)
- `md`: 40px (icono 20px)
- `lg`: 48px (icono 24px)
