import { Observable } from 'rxjs';
import { Match } from '../entities/match.entity';

export interface MatchRepository {
  findAll(): Observable<Match[]>;
  findById(id: string): Observable<Match | null>;
  findByTeamId(teamId: string): Observable<Match[]>;
  findUpcoming(teamId: string): Observable<Match[]>;
  create(match: Match): Observable<Match>;
  update(match: Match): Observable<Match>;
  delete(id: string): Observable<void>;
}
