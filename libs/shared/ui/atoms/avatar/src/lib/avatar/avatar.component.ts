import { Component, computed, input, signal } from '@angular/core';

export type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'ui-avatar',
  standalone: true,
  imports: [],
  template: `
    <div [class]="containerClasses()">
      @if (src() && !imageError()) {
      <img
        [src]="src()"
        [alt]="alt()"
        class="w-full h-full object-cover"
        (error)="onImageError()"
      />
      } @else {
      <svg
        class="w-3/5 h-3/5 text-text-secondary"
        fill="currentColor"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"
        />
      </svg>
      }
    </div>
  `,
})
export class AvatarComponent {
  src = input<string>('');
  alt = input<string>('');
  size = input<AvatarSize>('md');
  bordered = input<boolean>(false);

  imageError = signal(false);

  containerClasses = computed(() => {
    const sizeMap: Record<AvatarSize, string> = {
      xs: 'w-6 h-6',
      sm: 'w-8 h-8',
      md: 'w-12 h-12',
      lg: 'w-16 h-16',
      xl: 'w-20 h-20',
    };

    const classes = [
      'rounded-full',
      'overflow-hidden',
      'flex',
      'items-center',
      'justify-center',
      sizeMap[this.size()],
    ];

    if (this.bordered()) classes.push('ring-2 ring-surface-light');
    if (!this.src() || this.imageError()) classes.push('bg-surface-light');

    return classes.join(' ');
  });

  onImageError() {
    this.imageError.set(true);
  }
}
