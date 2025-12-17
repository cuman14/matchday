import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

export type StatusType = 'success' | 'warning' | 'error' | 'neutral';

@Component({
  selector: 'ui-status-indicator',
  standalone: true,
  imports: [NgClass],
  template: `
    <div class="inline-flex items-center gap-1.5">
      <span
        class="w-2 h-2 rounded-full shrink-0"
        [ngClass]="{
          'bg-accent-green': status() === 'success',
          'bg-accent-amber': status() === 'warning',
          'bg-accent-red': status() === 'error',
          'bg-accent-neutral': status() === 'neutral'
        }"
      ></span>
      <span
        class="text-sm font-medium leading-5"
        [ngClass]="{
          'text-accent-green': status() === 'success',
          'text-accent-amber': status() === 'warning',
          'text-accent-red': status() === 'error',
          'text-accent-neutral': status() === 'neutral'
        }"
        >{{ label() }}</span
      >
    </div>
  `,
  styles: [],
})
export class StatusIndicatorComponent {
  status = input<StatusType>('neutral');
  label = input<string>('');
}
