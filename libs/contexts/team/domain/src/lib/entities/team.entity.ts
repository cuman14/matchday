// Team Domain - Entity
export class Team {
  constructor(
    public readonly id: string,
    public name: string,
    public description: string,
    public managerId: string,
    public playerIds: string[] = [],
    public createdAt: Date = new Date(),
    public updatedAt: Date = new Date(),
    public logoUrl?: string
  ) {}

  addPlayer(playerId: string): void {
    if (!this.playerIds.includes(playerId)) {
      this.playerIds.push(playerId);
      this.updatedAt = new Date();
    }
  }

  removePlayer(playerId: string): void {
    const index = this.playerIds.indexOf(playerId);
    if (index > -1) {
      this.playerIds.splice(index, 1);
      this.updatedAt = new Date();
    }
  }

  hasPlayer(playerId: string): boolean {
    return this.playerIds.includes(playerId);
  }

  getPlayerCount(): number {
    return this.playerIds.length;
  }

  updateInfo(name: string, description: string): void {
    this.name = name;
    this.description = description;
    this.updatedAt = new Date();
  }
}
