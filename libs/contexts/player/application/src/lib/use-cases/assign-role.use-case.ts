import { Injectable } from '@angular/core';
import { UserRole } from '@matchday/core';
import { Player, PlayerRepository } from '@matchday/player/domain';
import { Observable, switchMap } from 'rxjs';

@Injectable()
export class AssignRoleUseCase {
  constructor(private playerRepository: PlayerRepository) {}

  execute(playerId: string, role: UserRole): Observable<Player> {
    return this.playerRepository.findById(playerId).pipe(
      switchMap((player) => {
        if (!player) {
          throw new Error(`Player with id ${playerId} not found`);
        }

        player.addRole(role);
        return this.playerRepository.update(player);
      })
    );
  }
}
