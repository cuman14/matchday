import { Injectable } from '@angular/core';
import { AvailabilityStatus, Player, PlayerRepository } from '@matchday/player/domain';
import { Observable, switchMap } from 'rxjs';

@Injectable()
export class ConfirmAvailabilityUseCase {
  constructor(private playerRepository: PlayerRepository) {}

  execute(
    playerId: string,
    matchId: string,
    status: AvailabilityStatus
  ): Observable<Player> {
    return this.playerRepository.findById(playerId).pipe(
      switchMap((player) => {
        if (!player) {
          throw new Error(`Player with id ${playerId} not found`);
        }

        player.setAvailability(matchId, status);
        return this.playerRepository.update(player);
      })
    );
  }
}
