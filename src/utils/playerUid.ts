export const wrongUidMessage = 'Enter a valid Free Fire India Player UID (8–12 digits).';

export function isPlayerUid(value: string): boolean {
  return /^\d{8,12}$/.test(value.trim());
}
