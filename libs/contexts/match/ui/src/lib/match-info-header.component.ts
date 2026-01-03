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
    <ui-card class="match-info-header">
      <p class="match-info-label">Próximo Partido</p>
      <h2 class="match-info-rival">Vs. {{ rival() }}</h2>
      <p class="match-info-details">
        {{ date() }} • {{ time() }} • {{ location() }}
      </p>
    </ui-card>
  `,
  styles: `
    .match-info-header {
      text-align: center;
      padding: 1.5rem 1rem;
    }

    .match-info-label {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--color-primary);
      text-transform: uppercase;
      letter-spacing: 0.05em;
      margin: 0 0 0.25rem 0;
    }

    .match-info-rival {
      font-size: 1.5rem;
      font-weight: 700;
      margin: 0 0 0.5rem 0;
      color: var(--color-text-primary);
    }

    .match-info-details {
      font-size: 0.875rem;
      font-family: var(--font-sans);
      color: var(--color-text-secondary);
      margin: 0;
    }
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
