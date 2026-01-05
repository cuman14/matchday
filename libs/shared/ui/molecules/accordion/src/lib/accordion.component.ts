import { Component, input, model, ViewEncapsulation } from '@angular/core';
import { IconComponent } from '../../../../atoms/icon/src/index';

/**
 * Accordion component for expandable sections.
 * Used to group players by status (Confirmed, Pending, etc.)
 */
@Component({
  selector: 'ui-accordion',
  standalone: true,
  imports: [IconComponent],
  template: `
    <details
      class="group rounded-3xl bg-surface-light shadow-sm overflow-hidden"
      [open]="expanded()"
      (toggle)="onToggle($event)"
    >
      <summary
        class="flex items-center justify-between p-4 border-b border-border-light cursor-pointer list-none select-none [&::-webkit-details-marker]:hidden [&::marker]:hidden"
      >
        <h3
          class="m-0 text-base font-bold leading-tight tracking-tight text-text-primary"
        >
          {{ title() }}
          @if (count() !== undefined) {
          <span class="font-normal text-text-tertiary">({{ count() }})</span>
          }
        </h3>
        <ui-icon
          name="chevron-down"
          class="text-text-tertiary transition-transform duration-200 group-open:rotate-180 w-5 h-5"
        />
      </summary>
      <div class="p-0">
        <ng-content />
      </div>
    </details>
  `,
  encapsulation: ViewEncapsulation.None,
})
export class AccordionComponent {
  /** Title of the accordion section */
  title = input.required<string>();

  /** Count to display next to the title */
  count = input<number | undefined>(undefined);

  /** Whether the accordion is expanded */
  expanded = model<boolean>(false);

  onToggle(event: Event): void {
    const details = event.target as HTMLDetailsElement;
    this.expanded.set(details.open);
  }
}
