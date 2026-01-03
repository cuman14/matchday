import { Component, input, model, ViewEncapsulation } from '@angular/core';
import { FormsModule } from '@angular/forms';

/**
 * Score input component for match scores.
 * Large numeric input with placeholder and clean styling.
 *
 * @example
 * ```html
 * <ui-score-input [(value)]="homeScore" placeholder="-" />
 * ```
 */
@Component({
  selector: 'ui-score-input',
  standalone: true,
  imports: [FormsModule],
  template: `
    <input
      type="number"
      class="ui-score-input"
      [placeholder]="placeholder()"
      [min]="min()"
      [max]="max()"
      [disabled]="disabled()"
      [(ngModel)]="value"
      [attr.aria-label]="ariaLabel()"
    />
  `,
  styleUrl: './score-input.css',
  encapsulation: ViewEncapsulation.None,
})
export class ScoreInputComponent {
  /** Placeholder text when empty */
  placeholder = input<string>('-');

  /** Current numeric value */
  value = model<number | null>(null);

  /** Minimum allowed value */
  min = input<number>(0);

  /** Maximum allowed value */
  max = input<number>(99);

  /** Disabled state */
  disabled = input<boolean>(false);

  /** Accessibility label */
  ariaLabel = input<string>('Score');
}
