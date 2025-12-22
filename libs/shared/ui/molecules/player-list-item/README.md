# Player List Item Component

Item de lista para mostrar información de un jugador con avatar, nombre y subtítulo. Soporta click para navegación.

## Uso

```typescript
import { PlayerListItemComponent } from '@matchday/shared/ui';

@Component({
  imports: [PlayerListItemComponent]
})
```

```html
<!-- Basic usage -->
<ui-player-list-item [avatarSrc]="player.avatarUrl" [name]="player.name" [subtitle]="player.position" (itemClick)="goToPlayerDetail(player.id)" />

<!-- Non-clickable -->
<ui-player-list-item [name]="player.name" [subtitle]="player.position" [clickable]="false" />

<!-- With custom content (e.g., badge) -->
<ui-player-list-item [name]="player.name" [subtitle]="player.position">
  <ui-badge variant="primary">Capitán</ui-badge>
</ui-player-list-item>
```

## Inputs

| Input       | Type      | Default  | Description                            |
| ----------- | --------- | -------- | -------------------------------------- |
| `avatarSrc` | `string`  | `''`     | URL de la imagen del avatar            |
| `name`      | `string`  | required | Nombre del jugador                     |
| `subtitle`  | `string`  | `''`     | Texto secundario (posición, rol, etc.) |
| `clickable` | `boolean` | `true`   | Si el item es clickeable               |

## Outputs

| Output      | Type   | Description                                   |
| ----------- | ------ | --------------------------------------------- |
| `itemClick` | `void` | Emitido al hacer click (si clickable es true) |

## Accesibilidad

- Cuando `clickable` es `true`, el componente tiene `role="button"` y `tabindex="0"`
- Soporta navegación por teclado (Enter para activar)
