import { Injectable } from '@angular/core';
import { UserRole } from '@matchday/core';
import { Player, PlayerRepository } from '@matchday/player/domain';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class MockPlayerRepository implements PlayerRepository {
  private players = new BehaviorSubject<Player[]>([
    new Player(
      '1',
      'Lionel Messi',
      'messi@matchday.com',
      [UserRole.PLAYER, UserRole.MANAGER],
      '+34 600 000 001',
      'https://i.pravatar.cc/150?img=10'
    ),
    new Player(
      '2',
      'Sergio Ramos',
      'ramos@matchday.com',
      [UserRole.PLAYER, UserRole.COACH],
      '+34 600 000 002',
      'https://i.pravatar.cc/150?img=11'
    ),
    new Player(
      '3',
      'Andrés Iniesta',
      'iniesta@matchday.com',
      [UserRole.PLAYER],
      '+34 600 000 003',
      'https://i.pravatar.cc/150?img=12'
    ),
  ]);

  findAll(): Observable<Player[]> {
    return this.players.asObservable().pipe(delay(300));
  }

  findById(id: string): Observable<Player | null> {
    const player = this.players.value.find((p) => p.id === id) || null;
    return of(player).pipe(delay(200));
  }

  findByEmail(email: string): Observable<Player | null> {
    const player = this.players.value.find((p) => p.email === email) || null;
    return of(player).pipe(delay(200));
  }

  create(player: Player): Observable<Player> {
    const currentPlayers = this.players.value;
    this.players.next([...currentPlayers, player]);
    return of(player).pipe(delay(300));
  }

  update(player: Player): Observable<Player> {
    const currentPlayers = this.players.value;
    const index = currentPlayers.findIndex((p) => p.id === player.id);
    
    if (index === -1) {
      return throwError(() => new Error(`Player with id ${player.id} not found`));
    }

    currentPlayers[index] = player;
    this.players.next([...currentPlayers]);
    return of(player).pipe(delay(300));
  }

  delete(id: string): Observable<void> {
    const currentPlayers = this.players.value.filter((p) => p.id !== id);
    this.players.next(currentPlayers);
    return of(void 0).pipe(delay(200));
  }
}
