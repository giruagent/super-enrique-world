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
export const PULSE_FLIGHT_SECONDS = 0.22;

export function pulsePose(age: number, reducedMotion: boolean) {
  const elapsed = Math.max(0, age);
  const flightProgress = Math.max(
    0,
    Math.min(1, elapsed / PULSE_FLIGHT_SECONDS),
  );
  const impact = Math.max(
    0,
    Math.min(
      1,
      (elapsed - PULSE_FLIGHT_SECONDS) /
        (EFFECT_SECONDS - PULSE_FLIGHT_SECONDS),
    ),
  );
  return {
    travel: reducedMotion ? 1 : 1 - Math.pow(1 - flightProgress, 3),
    impact: reducedMotion ? 0 : impact,
    opacity: 1 - Math.max(0, Math.min(1, elapsed / EFFECT_SECONDS)),
  };
}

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
    drawPulse(ctx, effect, age, reducedMotion);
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

function drawPulse(
  ctx: CanvasRenderingContext2D,
  effect: Effect,
  age: number,
  reducedMotion: boolean,
) {
  const toX = effect.toX!;
  const toY = effect.toY!;
  const pose = pulsePose(age, reducedMotion);
  const dx = toX - effect.x;
  const dy = toY - effect.y;
  const distance = Math.hypot(dx, dy) || 1;
  const normalX = -dy / distance;
  const normalY = dx / distance;
  const headX = effect.x + dx * pose.travel;
  const headY = effect.y + dy * pose.travel;

  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "#57eaff";
  ctx.shadowBlur = reducedMotion ? 4 : 13;
  const trail = ctx.createLinearGradient(effect.x, effect.y, headX, headY);
  trail.addColorStop(0, "#49cbe855");
  trail.addColorStop(0.62, "#6af6f4");
  trail.addColorStop(1, "#fff6c4");
  ctx.strokeStyle = trail;
  ctx.lineWidth = reducedMotion ? 2.5 : 4.5;
  ctx.beginPath();
  if (reducedMotion) {
    ctx.moveTo(effect.x, effect.y);
    ctx.lineTo(headX, headY);
  } else {
    const segments = Math.max(2, Math.ceil(pose.travel * 7));
    for (let index = 0; index <= segments; index++) {
      const progress = (index / segments) * pose.travel;
      const flicker =
        index === 0 || index === segments
          ? 0
          : Math.sin(age * 74 + index * 2.31 + effect.x * 0.037) * 4.2;
      const x = effect.x + dx * progress + normalX * flicker;
      const y = effect.y + dy * progress + normalY * flicker;
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
  }
  ctx.stroke();

  if (!reducedMotion && pose.travel > 0.12) {
    ctx.shadowBlur = 5;
    ctx.strokeStyle = "#c7fff6cc";
    ctx.lineWidth = 1.25;
    for (let branch = 0; branch < 2; branch++) {
      const progress = (branch + 1) / 3.5;
      if (progress >= pose.travel) continue;
      const branchX = effect.x + dx * progress;
      const branchY = effect.y + dy * progress;
      const direction = branch === 0 ? -1 : 1;
      const length = Math.min(11, distance * 0.1) * (1 - age * 0.45);
      ctx.beginPath();
      ctx.moveTo(branchX, branchY);
      ctx.lineTo(
        branchX + normalX * length * direction + (dx / distance) * 3,
        branchY + normalY * length * direction + (dy / distance) * 3,
      );
      ctx.lineTo(
        branchX + normalX * length * direction * 1.5 + (dx / distance) * 7,
        branchY + normalY * length * direction * 1.5 + (dy / distance) * 7,
      );
      ctx.stroke();
    }
  }

  if (pose.travel < 1) {
    const angle = Math.atan2(dy, dx);
    const orb = ctx.createRadialGradient(0, 0, 1, 0, 0, 10);
    orb.addColorStop(0, "#fffbe4");
    orb.addColorStop(0.3, "#9bfff1");
    orb.addColorStop(1, "#3ed7f000");
    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(angle);
    ctx.fillStyle = orb;
    ctx.beginPath();
    ctx.ellipse(0, 0, reducedMotion ? 5 : 10, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fffbe9";
    ctx.beginPath();
    ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  if (!reducedMotion && pose.travel >= 1) {
    const radius = 4 + pose.impact * 20;
    const impactAlpha = 1 - pose.impact;
    ctx.globalAlpha *= impactAlpha;
    ctx.shadowBlur = 10;
    ctx.strokeStyle = "#bafff1";
    ctx.lineWidth = 2;
    for (const scale of [1, 0.58]) {
      ctx.beginPath();
      ctx.arc(toX, toY, radius * scale, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.shadowBlur = 0;
    ctx.fillStyle = "#fff1b3";
    for (let spark = 0; spark < 8; spark++) {
      const angle = (spark / 8) * Math.PI * 2 + age * 3;
      const reach = radius * (0.72 + (spark % 2) * 0.28);
      const x = toX + Math.cos(angle) * reach;
      const y = toY + Math.sin(angle) * reach;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.fillRect(-2, -0.8, 4, 1.6);
      ctx.restore();
    }
  } else if (reducedMotion) {
    ctx.strokeStyle = "#9bfff1";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(toX, toY, 5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "#fff3c0";
    ctx.beginPath();
    ctx.arc(toX, toY, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }
}
