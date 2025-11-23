import { Observable } from 'rxjs';
import { Team } from '../entities/team.entity';

// Repository interface (Port in Hexagonal Architecture)
export interface TeamRepository {
  findAll(): Observable<Team[]>;
  findById(id: string): Observable<Team | null>;
  findByManagerId(managerId: string): Observable<Team[]>;
  create(team: Team): Observable<Team>;
  update(team: Team): Observable<Team>;
  delete(id: string): Observable<void>;
}
