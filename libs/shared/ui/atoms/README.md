# Atomic UI Components - Usage Guide

## Overview

Componentes atómicos reutilizables para la librería `@matchday/shared/ui`. Todos los componentes siguen una arquitectura simplificada (componente + CSS) y utilizan Angular signals para reactividad.

## Componentes Disponibles

### Card (`ui-card`)

Contenedor base con fondo, bordes y sombras según el tema.

```typescript
import { CardComponent } from '@matchday/shared/ui';

@Component({
  imports: [CardComponent]
})
```

```html
<ui-card>
  <h2>Título</h2>
  <p>Contenido de la tarjeta</p>
</ui-card>
```

---

### Avatar (`ui-avatar`)

Imágenes circulares para usuarios/equipos con soporte para tamaños y bordes.

**Inputs:**

- `src: string` (required) - URL de la imagen
- `alt: string` - Texto alternativo (default: '')
- `size: 'xs' | 'sm' | 'md' | 'lg' | 'xl'` - Tamaño del avatar (default: 'md')
- `bordered: boolean` - Añade ring para superposiciones (default: false)

**Tamaños:**

- `xs`: 24px
- `sm`: 32px
- `md`: 48px (default)
- `lg`: 64px
- `xl`: 80px

```typescript
import { AvatarComponent } from '@matchday/shared/ui';
```

```html
<ui-avatar [src]="playerImage" alt="Jugador 1" size="lg" [bordered]="true" />
```

---

### Badge (`ui-badge`)

Contadores y estados pequeños (ej: "+7").

**Inputs:**

- `variant: 'neutral' | 'primary'` - Estilo del badge (default: 'neutral')
- `overlap: boolean` - Para usar dentro de AvatarGroup (default: false)

```typescript
import { BadgeComponent } from '@matchday/shared/ui';
```

```html
<ui-badge variant="neutral">+7</ui-badge> <ui-badge variant="primary">3</ui-badge>
```

---

### Progress (`ui-progress`)

Barra de progreso para visualizar porcentajes (0-100).

**Inputs:**

- `value: number` (required) - Valor actual
- `max: number` - Valor máximo (default: 100)
- `color: 'primary' | 'success' | 'warning'` - Color de la barra (default: 'primary')

```typescript
import { ProgressComponent } from '@matchday/shared/ui';
```

```html
<ui-progress [value]="10" [max]="15" color="primary" />
```

---

### Icon (`ui-icon`)

Wrapper para Tabler Icons con soporte para filled y tamaños.

**Inputs:**

- `name: string` (required) - Nombre del icono de Tabler
- `size: number` - Tamaño en píxeles (default: 24)
- `filled: boolean` - Icono relleno (default: false)

> **Nota:** Requiere `tabler-sprite.svg` en `/assets/icons/`

```typescript
import { IconComponent } from '@matchday/shared/ui';
```

```html
<ui-icon name="home" [size]="24" /> <ui-icon name="settings" [filled]="true" />
```

---

### SectionTitle (`libSectionTitle`)

Directiva para tipografía consistente de encabezados de sección.

```typescript
import { SectionTitleDirective } from '@matchday/shared/ui';
```

```html
<h3 libSectionTitle>Próximo Partido</h3>
<h2 libSectionTitle>Estado de la Convocatoria</h2>
```

---

## Ejemplo Completo

```typescript
import { Component } from '@angular/core';
import { CardComponent, AvatarComponent, BadgeComponent, ProgressComponent, IconComponent, SectionTitleDirective } from '@matchday/shared/ui';

@Component({
  selector: 'app-team-card',
  standalone: true,
  imports: [CardComponent, AvatarComponent, BadgeComponent, ProgressComponent, IconComponent, SectionTitleDirective],
  template: `
    <ui-card>
      <h3 libSectionTitle>Estado de la Convocatoria</h3>

      <div class="flex items-center gap-4">
        <ui-avatar [src]="teamLogo" alt="Team Logo" size="lg" />

        <div class="flex -space-x-2">
          <ui-avatar [src]="player1" size="sm" [bordered]="true" />
          <ui-avatar [src]="player2" size="sm" [bordered]="true" />
          <ui-badge variant="neutral" [overlap]="true">+7</ui-badge>
        </div>
      </div>

      <ui-progress [value]="10" [max]="15" color="primary" />

      <button>
        <ui-icon name="arrow-right" />
        Ver más
      </button>
    </ui-card>
  `,
})
export class TeamCardComponent {
  teamLogo = '/assets/team-logo.png';
  player1 = '/assets/player1.jpg';
  player2 = '/assets/player2.jpg';
}
```

## Temas (Light/Dark Mode)

Todos los componentes soportan automáticamente modo claro y oscuro usando las variables de Tailwind CSS definidas en `theme.css`:

- `bg-card-light` / `bg-card-dark`
- `text-text-light-primary` / `text-text-dark-primary`
- `bg-surface-light` / `bg-surface-dark`

## Próximos Pasos

1. **Descargar Tabler Icons Sprite**: Añadir `tabler-sprite.svg` a `/assets/icons/`
2. **Tests**: Crear tests unitarios para cada componente
3. **Verificación**: Probar todos los componentes en modo claro y oscuro
