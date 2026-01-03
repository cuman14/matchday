import { Component, computed, input } from '@angular/core';

export type BadgeVariant =
  | 'neutral'
  | 'primary'
  | 'success'
  | 'warning'
  | 'error';

@Component({
  selector: 'ui-badge',
  standalone: true,
  imports: [],
  template: '<ng-content />',
  host: {
    '[class]': 'badgeClasses()',
  },
})
export class BadgeComponent {
  variant = input<BadgeVariant>('neutral');
  overlap = input<boolean>(false);

  badgeClasses = computed(() => {
    const variantMap: Record<BadgeVariant, string> = {
      neutral: 'bg-bg-light-alt-1 text-text-light-secondary',
      primary: 'bg-primary text-text-dark-primary',
      success: 'bg-confirmed text-white',
      warning: 'bg-pending text-white',
      error: 'bg-rejected text-white',
    };

    const classes = [
      'flex',
      'items-center',
      'justify-center',
      'rounded-full',
      'text-xs',
      'font-medium',
      'h-8',
      'w-8',
      variantMap[this.variant()],
    ];

    if (this.overlap()) classes.push('ring-2 ring-surface-light');

    return classes.join(' ');
  });
}
