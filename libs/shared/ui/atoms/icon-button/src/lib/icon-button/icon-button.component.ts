import { Component, computed, input, output } from '@angular/core';
import { IconComponent } from './../../../../icon/src/lib/icon/icon.component';

export type IconButtonVariant = 'ghost' | 'filled';
export type IconButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'ui-icon-button',
  standalone: true,
  imports: [IconComponent],
  template: `
    <button
      type="button"
      [class]="buttonClasses()"
      [disabled]="disabled()"
      [attr.aria-label]="ariaLabel()"
      (click)="handleClick($event)"
    >
      <ui-icon [name]="icon()" [size]="iconSize()" [color]="iconColor()" />
    </button>
  `,
})
export class IconButtonComponent {
  icon = input.required<string>();
  variant = input<IconButtonVariant>('ghost');
  size = input<IconButtonSize>('md');
  disabled = input<boolean>(false);
  ariaLabel = input<string>('');

  clicked = output<MouseEvent>();

  buttonClasses = computed(() => {
    const variantMap: Record<IconButtonVariant, string> = {
      ghost:
        'bg-transparent text-text-primary hover:bg-surface-light active:bg-gray-200',
      filled: 'bg-primary text-white hover:bg-primary/90 active:bg-primary/80',
    };

    const sizeMap: Record<IconButtonSize, string> = {
      sm: 'w-8 h-8',
      md: 'w-10 h-10',
      lg: 'w-12 h-12',
    };

    const classes = [
      'inline-flex',
      'items-center',
      'justify-center',
      'rounded-full',
      'transition-all',
      'duration-200',
      'focus:outline-none',
      'focus-visible:ring-2',
      'focus-visible:ring-primary',
      'focus-visible:ring-offset-2',
      variantMap[this.variant()],
      sizeMap[this.size()],
    ];

    if (this.disabled()) {
      classes.push('opacity-50', 'cursor-not-allowed', 'pointer-events-none');
    }

    return classes.join(' ');
  });

  iconSize = computed(() => {
    const sizes: Record<IconButtonSize, number> = {
      sm: 16,
      md: 20,
      lg: 24,
    };
    return sizes[this.size()];
  });

  iconColor = computed(() => {
    return this.variant() === 'filled' ? 'white' : 'currentColor';
  });

  handleClick(event: MouseEvent): void {
    if (!this.disabled()) {
      this.clicked.emit(event);
    }
  }
}
