import { Component, input } from '@angular/core';
import { CardComponent } from '@matchday/shared/ui';

export type StatCardValueColor =
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'neutral';

@Component({
  selector: 'ui-stat-card',
  standalone: true,
  imports: [CardComponent],
  template: `
    <ui-card class="ui-stat-card">
      <div class="ui-stat-card-content">
        <p class="ui-stat-card-label">{{ label() }}</p>
        <p [class]="'ui-stat-card-value ui-stat-card-value-' + valueColor()">
          {{ value() }}
        </p>
      </div>
    </ui-card>
  `,
  styleUrl: './stat-card.css',
})
export class StatCardComponent {
  label = input.required<string>();
  value = input.required<string>();
  valueColor = input<StatCardValueColor>('primary');
}
