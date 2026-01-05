import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { CallupEntry } from '@matchday/match/domain';
import { UI_DIALOG_DATA, UI_DIALOG_REF } from '@matchday/shared/ui/overlay';
import { AvatarComponent } from '@matchday/ui/atoms/avatar';
import { ButtonComponent } from '@matchday/ui/atoms/button';
import { CounterComponent } from '@matchday/ui/atoms/counter';

export interface CardDialogData {
  players: CallupEntry[];
  initialCards: Map<string, { yellow: number; red: number }>;
}

@Component({
  selector: 'app-card-dialog',
  standalone: true,
  imports: [CommonModule, AvatarComponent, CounterComponent, ButtonComponent],
  template: `
    <div class="space-y-4">
      <p class="text-sm text-text-secondary px-1">
        Registra las tarjetas amarillas y rojas.
      </p>
      <div class="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
        @for (player of players; track player.playerId) {
        <div
          class="p-3 rounded-xl border border-border-light bg-surface-secondary space-y-3"
        >
          <div
            class="flex items-center gap-3 pb-1 border-b border-border-light/50"
          >
            <ui-avatar [src]="player.playerAvatar" size="sm" />
            <span class="font-medium text-text-primary">{{
              player.playerName
            }}</span>
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-2 h-4 bg-yellow-400 rounded-sm"></div>
              <span class="text-sm">Amarillas</span>
            </div>
            <ui-counter
              [value]="tempCards.get(player.playerId)?.yellow || 0"
              [max]="2"
              (valueChange)="updateCard(player.playerId, 'yellow', $event)"
            />
          </div>
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <div class="w-2 h-4 bg-red-500 rounded-sm"></div>
              <span class="text-sm">Rojas</span>
            </div>
            <ui-counter
              [value]="tempCards.get(player.playerId)?.red || 0"
              [max]="1"
              (valueChange)="updateCard(player.playerId, 'red', $event)"
            />
          </div>
        </div>
        }
      </div>

      <div class="pt-2">
        <ui-button [fullWidth]="true" (click)="save()">
          Confirmar Tarjetas
        </ui-button>
      </div>
    </div>
  `,
})
export class CardDialogComponent {
  private dialogRef = inject(UI_DIALOG_REF);
  private data = inject<CardDialogData>(UI_DIALOG_DATA);

  players = this.data.players;
  tempCards = new Map(this.data.initialCards);

  updateCard(playerId: string, type: 'yellow' | 'red', count: number) {
    const current = this.tempCards.get(playerId) || { yellow: 0, red: 0 };
    this.tempCards.set(playerId, { ...current, [type]: count });
  }

  save() {
    this.dialogRef.close(this.tempCards);
  }
}
