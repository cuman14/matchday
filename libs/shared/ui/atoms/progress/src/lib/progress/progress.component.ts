import { Component, computed, input } from '@angular/core';

export type ProgressColor = 'primary' | 'success' | 'warning';

@Component({
  selector: 'ui-progress',
  standalone: true,
  imports: [],
  template: `
    <progress
      [value]="value()"
      [max]="max()"
      [class]="progressClasses()"
    ></progress>
  `,
  styleUrl: './progress.css',
})
export class ProgressComponent {
  value = input.required<number>();
  max = input<number>(100);
  color = input<ProgressColor>('primary');

  progressClasses = computed(() => {
    return `ui-progress ui-progress-${this.color()}`;
  });
}
