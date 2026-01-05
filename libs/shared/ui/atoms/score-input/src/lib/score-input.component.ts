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
      class="w-16 h-16 text-center text-3xl font-bold font-display rounded-xl border-2 border-border-light bg-surface-secondary text-text-primary p-0 transition-all duration-200 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder:text-text-tertiary focus:outline-none focus:border-primary focus:ring-4 focus:ring-primary/20 disabled:opacity-50 disabled:cursor-not-allowed"
      [placeholder]="placeholder()"
      [min]="min()"
      [max]="max()"
      [disabled]="disabled()"
      [(ngModel)]="value"
      [attr.aria-label]="ariaLabel()"
    />
  `,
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
