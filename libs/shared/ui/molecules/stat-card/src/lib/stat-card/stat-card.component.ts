import { Component, computed, input } from '@angular/core';
import { CardComponent } from '../../../../../atoms/card/src/index';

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
    <ui-card class="w-full p-4">
      <div class="flex items-center justify-between">
        <p class="text-base font-medium text-text-secondary m-0">
          {{ label() }}
        </p>
        <p [class]="'text-lg font-bold m-0 ' + valueColorClass()">
          {{ value() }}
        </p>
      </div>
    </ui-card>
  `,
})
export class StatCardComponent {
  label = input.required<string>();
  value = input.required<string>();
  valueColor = input<StatCardValueColor>('primary');

  valueColorClass = computed(() => {
    const colors: Record<StatCardValueColor, string> = {
      primary: 'text-primary',
      success: 'text-confirmed',
      warning: 'text-pending',
      danger: 'text-rejected',
      neutral: 'text-text-primary',
    };
    return colors[this.valueColor()];
  });
}
