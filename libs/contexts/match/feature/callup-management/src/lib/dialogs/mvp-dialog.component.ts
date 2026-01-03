import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CallupEntry } from '@matchday/match/domain';
import { UI_DIALOG_DATA, UI_DIALOG_REF } from '@matchday/shared/ui/overlay';
import { AvatarComponent } from '@matchday/ui/atoms/avatar';
import { IconComponent } from '@matchday/ui/atoms/icon';

export interface MvpDialogData {
  players: CallupEntry[];
  initialMvpId: string | null;
}

@Component({
  selector: 'app-mvp-dialog',
  standalone: true,
  imports: [CommonModule, AvatarComponent, IconComponent],
  template: `
    <div class="space-y-4">
      <p class="text-sm text-text-secondary px-1">
        Selecciona al mejor jugador del encuentro.
      </p>
      <div class="space-y-2 max-h-[60vh] overflow-y-auto pr-1">
        <!-- Option for None -->
        <div
          class="flex items-center justify-between p-3 rounded-xl border transition-colors cursor-pointer"
          [class]="
            !tempMvpId
              ? 'border-accent-amber bg-accent-amber/5'
              : 'border-border-light bg-surface-secondary'
          "
          (click)="selectMvp(null)"
        >
          <span class="font-medium text-text-primary">Sin asignar</span>
          @if (!tempMvpId) {
          <ui-icon name="check" class="w-5 h-5 text-accent-amber" />
          }
        </div>

        @for (player of players; track player.playerId) {
        <div
          class="flex items-center justify-between p-3 rounded-xl border transition-colors cursor-pointer"
          [class]="
            tempMvpId === player.playerId
              ? 'border-accent-amber bg-accent-amber/5'
              : 'border-border-light bg-surface-secondary'
          "
          (click)="selectMvp(player.playerId)"
        >
          <div class="flex items-center gap-3">
            <ui-avatar [src]="player.playerAvatar" size="sm" />
            <span class="font-medium text-text-primary">{{
              player.playerName
            }}</span>
          </div>
          @if (tempMvpId === player.playerId) {
          <ui-icon name="check" class="w-5 h-5 text-accent-amber" />
          }
        </div>
        }
      </div>
    </div>
  `,
})
export class MvpDialogComponent {
  private dialogRef = inject(UI_DIALOG_REF);
  private data = inject<MvpDialogData>(UI_DIALOG_DATA);

  players = this.data.players;
  tempMvpId = this.data.initialMvpId;

  selectMvp(playerId: string | null) {
    this.tempMvpId = playerId;
    // For MVP, we close immediately after selection for better UX
    this.dialogRef.close(playerId);
  }
}
