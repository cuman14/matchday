export enum UserRole {
  MANAGER = 'MANAGER',
  COACH = 'COACH',
  PLAYER = 'PLAYER',
}

export interface User {
  id: string;
  email: string;
  name: string;
  roles: UserRole[];
  avatarUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

export class UserModel implements User {
  constructor(
    public id: string,
    public email: string,
    public name: string,
    public roles: UserRole[],
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date(),
    public avatarUrl?: string
  ) {}

  hasRole(role: UserRole): boolean {
    return this.roles.includes(role);
  }

  isManager(): boolean {
    return this.hasRole(UserRole.MANAGER);
  }

  isCoach(): boolean {
    return this.hasRole(UserRole.COACH);
  }

  isPlayer(): boolean {
    return this.hasRole(UserRole.PLAYER);
  }

  canManageTeam(): boolean {
    return this.isManager();
  }

  canManageLineup(): boolean {
    return this.isManager() || this.isCoach();
  }

  canViewMatches(): boolean {
    return true; // All users can view matches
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
