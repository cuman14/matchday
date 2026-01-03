import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CallupEntry } from '@matchday/match/domain';
import { UI_DIALOG_DATA, UI_DIALOG_REF } from '@matchday/shared/ui/overlay';
import { AvatarComponent } from '@matchday/ui/atoms/avatar';
import { ButtonComponent } from '@matchday/ui/atoms/button';
import { CounterComponent } from '@matchday/ui/atoms/counter';

export interface AssistDialogData {
  players: CallupEntry[];
  initialAssists: Map<string, number>;
}

@Component({
  selector: 'app-assist-dialog',
  standalone: true,
  imports: [CommonModule, AvatarComponent, CounterComponent, ButtonComponent],
  template: `
    <div class="space-y-4">
      <p class="text-sm text-text-secondary px-1">
        Registra las asistencias de cada jugador.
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
            [value]="tempAssists.get(player.playerId) || 0"
            (valueChange)="updateAssist(player.playerId, $event)"
          />
        </div>
        }
      </div>

      <div class="pt-2">
        <ui-button [fullWidth]="true" (click)="save()">
          Confirmar Asistencias
        </ui-button>
      </div>
    </div>
  `,
})
export class AssistDialogComponent {
  private dialogRef = inject(UI_DIALOG_REF);
  private data = inject<AssistDialogData>(UI_DIALOG_DATA);

  players = this.data.players;
  tempAssists = new Map(this.data.initialAssists);

  updateAssist(playerId: string, count: number) {
    if (count > 0) {
      this.tempAssists.set(playerId, count);
    } else {
      this.tempAssists.delete(playerId);
    }
  }

  save() {
    this.dialogRef.close(this.tempAssists);
  }
}
