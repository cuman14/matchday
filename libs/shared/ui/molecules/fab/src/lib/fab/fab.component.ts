import { IconComponent } from '@matchday/shared/ui';
import { Component, computed, input, output } from '@angular/core';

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
  styleUrl: './fab.css',
})
export class FabComponent {
  icon = input.required<string>();
  size = input<FabSize>('md');
  position = input<FabPosition>('bottom-right');
  disabled = input<boolean>(false);
  ariaLabel = input<string>('');

  clicked = output<MouseEvent>();

  buttonClasses = computed(() => {
    const classes = [
      'ui-fab',
      `ui-fab-${this.size()}`,
      `ui-fab-${this.position()}`,
    ];
    if (this.disabled()) classes.push('ui-fab-disabled');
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
