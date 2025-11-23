import { Injectable } from '@angular/core';
import { Team, TeamRepository } from '@matchday/team/domain';
import { Observable, switchMap } from 'rxjs';

@Injectable()
export class AddPlayerUseCase {
  constructor(private teamRepository: TeamRepository) {}

  execute(teamId: string, playerId: string): Observable<Team> {
    return this.teamRepository.findById(teamId).pipe(
      switchMap((team) => {
        if (!team) {
          throw new Error(`Team with id ${teamId} not found`);
        }

        team.addPlayer(playerId);
        return this.teamRepository.update(team);
      })
    );
  }
}
