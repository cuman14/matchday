import { Injectable, inject } from '@angular/core';
import { Match, MatchRepository } from '@matchday/match/domain';
import { Observable } from 'rxjs';

@Injectable()
export class UpdateCallupSelectionUseCase {
  private readonly matchRepository = inject(MatchRepository);

  execute(match: Match, selectedPlayerIds: string[]): Observable<void> {
    // Update selection status for all players
    match.callupEntries.forEach((entry) => {
      if (selectedPlayerIds.includes(entry.playerId)) {
        match.selectPlayer(entry.playerId);
      } else {
        match.deselectPlayer(entry.playerId);
      }
    });

    return this.matchRepository.save(match);
  }
}
