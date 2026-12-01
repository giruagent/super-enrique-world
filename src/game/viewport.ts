export type GameViewport = {
  scale: number;
  width: number;
  height: number;
  cameraY: number;
};

const LOGICAL_WIDTH = 480;
const LOGICAL_HEIGHT = 270;
const MIN_FULLSCREEN_WIDTH = 176;

export function getViewport(
  cssWidth: number,
  cssHeight: number,
  fullscreen: boolean,
): GameViewport {
  if (
    !Number.isFinite(cssWidth) ||
    cssWidth <= 0 ||
    !Number.isFinite(cssHeight) ||
    cssHeight <= 0
  ) {
    throw new RangeError("Viewport dimensions must be finite and positive.");
  }

  if (!fullscreen) {
    return {
      scale: cssWidth / LOGICAL_WIDTH,
      width: LOGICAL_WIDTH,
      height: LOGICAL_HEIGHT,
      cameraY: 0,
    };
  }

  const scale = Math.max(
    cssWidth / LOGICAL_WIDTH,
    Math.min(cssHeight / LOGICAL_HEIGHT, cssWidth / MIN_FULLSCREEN_WIDTH),
  );
  const width = cssWidth / scale;
  const height = cssHeight / scale;
  const cameraY = LOGICAL_HEIGHT - height;
  return { scale, width, height, cameraY };
}

// Keep a jumping character below the HUD on short landscape viewports.
export function cameraHeight(
  viewport: GameViewport,
  playerY: number,
  topInset: number,
) {
  const safeTop = Math.min(viewport.height * 0.48, topInset / viewport.scale);
  return Math.min(viewport.cameraY, playerY - safeTop);
}
