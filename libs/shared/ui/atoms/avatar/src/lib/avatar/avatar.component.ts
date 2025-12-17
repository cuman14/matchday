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
  styleUrl: './avatar.css',
})
export class AvatarComponent {
  src = input<string>('');
  alt = input<string>('');
  size = input<AvatarSize>('md');
  bordered = input<boolean>(false);

  imageError = signal(false);

  containerClasses = computed(() => {
    const classes = ['ui-avatar', `ui-avatar-${this.size()}`];
    if (this.bordered()) classes.push('ui-avatar-bordered');
    if (!this.src() || this.imageError()) classes.push('ui-avatar-fallback');
    return classes.join(' ');
  });

  onImageError() {
    this.imageError.set(true);
  }
}
