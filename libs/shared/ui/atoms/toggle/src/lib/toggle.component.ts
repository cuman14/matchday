import { Component, input, model, ViewEncapsulation } from '@angular/core';

/**
 * Toggle switch component for boolean values.
 * Accessible with keyboard navigation and proper ARIA attributes.
 *
 * @example
 * ```html
 * <ui-toggle [(checked)]="isMvp" label="MVP del partido" />
 * ```
 */
@Component({
  selector: 'ui-toggle',
  standalone: true,
  template: `
    <label
      class="relative inline-flex items-center cursor-pointer select-none"
      [class.opacity-50]="disabled()"
      [class.pointer-events-none]="disabled()"
    >
      <input
        type="checkbox"
        class="sr-only peer"
        [checked]="checked()"
        [disabled]="disabled()"
        (change)="onToggle($event)"
        [attr.aria-label]="label()"
      />
      <!-- Track -->
      <span
        class="w-11 h-6 bg-border-light rounded-full transition-colors duration-200 peer-focus:ring-2 peer-focus:ring-primary peer-focus:ring-offset-2 peer-checked:bg-accent-amber"
      ></span>
      <!-- Thumb -->
      <span
        class="absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full border border-border-light shadow-sm transition-transform duration-200 peer-checked:translate-x-5"
      ></span>
    </label>
  `,
  encapsulation: ViewEncapsulation.None,
})
export class ToggleComponent {
  /** Whether the toggle is checked */
  checked = model<boolean>(false);

  /** Whether the toggle is disabled */
  disabled = input<boolean>(false);

  /** Accessibility label */
  label = input<string>('Toggle');

  onToggle(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.checked.set(target.checked);
  }
}
