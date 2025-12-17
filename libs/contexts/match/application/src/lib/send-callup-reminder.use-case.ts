import { Injectable, inject } from '@angular/core';
import { MatchRepository } from '@matchday/match/domain';
import { Observable } from 'rxjs';

@Injectable()
export class SendCallupReminderUseCase {
  private readonly matchRepository = inject(MatchRepository);

  execute(matchId: string, playerIds: string[]): Observable<void> {
    // TODO: Implement notification service integration
    // For now, this is a placeholder that would integrate with a notification service
    console.log(`Sending reminder for match ${matchId} to players:`, playerIds);

    // In a real implementation, this would call a notification service
    // return this.notificationService.sendCallupReminder(matchId, playerIds);

    return new Observable((observer) => {
      observer.next();
      observer.complete();
    });
  }
}
