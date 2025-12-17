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
  styleUrl: './badge.css',
  host: {
    '[class]': 'badgeClasses()',
  },
})
export class BadgeComponent {
  variant = input<BadgeVariant>('neutral');
  overlap = input<boolean>(false);

  badgeClasses = computed(() => {
    const classes = ['ui-badge', `ui-badge-${this.variant()}`];
    if (this.overlap()) classes.push('ui-badge-overlap');
    return classes.join(' ');
  });
}
