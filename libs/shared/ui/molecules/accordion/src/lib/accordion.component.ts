import { Component, input, model, ViewEncapsulation } from '@angular/core';
import { IconComponent } from '@matchday/ui/atoms/icon';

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
      class="ui-accordion"
      [open]="expanded()"
      (toggle)="onToggle($event)"
    >
      <summary class="ui-accordion-header">
        <h3 class="ui-accordion-title">
          {{ title() }}
          @if (count() !== undefined) {
          <span class="ui-accordion-count">({{ count() }})</span>
          }
        </h3>
        <ui-icon name="chevron-down" class="ui-accordion-icon w-5 h-5" />
      </summary>
      <div class="ui-accordion-content">
        <ng-content />
      </div>
    </details>
  `,
  styleUrl: './accordion.css',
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
