import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageConfig } from '@matchday/core/layout';
import {
  CallupEntry,
  CallupStatus,
  createCallupEntry,
} from '@matchday/match/domain';
import {
  AvatarComponent,
  CardComponent,
  IconComponent,
  SearchInputComponent,
  StatusIndicatorComponent,
} from '@matchday/shared/ui';
import { ButtonComponent } from '@matchday/ui/atoms/button';

@Component({
  selector: 'app-callup-management',
  standalone: true,
  imports: [
    CommonModule,
    SearchInputComponent,
    StatusIndicatorComponent,
    AvatarComponent,
    CardComponent,
    IconComponent,
    ButtonComponent,
  ],
  templateUrl: './callup-management.component.html',
  styleUrl: './callup-management.component.css',
})
export class CallupManagementComponent implements PageConfig, OnInit {
  private route = inject(ActivatedRoute);

  pageTitle = 'Convocar Jugadores';
  pageShowHeader = true;
  pageEnableRefresh = false;

  matchId = signal<string>('');
  searchQuery = signal<string>('');
  callupEntries = signal<CallupEntry[]>([]);
  selectedPlayerIds = signal<string[]>([]);

  // Computed values
  filteredEntries = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) return this.callupEntries();

    return this.callupEntries().filter((entry) =>
      entry.playerName.toLowerCase().includes(query)
    );
  });

  selectedCount = computed(() => this.selectedPlayerIds().length);
  maxPlayers = signal(18);

  ngOnInit(): void {
    this.matchId.set(this.route.snapshot.paramMap.get('matchId') || '');

    // Mock data for development
    this.loadMockData();
  }

  private loadMockData(): void {
    const mockEntries: CallupEntry[] = [
      createCallupEntry(
        '1',
        'Alejandro Pérez',
        '',
        CallupStatus.CONFIRMED,
        true
      ),
      createCallupEntry('2', 'Sofía García', '', CallupStatus.PENDING, false),
      createCallupEntry(
        '3',
        'Carlos Rodríguez',
        '',
        CallupStatus.REJECTED,
        false
      ),
      createCallupEntry(
        '4',
        'Laura Martínez',
        '',
        CallupStatus.CONFIRMED,
        true
      ),
      createCallupEntry('5', 'Javier Gómez', '', CallupStatus.PENDING, false),
    ];

    this.callupEntries.set(mockEntries);
    this.selectedPlayerIds.set(['1', '4']);
  }

  togglePlayerSelection(playerId: string): void {
    const current = this.selectedPlayerIds();
    if (current.includes(playerId)) {
      this.selectedPlayerIds.set(current.filter((id) => id !== playerId));
    } else {
      this.selectedPlayerIds.set([...current, playerId]);
    }
  }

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

  sendReminder(): void {
    console.log(
      'Sending reminder to selected players:',
      this.selectedPlayerIds()
    );
  }

  updateList(): void {
    console.log('Updating callup list:', this.selectedPlayerIds());
  }
}
