// Callup Domain - Value Objects and Enums

export enum CallupStatus {
  PENDING = 'PENDING',
  CONFIRMED = 'CONFIRMED',
  REJECTED = 'REJECTED',
}

export interface CallupEntry {
  readonly playerId: string;
  readonly playerName: string;
  readonly playerAvatar: string;
  status: CallupStatus;
  isSelected: boolean;
}

export function createCallupEntry(
  playerId: string,
  playerName: string,
  playerAvatar: string,
  status: CallupStatus = CallupStatus.PENDING,
  isSelected = false
): CallupEntry {
  return {
    playerId,
    playerName,
    playerAvatar,
    status,
    isSelected,
  };
}

export function selectCallupEntry(entry: CallupEntry): CallupEntry {
  return { ...entry, isSelected: true };
}

export function deselectCallupEntry(entry: CallupEntry): CallupEntry {
  return { ...entry, isSelected: false };
}

export function updateCallupStatus(
  entry: CallupEntry,
  status: CallupStatus
): CallupEntry {
  return { ...entry, status };
}
