// Player within Team context
export enum Position {
  GOALKEEPER = 'GOALKEEPER',
  DEFENDER = 'DEFENDER',
  MIDFIELDER = 'MIDFIELDER',
  FORWARD = 'FORWARD',
}

export class TeamPlayer {
  constructor(
    public readonly id: string,
    public name: string,
    public email: string,
    public position: Position,
    public jerseyNumber?: number,
    public joinedAt: Date = new Date()
  ) {}

  updatePosition(position: Position): void {
    this.position = position;
  }

  updateJerseyNumber(number: number): void {
    if (number < 1 || number > 99) {
      throw new Error('Jersey number must be between 1 and 99');
    }
    this.jerseyNumber = number;
  }
}
