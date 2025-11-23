// Player Domain - Entity
import { UserRole } from '@matchday/core';

export enum AvailabilityStatus {
  AVAILABLE = 'AVAILABLE',
  UNAVAILABLE = 'UNAVAILABLE',
  MAYBE = 'MAYBE',
}

export interface PlayerAvailability {
  matchId: string;
  status: AvailabilityStatus;
  updatedAt: Date;
}

export class Player {
  constructor(
    public readonly id: string,
    public name: string,
    public email: string,
    public roles: UserRole[],
    public phoneNumber?: string,
    public avatarUrl?: string,
    public availability: PlayerAvailability[] = [],
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date()
  ) {}

  updateProfile(name: string, phoneNumber?: string): void {
    this.name = name;
    this.phoneNumber = phoneNumber;
    this.updatedAt = new Date();
  }

  setAvailability(matchId: string, status: AvailabilityStatus): void {
    const existing = this.availability.find((a) => a.matchId === matchId);
    if (existing) {
      existing.status = status;
      existing.updatedAt = new Date();
    } else {
      this.availability.push({
        matchId,
        status,
        updatedAt: new Date(),
      });
    }
    this.updatedAt = new Date();
  }

  getAvailabilityForMatch(matchId: string): AvailabilityStatus | null {
    const avail = this.availability.find((a) => a.matchId === matchId);
    return avail ? avail.status : null;
  }

  hasRole(role: UserRole): boolean {
    return this.roles.includes(role);
  }

  addRole(role: UserRole): void {
    if (!this.hasRole(role)) {
      this.roles.push(role);
      this.updatedAt = new Date();
    }
  }

  removeRole(role: UserRole): void {
    const index = this.roles.indexOf(role);
    if (index > -1) {
      this.roles.splice(index, 1);
      this.updatedAt = new Date();
    }
  }
}
