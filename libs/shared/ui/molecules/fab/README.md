# FAB (Floating Action Button) Component

Botón de acción flotante para acciones principales. Se posiciona de forma fija en la pantalla.

## Uso

```typescript
import { FabComponent } from '@matchday/shared/ui';

@Component({
  imports: [FabComponent]
})
```

```html
<!-- Default (bottom-right, lg) -->
<ui-fab icon="plus" (clicked)="addPlayer()" ariaLabel="Agregar jugador" />

<!-- Different position -->
<ui-fab icon="plus" position="bottom-center" size="md" (clicked)="add()" />

<!-- Disabled -->
<ui-fab icon="plus" [disabled]="true" />
```

## Inputs

| Input       | Type                                                 | Default          | Description                |
| ----------- | ---------------------------------------------------- | ---------------- | -------------------------- |
| `icon`      | `string`                                             | required         | Nombre del icono de Tabler |
| `size`      | `'md' \| 'lg'`                                       | `'lg'`           | Tamaño del botón           |
| `position`  | `'bottom-right' \| 'bottom-left' \| 'bottom-center'` | `'bottom-right'` | Posición fija en pantalla  |
| `disabled`  | `boolean`                                            | `false`          | Estado deshabilitado       |
| `ariaLabel` | `string`                                             | `''`             | Etiqueta de accesibilidad  |

## Outputs

| Output    | Type         | Description                                  |
| --------- | ------------ | -------------------------------------------- |
| `clicked` | `MouseEvent` | Emitido al hacer click (si no está disabled) |

## Tamaños

- `md`: 48px (icono 24px)
- `lg`: 56px (icono 32px)

## Características

- Sombra con color primario
- Animación de escala en hover/active
- Posición fija con z-index alto
