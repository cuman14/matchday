import { Injectable, inject } from '@angular/core';
import { Match, MatchRepository } from '@matchday/match/domain';
import { Observable } from 'rxjs';

@Injectable()
export class GetMatchCallupUseCase {
  private readonly matchRepository = inject(MatchRepository);

  execute(matchId: string): Observable<Match> {
    return this.matchRepository.getById(matchId);
  }
}
