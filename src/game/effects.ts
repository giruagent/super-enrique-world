export type EffectKind =
  "landing" | "stomp" | "stamp" | "power" | "relay" | "shield" | "pulse";
export type Effect = {
  kind: EffectKind;
  x: number;
  y: number;
  started: number;
  toX?: number;
  toY?: number;
};
export const EFFECT_SECONDS = 0.55;

export function effectPose(age: number, reducedMotion: boolean) {
  const progress = Math.max(0, Math.min(1, age / EFFECT_SECONDS));
  return {
    opacity: 1 - progress,
    spread: reducedMotion ? 6 : 4 + progress * 17,
    rise: reducedMotion ? 0 : progress * 10,
  };
}

export function drawEffect(
  ctx: CanvasRenderingContext2D,
  effect: Effect,
  age: number,
  reducedMotion: boolean,
) {
  const pose = effectPose(age, reducedMotion);
  const dust = effect.kind === "landing" || effect.kind === "stomp";
  ctx.save();
  ctx.globalAlpha = pose.opacity;
  if (
    effect.kind === "pulse" &&
    effect.toX !== undefined &&
    effect.toY !== undefined
  ) {
    ctx.strokeStyle = "#9bfff1";
    ctx.lineWidth = 5 - pose.opacity * 2;
    ctx.shadowColor = "#62e9ff";
    ctx.shadowBlur = 12;
    ctx.beginPath();
    ctx.moveTo(effect.x, effect.y);
    ctx.lineTo(effect.toX, effect.toY);
    ctx.stroke();
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff3c0";
    ctx.beginPath();
    ctx.arc(effect.toX, effect.toY, 3 + pose.opacity * 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }
  ctx.fillStyle =
    effect.kind === "stamp" ? "#ffdb90" : dust ? "#d6bfbd" : "#a0f2e0";
  const count = dust ? 4 : 6;
  for (let i = 0; i < count; i++) {
    const angle = dust
      ? Math.PI + (i * Math.PI) / (count - 1)
      : (i * Math.PI * 2) / count;
    const x = effect.x + Math.cos(angle) * pose.spread;
    const y =
      effect.y + Math.sin(angle) * pose.spread * (dust ? 0.25 : 1) - pose.rise;
    ctx.fillRect(x - 1, y - 1, 2, 2);
  }
  if (!dust) {
    ctx.strokeStyle = ctx.fillStyle;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(effect.x, effect.y, pose.spread * 0.7, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}
