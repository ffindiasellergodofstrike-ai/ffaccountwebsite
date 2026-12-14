export const wrongUidMessage = 'Wrong UID. Check your Free Fire Player UID and try again.';

export const isPlayerUid = (uid: string) => /^\d{5,15}$/.test(uid) && /[1-9]/.test(uid);
