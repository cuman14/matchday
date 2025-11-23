import { Injectable } from '@angular/core';
import { Match, MatchRepository, MatchStatus } from '@matchday/match/domain';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class MockMatchRepository implements MatchRepository {
  private matches = new BehaviorSubject<Match[]>([
    new Match(
      '1',
      '1',
      'Athletic Bilbao',
      new Date(2025, 11, 25, 18, 0),
      'Camp Nou',
      MatchStatus.SCHEDULED,
      [],
      [],
      []
    ),
    new Match(
      '2',
      '1',
      'Sevilla FC',
      new Date(2025, 11, 28, 20, 0),
      'Camp Nou',
      MatchStatus.SCHEDULED,
      [],
      [],
      []
    ),
  ]);

  findAll(): Observable<Match[]> {
    return this.matches.asObservable().pipe(delay(300));
  }

  findById(id: string): Observable<Match | null> {
    const match = this.matches.value.find((m) => m.id === id) || null;
    return of(match).pipe(delay(200));
  }

  findByTeamId(teamId: string): Observable<Match[]> {
    const matches = this.matches.value.filter((m) => m.teamId === teamId);
    return of(matches).pipe(delay(200));
  }

  findUpcoming(teamId: string): Observable<Match[]> {
    const now = new Date();
    const matches = this.matches.value.filter(
      (m) => m.teamId === teamId && m.date > now && m.status === MatchStatus.SCHEDULED
    );
    return of(matches).pipe(delay(200));
  }

  create(match: Match): Observable<Match> {
    const currentMatches = this.matches.value;
    this.matches.next([...currentMatches, match]);
    return of(match).pipe(delay(300));
  }

  update(match: Match): Observable<Match> {
    const currentMatches = this.matches.value;
    const index = currentMatches.findIndex((m) => m.id === match.id);
    
    if (index === -1) {
      return throwError(() => new Error(`Match with id ${match.id} not found`));
    }

    currentMatches[index] = match;
    this.matches.next([...currentMatches]);
    return of(match).pipe(delay(300));
  }

  delete(id: string): Observable<void> {
    const currentMatches = this.matches.value.filter((m) => m.id !== id);
    this.matches.next(currentMatches);
    return of(void 0).pipe(delay(200));
  }
}
