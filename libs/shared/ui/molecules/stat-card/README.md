# Stat Card Component

Tarjeta de estadística que muestra un label y un valor. Ideal para mostrar contadores, totales y métricas.

## Uso

```typescript
import { StatCardComponent } from '@matchday/shared/ui';

@Component({
  imports: [StatCardComponent]
})
```

```html
<!-- Default (primary color) -->
<ui-stat-card label="Total de Jugadores" value="18/25" />

<!-- With different colors -->
<ui-stat-card label="Confirmados" value="10" valueColor="success" />
<ui-stat-card label="Pendientes" value="5" valueColor="warning" />
<ui-stat-card label="Ausentes" value="2" valueColor="danger" />
```

## Inputs

| Input        | Type                                                           | Default     | Description                         |
| ------------ | -------------------------------------------------------------- | ----------- | ----------------------------------- |
| `label`      | `string`                                                       | required    | Texto descriptivo de la estadística |
| `value`      | `string`                                                       | required    | Valor a mostrar                     |
| `valueColor` | `'primary' \| 'success' \| 'warning' \| 'danger' \| 'neutral'` | `'primary'` | Color del valor                     |

## Colores

- `primary`: Azul (color principal de la app)
- `success`: Verde (para valores positivos)
- `warning`: Ámbar (para valores de advertencia)
- `danger`: Rojo (para valores críticos)
- `neutral`: Color de texto por defecto
