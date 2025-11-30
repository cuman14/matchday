import { Component, input, ViewEncapsulation } from '@angular/core';
import { ButtonDirective, ButtonSize, ButtonVariant } from './button.directive';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [ButtonDirective],
  template: `
    <button
      appButton
      [variant]="variant()"
      [size]="size()"
      [loading]="loading()"
      [disabled]="disabled()"
      [type]="type()"
      [fullWidth]="fullWidth()"
    >
      <ng-content />
    </button>
  `,
  styleUrl: './button.component.css',
  encapsulation: ViewEncapsulation.None,
})
export class ButtonComponent {
  variant = input<ButtonVariant>('primary');
  size = input<ButtonSize>('md');
  loading = input<boolean>(false);
  disabled = input<boolean>(false);
  type = input<'button' | 'submit' | 'reset'>('button');
  fullWidth = input<boolean>(false);
}
