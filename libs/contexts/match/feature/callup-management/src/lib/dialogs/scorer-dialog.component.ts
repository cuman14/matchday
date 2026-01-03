import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CallupEntry } from '@matchday/match/domain';
import { UI_DIALOG_DATA, UI_DIALOG_REF } from '@matchday/shared/ui/overlay';
import { AvatarComponent } from '@matchday/ui/atoms/avatar';
import { ButtonComponent } from '@matchday/ui/atoms/button';
import { CounterComponent } from '@matchday/ui/atoms/counter';

export interface ScorerDialogData {
  players: CallupEntry[];
  initialScorers: Map<string, number>;
}

@Component({
  selector: 'app-scorer-dialog',
  standalone: true,
  imports: [CommonModule, AvatarComponent, CounterComponent, ButtonComponent],
  template: `
    <div class="space-y-4">
      <p class="text-sm text-text-secondary px-1">
        Registra los goles marcados por cada jugador.
      </p>
      <div class="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
        @for (player of players; track player.playerId) {
        <div
          class="flex items-center justify-between p-3 rounded-xl border border-border-light bg-surface-secondary"
        >
          <div class="flex items-center gap-3">
            <ui-avatar [src]="player.playerAvatar" size="sm" />
            <span class="font-medium text-text-primary">{{
              player.playerName
            }}</span>
          </div>
          <ui-counter
            [value]="tempScorers.get(player.playerId) || 0"
            (valueChange)="updateScorer(player.playerId, $event)"
          />
        </div>
        }
      </div>

      <div class="pt-2">
        <ui-button [fullWidth]="true" (click)="save()">
          Confirmar Goles
        </ui-button>
      </div>
    </div>
  `,
})
export class ScorerDialogComponent {
  private dialogRef = inject(UI_DIALOG_REF);
  private data = inject<ScorerDialogData>(UI_DIALOG_DATA);

  players = this.data.players;
  tempScorers = new Map(this.data.initialScorers);

  updateScorer(playerId: string, count: number) {
    if (count > 0) {
      this.tempScorers.set(playerId, count);
    } else {
      this.tempScorers.delete(playerId);
    }
  }

  save() {
    this.dialogRef.close(this.tempScorers);
  }
}
