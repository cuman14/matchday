import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { CallupEntry, CallupStatus } from '@matchday/match/domain';
import { UI_DIALOG_DATA, UI_DIALOG_REF } from '@matchday/shared/ui/overlay';
import { AvatarComponent } from '@matchday/ui/atoms/avatar';
import { ButtonComponent } from '@matchday/ui/atoms/button';
import { CounterComponent } from '@matchday/ui/atoms/counter';
import { IconComponent } from '@matchday/ui/atoms/icon';
import { ToggleComponent } from '@matchday/ui/atoms/toggle';

export interface PlayerStatsDialogData {
  player: CallupEntry;
  initialGoals: number;
  initialAssists: number;
  isMvp: boolean;
}

export interface PlayerStatsDialogResult {
  goals: number;
  assists: number;
  isMvp: boolean;
}

@Component({
  selector: 'app-player-stats-dialog',
  standalone: true,
  imports: [
    CommonModule,
    AvatarComponent,
    CounterComponent,
    ToggleComponent,
    IconComponent,
    ButtonComponent,
  ],
  template: `
    <div class="space-y-4">
      <div class="flex flex-col items-center gap-4 pb-4">
        <ui-avatar [src]="player.playerAvatar" size="xl" />
        <div class="text-center">
          <h4 class="text-xl font-bold text-text-primary">
            {{ player.playerName }}
          </h4>
          <p class="text-sm text-text-secondary">
            {{ getStatusLabel(player.status) }}
          </p>
        </div>
      </div>

      <div class="space-y-3">
        <div
          class="flex items-center justify-between p-3 rounded-xl border border-border-light bg-surface-secondary"
        >
          <span class="font-bold text-text-primary">Goles</span>
          <ui-counter
            [value]="playerGoals()"
            (valueChange)="playerGoals.set($event)"
          />
        </div>
        <div
          class="flex items-center justify-between p-3 rounded-xl border border-border-light bg-surface-secondary"
        >
          <span class="font-bold text-text-primary">Asistencias</span>
          <ui-counter
            [value]="playerAssists()"
            (valueChange)="playerAssists.set($event)"
          />
        </div>
        <div
          class="flex items-center justify-between p-3 rounded-xl border border-accent-amber/20 bg-accent-amber/5"
        >
          <div class="flex items-center gap-2">
            <ui-icon name="star" class="w-5 h-5 text-accent-amber" />
            <span class="font-bold text-text-primary">MVP del Partido</span>
          </div>
          <ui-toggle
            [checked]="playerIsMvp()"
            (checkedChange)="playerIsMvp.set($event)"
            label="MVP del partido"
          />
        </div>
      </div>

      <div class="pt-2">
        <ui-button [fullWidth]="true" (click)="save()">
          Guardar Cambios
        </ui-button>
      </div>
    </div>
  `,
})
export class PlayerStatsDialogComponent {
  private dialogRef = inject(UI_DIALOG_REF);
  private data = inject<PlayerStatsDialogData>(UI_DIALOG_DATA);

  player = this.data.player;
  playerGoals = signal(this.data.initialGoals);
  playerAssists = signal(this.data.initialAssists);
  playerIsMvp = signal(this.data.isMvp);

  getStatusLabel(status: CallupStatus): string {
    switch (status) {
      case CallupStatus.CONFIRMED:
        return 'Confirmado';
      case CallupStatus.PENDING:
        return 'Pendiente';
      case CallupStatus.REJECTED:
        return 'Rechazado';
      default:
        return 'Pendiente';
    }
  }

  save() {
    this.dialogRef.close({
      goals: this.playerGoals(),
      assists: this.playerAssists(),
      isMvp: this.playerIsMvp(),
    });
  }
}
