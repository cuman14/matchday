import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { CallupEntry, CallupStatus } from '@matchday/match/domain';
import { AvatarComponent } from '@matchday/ui/atoms/avatar';
import { IconComponent } from '@matchday/ui/atoms/icon';
import { SearchInputComponent } from '@matchday/ui/atoms/search-input';
import { StatusIndicatorComponent } from '@matchday/ui/atoms/status-indicator';
import { AccordionComponent } from '@matchday/ui/molecules/accordion';

@Component({
  selector: 'ui-callup-list',
  standalone: true,
  imports: [
    CommonModule,
    AvatarComponent,
    IconComponent,
    SearchInputComponent,
    StatusIndicatorComponent,
    AccordionComponent,
  ],
  template: `
    <section>
      <h2 class="text-lg font-bold leading-tight tracking-tight pb-2">
        Jugadores Convocados
      </h2>
      <div class="py-3">
        <ui-search-input
          [(value)]="searchQuery"
          placeholder="Buscar jugador..."
        />
      </div>

      <div class="flex flex-col gap-2 pb-32">
        <!-- Confirmed Players -->
        <ui-accordion
          title="Confirmados"
          [count]="confirmedPlayers().length"
          [(expanded)]="confirmedExpanded"
        >
          @for (entry of confirmedPlayers(); track entry.playerId) {
          <div
            class="flex items-center gap-4 px-4 min-h-16 py-2 justify-between border-b border-border-light last:border-b-0 hover:bg-hover-bg transition-colors cursor-pointer"
            (click)="editPlayer.emit(entry)"
          >
            <div class="flex items-center gap-3 flex-1">
              <ui-avatar
                [src]="entry.playerAvatar"
                [alt]="entry.playerName"
                size="md"
              />
              <div class="flex flex-col">
                <p class="text-base font-medium">{{ entry.playerName }}</p>
                <ui-status-indicator
                  [status]="getStatusType(entry.status)"
                  [label]="getStatusLabel(entry.status)"
                />
              </div>
            </div>
            <ui-icon name="pencil" class="w-5 h-5 text-text-tertiary" />
          </div>
          }
        </ui-accordion>

        <!-- Pending Players -->
        <ui-accordion title="Pendientes" [count]="pendingPlayers().length">
          @for (entry of pendingPlayers(); track entry.playerId) {
          <div
            class="flex items-center gap-4 px-4 min-h-16 py-2 justify-between border-b border-border-light last:border-b-0 hover:bg-hover-bg transition-colors cursor-pointer"
            (click)="editPlayer.emit(entry)"
          >
            <div class="flex items-center gap-3 flex-1">
              <ui-avatar
                [src]="entry.playerAvatar"
                [alt]="entry.playerName"
                size="md"
              />
              <div class="flex flex-col">
                <p class="text-base font-medium">{{ entry.playerName }}</p>
                <ui-status-indicator
                  [status]="getStatusType(entry.status)"
                  [label]="getStatusLabel(entry.status)"
                />
              </div>
            </div>
            <ui-icon name="pencil" class="w-5 h-5 text-text-tertiary" />
          </div>
          }
        </ui-accordion>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CallupListComponent {
  searchQuery = model<string>('');
  confirmedPlayers = input<CallupEntry[]>([]);
  pendingPlayers = input<CallupEntry[]>([]);
  confirmedExpanded = model<boolean>(true);

  editPlayer = output<CallupEntry>();

  getStatusType(status: CallupStatus): 'success' | 'warning' | 'error' {
    switch (status) {
      case CallupStatus.CONFIRMED:
        return 'success';
      case CallupStatus.PENDING:
        return 'warning';
      case CallupStatus.REJECTED:
        return 'error';
      default:
        return 'warning';
    }
  }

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
}
