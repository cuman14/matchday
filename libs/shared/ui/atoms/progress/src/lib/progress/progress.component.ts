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
})
export class ProgressComponent {
  value = input.required<number>();
  max = input<number>(100);
  color = input<ProgressColor>('primary');

  progressClasses = computed(() => {
    const colorMap: Record<ProgressColor, string> = {
      primary:
        '[&::-webkit-progress-value]:bg-primary [&::-moz-progress-bar]:bg-primary',
      success:
        '[&::-webkit-progress-value]:bg-confirmed [&::-moz-progress-bar]:bg-confirmed',
      warning:
        '[&::-webkit-progress-value]:bg-pending [&::-moz-progress-bar]:bg-pending',
    };

    return [
      'w-full h-2 rounded-full overflow-hidden appearance-none',
      '[&::-webkit-progress-bar]:bg-bg-light-alt-1 [&::-webkit-progress-bar]:rounded-full',
      '[&::-webkit-progress-value]:rounded-full [&::-webkit-progress-value]:transition-all [&::-webkit-progress-value]:duration-500',
      '[&::-moz-progress-bar]:rounded-full [&::-moz-progress-bar]:transition-all [&::-moz-progress-bar]:duration-500',
      colorMap[this.color()],
    ].join(' ');
  });
}
