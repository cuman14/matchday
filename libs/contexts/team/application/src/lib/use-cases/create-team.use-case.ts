import { Injectable } from '@angular/core';
import { Team, TeamRepository } from '@matchday/team/domain';
import { Observable } from 'rxjs';

@Injectable()
export class CreateTeamUseCase {
  constructor(private teamRepository: TeamRepository) {}

  execute(
    name: string,
    description: string,
    managerId: string,
    logoUrl?: string
  ): Observable<Team> {
    const team = new Team(
      this.generateId(),
      name,
      description,
      managerId,
      [],
      new Date(),
      new Date(),
      logoUrl
    );

    return this.teamRepository.create(team);
  }

  private generateId(): string {
    return `team_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }
}
