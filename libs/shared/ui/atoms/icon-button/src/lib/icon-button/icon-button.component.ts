import { IconComponent } from './../../../../icon/src/lib/icon/icon.component';
import { Component, computed, input, output } from '@angular/core';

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
  styleUrl: './icon-button.css',
})
export class IconButtonComponent {
  icon = input.required<string>();
  variant = input<IconButtonVariant>('ghost');
  size = input<IconButtonSize>('md');
  disabled = input<boolean>(false);
  ariaLabel = input<string>('');

  clicked = output<MouseEvent>();

  buttonClasses = computed(() => {
    const classes = [
      'ui-icon-button',
      `ui-icon-button-${this.variant()}`,
      `ui-icon-button-${this.size()}`,
    ];
    if (this.disabled()) classes.push('ui-icon-button-disabled');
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
