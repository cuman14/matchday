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
    <label class="ui-toggle" [class.ui-toggle--disabled]="disabled()">
      <input
        type="checkbox"
        class="ui-toggle-input"
        [checked]="checked()"
        [disabled]="disabled()"
        (change)="onToggle($event)"
        [attr.aria-label]="label()"
      />
      <span class="ui-toggle-track">
        <span class="ui-toggle-thumb"></span>
      </span>
    </label>
  `,
  styleUrl: './toggle.css',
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
