import { CommonModule } from '@angular/common';
import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PageConfig } from '@matchday/core/layout';
import {
  CallupEntry,
  CallupStatus,
  createCallupEntry,
} from '@matchday/match/domain';
import { MatchInfoHeaderComponent } from '@matchday/match/ui';
import { UiDialogService } from '@matchday/shared/ui/overlay';
import { AvatarComponent } from '@matchday/ui/atoms/avatar';
import { ButtonComponent } from '@matchday/ui/atoms/button';
import { CardComponent } from '@matchday/ui/atoms/card';
import { IconComponent } from '@matchday/ui/atoms/icon';
import { ScoreInputComponent } from '@matchday/ui/atoms/score-input';
import { SearchInputComponent } from '@matchday/ui/atoms/search-input';
import { StatusIndicatorComponent } from '@matchday/ui/atoms/status-indicator';
import { AccordionComponent } from '@matchday/ui/molecules/accordion';
import {
  StatButtonAvatar,
  StatButtonComponent,
} from '@matchday/ui/molecules/stat-button';
import { AssistDialogComponent } from './dialogs/assist-dialog.component';
import { CardDialogComponent } from './dialogs/card-dialog.component';
import { MvpDialogComponent } from './dialogs/mvp-dialog.component';
import {
  PlayerStatsDialogComponent,
  PlayerStatsDialogData,
  PlayerStatsDialogResult,
} from './dialogs/player-stats-dialog.component';
import { ScorerDialogComponent } from './dialogs/scorer-dialog.component';

interface MatchInfo {
  rival: string;
  date: string;
  time: string;
  location: string;
}

@Component({
  selector: 'app-callup-management',
  standalone: true,
  imports: [
    CommonModule,
    MatchInfoHeaderComponent,
    AvatarComponent,
    CardComponent,
    IconComponent,
    ScoreInputComponent,
    SearchInputComponent,
    StatusIndicatorComponent,
    ButtonComponent,
    AccordionComponent,
    StatButtonComponent,
  ],
  templateUrl: './callup-management.component.html',
  styleUrl: './callup-management.component.css',
})
export class CallupManagementComponent implements PageConfig, OnInit {
  private route = inject(ActivatedRoute);
  private dialogService = inject(UiDialogService);

  pageTitle = 'Gestión de Encuentro';
  pageShowHeader = true;
  pageEnableRefresh = false;

  // Match Info
  matchId = signal<string>('');
  matchInfo = signal<MatchInfo>({
    rival: 'Titanes FC',
    date: 'Sábado, 25 de Mayo',
    time: '16:00h',
    location: 'Campo Municipal',
  });

  // Score
  homeScore = signal<number | null>(null);
  awayScore = signal<number | null>(null);

  // Player Stats
  scorers = signal<Map<string, number>>(new Map());
  assists = signal<Map<string, number>>(new Map());
  cards = signal<Map<string, { yellow: number; red: number }>>(new Map());
  mvpPlayerId = signal<string | null>(null);

  // Search and filters
  searchQuery = signal<string>('');
  callupEntries = signal<CallupEntry[]>([]);
  selectedPlayerIds = signal<string[]>([]);

  // Accordion states
  confirmedExpanded = signal<boolean>(true);

  // Computed values
  filteredEntries = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) return this.callupEntries();
    return this.callupEntries().filter((entry) =>
      entry.playerName.toLowerCase().includes(query)
    );
  });

  confirmedPlayers = computed(() =>
    this.filteredEntries().filter((e) => e.status === CallupStatus.CONFIRMED)
  );

  pendingPlayers = computed(() =>
    this.filteredEntries().filter((e) => e.status === CallupStatus.PENDING)
  );

  selectedCount = computed(() => this.selectedPlayerIds().length);
  maxPlayers = signal(18);

  // Stat button avatars
  scorerAvatars = computed<StatButtonAvatar[]>(() => {
    const result: StatButtonAvatar[] = [];
    this.scorers().forEach((count, playerId) => {
      const player = this.callupEntries().find((e) => e.playerId === playerId);
      if (player && count > 0) {
        result.push({ src: player.playerAvatar, count });
      }
    });
    return result;
  });

  scorerSummary = computed(() => {
    const total = Array.from(this.scorers().values()).reduce(
      (sum, c) => sum + c,
      0
    );
    if (total === 0) return '';
    return `${total} ${total === 1 ? 'gol registrado' : 'goles registrados'}`;
  });

  assistAvatars = computed<StatButtonAvatar[]>(() => {
    const result: StatButtonAvatar[] = [];
    this.assists().forEach((count, playerId) => {
      const player = this.callupEntries().find((e) => e.playerId === playerId);
      if (player && count > 0) {
        result.push({ src: player.playerAvatar, count });
      }
    });
    return result;
  });

  assistSummary = computed(() => {
    const total = Array.from(this.assists().values()).reduce(
      (sum, c) => sum + c,
      0
    );
    if (total === 0) return '';
    return `${total} ${total === 1 ? 'asistencia' : 'asistencias'}`;
  });

  cardAvatars = computed<StatButtonAvatar[]>(() => {
    const result: StatButtonAvatar[] = [];
    this.cards().forEach((data, playerId) => {
      const player = this.callupEntries().find((e) => e.playerId === playerId);
      if (player && (data.yellow > 0 || data.red > 0)) {
        result.push({
          src: player.playerAvatar,
          count: data.yellow + data.red,
        });
      }
    });
    return result;
  });

  cardSummary = computed(() => {
    let total = 0;
    this.cards().forEach((data) => (total += data.yellow + data.red));
    if (total === 0) return 'Sin registros';
    return `${total} ${total === 1 ? 'tarjeta' : 'tarjetas'}`;
  });

  mvpAvatars = computed<StatButtonAvatar[]>(() => {
    const mvpId = this.mvpPlayerId();
    if (!mvpId) return [];
    const player = this.callupEntries().find((e) => e.playerId === mvpId);
    if (!player) return [];
    return [{ src: player.playerAvatar }];
  });

  mvpName = computed(() => {
    const mvpId = this.mvpPlayerId();
    if (!mvpId) return 'Sin asignar';
    const player = this.callupEntries().find((e) => e.playerId === mvpId);
    return player?.playerName || 'Sin asignar';
  });

  ngOnInit(): void {
    this.matchId.set(this.route.snapshot.paramMap.get('matchId') || '');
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
      createCallupEntry(
        '2',
        'Laura Martínez',
        '',
        CallupStatus.CONFIRMED,
        true
      ),
      createCallupEntry('3', 'Sofía García', '', CallupStatus.PENDING, false),
      createCallupEntry(
        '4',
        'Carlos Rodríguez',
        '',
        CallupStatus.PENDING,
        false
      ),
    ];

    this.callupEntries.set(mockEntries);
    this.selectedPlayerIds.set(['1', '2']);

    // Mock stats
    this.scorers.set(
      new Map([
        ['1', 2],
        ['2', 1],
      ])
    );
    this.assists.set(new Map([['2', 1]]));
    this.mvpPlayerId.set('1');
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

  // Actions
  sendReminder(): void {
    console.log('Sending reminder to pending players');
  }

  refreshData(): void {
    console.log('Refreshing data');
    this.loadMockData();
  }

  saveResults(): void {
    console.log('Saving match results:', {
      homeScore: this.homeScore(),
      awayScore: this.awayScore(),
      scorers: Object.fromEntries(this.scorers()),
      assists: Object.fromEntries(this.assists()),
      mvp: this.mvpPlayerId(),
    });
  }

  saveCallup(): void {
    console.log('Saving callup:', this.selectedPlayerIds());
  }

  // Modal actions
  openScorerModal(): void {
    const dialogRef = this.dialogService.open(ScorerDialogComponent, {
      title: 'Goleadores',
      data: {
        players: this.confirmedPlayers(),
        initialScorers: this.scorers(),
      },
    });

    dialogRef.closed.subscribe((result) => {
      if (result) this.scorers.set(result);
    });
  }

  openAssistModal(): void {
    const dialogRef = this.dialogService.open(AssistDialogComponent, {
      title: 'Asistencias',
      data: {
        players: this.confirmedPlayers(),
        initialAssists: this.assists(),
      },
    });

    dialogRef.closed.subscribe((result) => {
      if (result) this.assists.set(result);
    });
  }

  openCardModal(): void {
    const dialogRef = this.dialogService.open(CardDialogComponent, {
      title: 'Tarjetas',
      data: {
        players: this.confirmedPlayers(),
        initialCards: this.cards(),
      },
    });

    dialogRef.closed.subscribe((result) => {
      if (result) this.cards.set(result);
    });
  }

  openMvpModal(): void {
    const dialogRef = this.dialogService.open(MvpDialogComponent, {
      title: 'MVP del Partido',
      data: {
        players: this.confirmedPlayers(),
        initialMvpId: this.mvpPlayerId(),
      },
    });

    dialogRef.closed.subscribe((result) => {
      if (result !== undefined) this.mvpPlayerId.set(result);
    });
  }

  openPlayerStatsModal(player: CallupEntry): void {
    const data: PlayerStatsDialogData = {
      player,
      initialGoals: this.scorers().get(player.playerId) || 0,
      initialAssists: this.assists().get(player.playerId) || 0,
      isMvp: this.mvpPlayerId() === player.playerId,
    };

    const dialogRef = this.dialogService.open(PlayerStatsDialogComponent, {
      title: 'Editar Estadísticas',
      data,
    });

    dialogRef.closed.subscribe(
      (result: PlayerStatsDialogResult | undefined) => {
        if (!result) return;

        // Update scorers
        const newScorers = new Map(this.scorers());
        if (result.goals > 0) newScorers.set(player.playerId, result.goals);
        else newScorers.delete(player.playerId);
        this.scorers.set(newScorers);

        // Update assists
        const newAssists = new Map(this.assists());
        if (result.assists > 0) newAssists.set(player.playerId, result.assists);
        else newAssists.delete(player.playerId);
        this.assists.set(newAssists);

        // Update MVP
        if (result.isMvp) {
          this.mvpPlayerId.set(player.playerId);
        } else if (this.mvpPlayerId() === player.playerId) {
          this.mvpPlayerId.set(null);
        }
      }
    );
  }
}
