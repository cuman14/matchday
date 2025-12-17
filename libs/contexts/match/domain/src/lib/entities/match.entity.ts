// Match Domain - Entity
import { CallupEntry } from './callup-entry';

export enum MatchStatus {
  SCHEDULED = 'SCHEDULED',
  IN_PROGRESS = 'IN_PROGRESS',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export interface MatchResult {
  homeScore: number;
  awayScore: number;
}

export class Match {
  constructor(
    public readonly id: string,
    public teamId: string,
    public opponent: string,
    public date: Date,
    public venue: string,
    public status: MatchStatus = MatchStatus.SCHEDULED,
    public lineupPlayerIds: string[] = [],
    public substitutePlayerIds: string[] = [],
    public confirmedPlayerIds: string[] = [],
    public callupEntries: CallupEntry[] = [],
    public result?: MatchResult,
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  publishLineup(starterIds: string[], substituteIds: string[]): void {
    if (starterIds.length > 11) {
      throw new Error('Starting lineup cannot exceed 11 players');
    }
    this.lineupPlayerIds = starterIds;
    this.substitutePlayerIds = substituteIds;
    this.updatedAt = new Date();
  }

  confirmPlayerAttendance(playerId: string): void {
    if (!this.confirmedPlayerIds.includes(playerId)) {
      this.confirmedPlayerIds.push(playerId);
      this.updatedAt = new Date();
    }
  }

  startMatch(): void {
    if (this.status !== MatchStatus.SCHEDULED) {
      throw new Error('Only scheduled matches can be started');
    }
    this.status = MatchStatus.IN_PROGRESS;
    this.updatedAt = new Date();
  }

  completeMatch(homeScore: number, awayScore: number): void {
    if (this.status !== MatchStatus.IN_PROGRESS) {
      throw new Error('Only in-progress matches can be completed');
    }
    this.status = MatchStatus.COMPLETED;
    this.result = { homeScore, awayScore };
    this.updatedAt = new Date();
  }

  cancelMatch(): void {
    this.status = MatchStatus.CANCELLED;
    this.updatedAt = new Date();
  }

  isPlayerConfirmed(playerId: string): boolean {
    return this.confirmedPlayerIds.includes(playerId);
  }

  // Callup Management Methods
  updateCallupList(entries: CallupEntry[]): void {
    this.callupEntries = entries;
    this.updatedAt = new Date();
  }

  selectPlayer(playerId: string): void {
    const entry = this.callupEntries.find((e) => e.playerId === playerId);
    if (entry) {
      entry.isSelected = true;
      this.updatedAt = new Date();
    }
  }

  deselectPlayer(playerId: string): void {
    const entry = this.callupEntries.find((e) => e.playerId === playerId);
    if (entry) {
      entry.isSelected = false;
      this.updatedAt = new Date();
    }
  }

  getSelectedPlayers(): CallupEntry[] {
    return this.callupEntries.filter((e) => e.isSelected);
  }

  getConfirmedCount(): number {
    return this.callupEntries.filter((e) => e.status === 'CONFIRMED').length;
  }

  getCallupByStatus(status: string): CallupEntry[] {
    return this.callupEntries.filter((e) => e.status === status);
  }
}
