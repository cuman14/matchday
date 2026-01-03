import { Component, input, model, ViewEncapsulation } from '@angular/core';
import { IconComponent } from '../../../icon/src/index';

/**
 * Counter component with increment/decrement buttons.
 * Used for goals, assists, and other countable statistics.
 *
 * @example
 * ```html
 * <ui-counter [(value)]="goals" [min]="0" [max]="10" />
 * ```
 */
@Component({
  selector: 'ui-counter',
  standalone: true,
  imports: [IconComponent],
  template: `
    <div class="flex items-center gap-3">
      <button
        type="button"
        class="flex items-center justify-center w-8 h-8 rounded-full border-none cursor-pointer transition-all duration-200 font-bold text-lg leading-none disabled:opacity-50 disabled:cursor-not-allowed shadow-sm bg-surface-light text-text-secondary hover:enabled:text-primary"
        [disabled]="disabled() || value() <= min()"
        (click)="decrement()"
        aria-label="Decrement"
      >
        <ui-icon name="minus" />
      </button>
      <span class="font-bold text-xl min-w-6 text-center tabular-nums">
        {{ value() }}
      </span>
      <button
        type="button"
        class="flex items-center justify-center w-8 h-8 rounded-full border-none cursor-pointer transition-all duration-200 font-bold text-lg leading-none disabled:opacity-50 disabled:cursor-not-allowed shadow-sm bg-primary text-white hover:enabled:brightness-90"
        [disabled]="disabled() || value() >= max()"
        (click)="increment()"
        aria-label="Increment"
      >
        <ui-icon name="plus" color="white" />
      </button>
    </div>
  `,
  encapsulation: ViewEncapsulation.None,
})
export class CounterComponent {
  /** Current counter value */
  value = model<number>(0);

  /** Minimum allowed value */
  min = input<number>(0);

  /** Maximum allowed value */
  max = input<number>(99);

  /** Disabled state */
  disabled = input<boolean>(false);

  increment(): void {
    if (this.value() < this.max()) {
      this.value.set(this.value() + 1);
    }
  }

  decrement(): void {
    if (this.value() > this.min()) {
      this.value.set(this.value() - 1);
    }
  }
}
