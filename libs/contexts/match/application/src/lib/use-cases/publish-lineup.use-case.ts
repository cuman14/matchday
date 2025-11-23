import { Injectable } from '@angular/core';
import { Match, MatchRepository } from '@matchday/match/domain';
import { Observable, switchMap } from 'rxjs';

@Injectable()
export class PublishLineupUseCase {
  constructor(private matchRepository: MatchRepository) {}

  execute(
    matchId: string,
    starterIds: string[],
    substituteIds: string[]
  ): Observable<Match> {
    return this.matchRepository.findById(matchId).pipe(
      switchMap((match) => {
        if (!match) {
          throw new Error(`Match with id ${matchId} not found`);
        }

        match.publishLineup(starterIds, substituteIds);
        return this.matchRepository.update(match);
      })
    );
  }
}
