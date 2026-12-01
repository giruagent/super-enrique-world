export const PLAYER_DEFEAT_SECONDS = 0.8;
export const BOSS_DEFEAT_SECONDS = 1.1;

export function defeatPose(
  age: number,
  duration: number,
  reducedMotion: boolean,
) {
  const progress = Math.max(0, Math.min(1, age / duration));
  return {
    progress,
    opacity: 1 - progress,
    rise: reducedMotion ? 0 : -Math.sin(progress * Math.PI) * 18,
    rotation: reducedMotion ? 0 : progress * 0.25,
  };
}
