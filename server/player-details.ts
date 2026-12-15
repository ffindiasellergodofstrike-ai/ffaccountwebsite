import type { FullPlayerProfile, VerifiedPlayer } from '../src/paymentTypes.ts';

export function buildPlayerDetails(player: VerifiedPlayer, raw: unknown): FullPlayerProfile {
  const obj = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>;
  const basic = (obj.basicInfo && typeof obj.basicInfo === 'object' ? obj.basicInfo : {}) as Record<string, unknown>;
  const social = (obj.socialInfo && typeof obj.socialInfo === 'object' ? obj.socialInfo : {}) as Record<string, unknown>;

  return {
    player,
    accountInfo: {
      uid: player.uid,
      nickname: player.nickname,
      level: player.level,
      region: player.region,
      ...(player.likes !== undefined ? { likes: player.likes } : {}),
      ...(player.clanName ? { clanName: player.clanName } : {}),
      ...(typeof basic.rankingPoints === 'number' ? { rankScore: basic.rankingPoints } : {}),
      ...(typeof basic.csRankingPoints === 'number' ? { csRankPoints: basic.csRankingPoints } : {}),
      ...(typeof social.signature === 'string' ? { signature: social.signature } : {}),
    },
    equippedItems: player.clothes ?? [],
  };
}
