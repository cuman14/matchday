import { Injectable } from '@angular/core';
import { Match, MatchRepository, MatchStatus } from '@matchday/match/domain';
import { Observable } from 'rxjs';

@Injectable()
export class CreateMatchUseCase {
  constructor(private matchRepository: MatchRepository) {}

  execute(
    teamId: string,
    opponent: string,
    date: Date,
    venue: string
  ): Observable<Match> {
    const match = new Match(
      this.generateId(),
      teamId,
      opponent,
      date,
      venue,
      MatchStatus.SCHEDULED
    );

    return this.matchRepository.create(match);
  }

  private generateId(): string {
    return `match_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
