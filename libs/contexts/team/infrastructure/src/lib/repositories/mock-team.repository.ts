import { Injectable } from '@angular/core';
import { Team, TeamRepository } from '@matchday/team/domain';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class MockTeamRepository implements TeamRepository {
  private teams = new BehaviorSubject<Team[]>([
    new Team(
      '1',
      'FC Barcelona',
      'Professional football team',
      '1',
      ['1', '2', '3'],
      new Date(),
      new Date(),
      'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg'
    ),
    new Team(
      '2',
      'Real Madrid',
      'Los Blancos',
      '1',
      ['4', '5'],
      new Date(),
      new Date(),
      'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg'
    ),
  ]);

  findAll(): Observable<Team[]> {
    return this.teams.asObservable().pipe(delay(300));
  }

  findById(id: string): Observable<Team | null> {
    const team = this.teams.value.find((t) => t.id === id) || null;
    return of(team).pipe(delay(200));
  }

  findByManagerId(managerId: string): Observable<Team[]> {
    const teams = this.teams.value.filter((t) => t.managerId === managerId);
    return of(teams).pipe(delay(200));
  }

  create(team: Team): Observable<Team> {
    const currentTeams = this.teams.value;
    this.teams.next([...currentTeams, team]);
    return of(team).pipe(delay(300));
  }

  update(team: Team): Observable<Team> {
    const currentTeams = this.teams.value;
    const index = currentTeams.findIndex((t) => t.id === team.id);
    
    if (index === -1) {
      return throwError(() => new Error(`Team with id ${team.id} not found`));
    }

    currentTeams[index] = team;
    this.teams.next([...currentTeams]);
    return of(team).pipe(delay(300));
  }

  delete(id: string): Observable<void> {
    const currentTeams = this.teams.value.filter((t) => t.id !== id);
    this.teams.next(currentTeams);
    return of(void 0).pipe(delay(200));
  }
}
