import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
} from '@angular/core';
import { CardComponent } from '@matchday/ui/atoms/card';
import { ScoreInputComponent } from '@matchday/ui/atoms/score-input';
import {
  StatButtonComponent,
  StatButtonAvatar,
} from '@matchday/ui/molecules/stat-button';
import { ButtonComponent } from '@matchday/ui/atoms/button';

@Component({
  selector: 'ui-match-results',
  standalone: true,
  imports: [
    CardComponent,
    ScoreInputComponent,
    StatButtonComponent,
    ButtonComponent,
  ],
  template: `
    <section>
      <h2 class="text-lg font-bold leading-tight tracking-tight pb-3">
        Resultados del Partido
      </h2>
      <ui-card class="p-5">
        <!-- Score Inputs -->
        <div class="flex items-center justify-center gap-6 py-2">
          <div class="flex flex-col items-center gap-2">
            <span
              class="text-xs font-bold text-text-secondary uppercase tracking-wider"
            >
              Nosotros
            </span>
            <ui-score-input
              [(value)]="homeScore"
              ariaLabel="Goles del equipo local"
            />
          </div>
          <span class="text-2xl font-bold text-text-tertiary">:</span>
          <div class="flex flex-col items-center gap-2">
            <span
              class="text-xs font-bold text-text-secondary uppercase tracking-wider"
            >
              Rival
            </span>
            <ui-score-input
              [(value)]="awayScore"
              ariaLabel="Goles del equipo visitante"
            />
          </div>
        </div>

        <!-- Stats Grid -->
        <div class="grid grid-cols-2 gap-3 mt-4">
          <ui-stat-button
            title="Goleadores"
            icon="ball-football"
            iconColor="primary"
            [avatars]="scorerAvatars()"
            [summary]="scorerSummary()"
            (buttonClick)="openScorer.emit()"
          />
          <ui-stat-button
            title="Asistentes"
            icon="star"
            iconColor="text-secondary"
            [avatars]="assistAvatars()"
            [summary]="assistSummary()"
            (buttonClick)="openAssist.emit()"
          />
          <ui-stat-button
            title="Tarjetas"
            icon="cards"
            iconColor="text-secondary"
            [avatars]="cardAvatars()"
            [summary]="cardSummary()"
            (buttonClick)="openCard.emit()"
          />
          <ui-stat-button
            title="MVP"
            icon="trophy"
            iconColor="accent-amber"
            [avatars]="mvpAvatars()"
            [summary]="mvpName()"
            (buttonClick)="openMvp.emit()"
          />
        </div>

        <ui-button [fullWidth]="true" class="mt-4" (click)="save.emit()">
          Guardar Resultados
        </ui-button>
      </ui-card>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MatchResultsComponent {
  homeScore = model<number | null>(null);
  awayScore = model<number | null>(null);

  scorerAvatars = input<StatButtonAvatar[]>([]);
  scorerSummary = input<string>('');

  assistAvatars = input<StatButtonAvatar[]>([]);
  assistSummary = input<string>('');

  cardAvatars = input<StatButtonAvatar[]>([]);
  cardSummary = input<string>('');

  mvpAvatars = input<StatButtonAvatar[]>([]);
  mvpName = input<string>('');

  openScorer = output<void>();
  openAssist = output<void>();
  openCard = output<void>();
  openMvp = output<void>();
  save = output<void>();
}
