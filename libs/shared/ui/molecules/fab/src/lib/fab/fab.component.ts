import { Component, computed, input, output } from '@angular/core';
import { IconComponent } from '../../../../../atoms/icon/src/index';

export type FabSize = 'md' | 'lg';
export type FabPosition = 'bottom-right' | 'bottom-left' | 'bottom-center';

@Component({
  selector: 'ui-fab',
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
      <ui-icon [name]="icon()" [size]="iconSize()" color="white" />
    </button>
  `,
})
export class FabComponent {
  icon = input.required<string>();
  size = input<FabSize>('md');
  position = input<FabPosition>('bottom-right');
  disabled = input<boolean>(false);
  ariaLabel = input<string>('');

  clicked = output<MouseEvent>();

  buttonClasses = computed(() => {
    const sizeMap: Record<FabSize, string> = {
      md: 'w-12 h-12',
      lg: 'w-14 h-14',
    };

    const positionMap: Record<FabPosition, string> = {
      'bottom-right': 'bottom-6 right-6',
      'bottom-left': 'bottom-6 left-6',
      'bottom-center': 'bottom-6 left-1/2 -translate-x-1/2',
    };

    const classes = [
      'fixed',
      'z-20',
      'inline-flex',
      'items-center',
      'justify-center',
      'rounded-full',
      'bg-primary',
      'text-white',
      'shadow-lg',
      'shadow-primary/40',
      'transition-transform',
      'duration-200',
      'hover:scale-105',
      'active:scale-95',
      'focus:outline-none',
      'focus-visible:ring-2',
      'focus-visible:ring-primary',
      'focus-visible:ring-offset-2',
      sizeMap[this.size()],
      positionMap[this.position()],
    ];

    if (this.disabled()) {
      classes.push(
        'opacity-50',
        'cursor-not-allowed',
        'pointer-events-none',
        'hover:scale-100',
        'active:scale-100'
      );
    }

    return classes.join(' ');
  });

  iconSize = computed(() => {
    const sizes: Record<FabSize, number> = {
      md: 24,
      lg: 32,
    };
    return sizes[this.size()];
  });

  handleClick(event: MouseEvent): void {
    if (!this.disabled()) {
      this.clicked.emit(event);
    }
  }
}
