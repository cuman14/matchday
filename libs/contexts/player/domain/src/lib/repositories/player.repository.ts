import { Observable } from 'rxjs';
import { Player } from '../entities/player.entity';

export interface PlayerRepository {
  findAll(): Observable<Player[]>;
  findById(id: string): Observable<Player | null>;
  findByEmail(email: string): Observable<Player | null>;
  create(player: Player): Observable<Player>;
  update(player: Player): Observable<Player>;
  delete(id: string): Observable<void>;
}
