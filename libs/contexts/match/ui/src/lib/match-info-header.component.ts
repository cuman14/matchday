import { Component, input, ViewEncapsulation } from '@angular/core';
import { CardComponent } from '@matchday/shared/ui';

/**
 * Match info header component.
 * Displays match details: opponent, date, time, and location.
 *
 * @example
 * ```html
 * <match-info-header
 *   rival="Titanes FC"
 *   date="Sábado, 25 de Mayo"
 *   time="16:00h"
 *   location="Campo Municipal"
 * />
 * ```
 */
@Component({
  selector: 'match-info-header',
  standalone: true,
  imports: [CardComponent],
  template: `
    <ui-card class="text-center p-6 px-4">
      <p
        class="text-sm font-semibold text-primary uppercase tracking-wider m-0 mb-1"
      >
        Próximo Partido
      </p>
      <h2 class="text-2xl font-bold m-0 mb-2 text-text-primary">
        Vs. {{ rival() }}
      </h2>
      <p class="text-sm font-sans text-text-secondary m-0">
        {{ date() }} • {{ time() }} • {{ location() }}
      </p>
    </ui-card>
  `,
  encapsulation: ViewEncapsulation.None,
})
export class MatchInfoHeaderComponent {
  /** Opponent team name */
  rival = input.required<string>();

  /** Match date */
  date = input.required<string>();

  /** Match time */
  time = input.required<string>();

  /** Match location */
  location = input.required<string>();
}
