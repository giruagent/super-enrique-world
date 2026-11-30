export type GameViewport = {
  scale: number;
  width: number;
  height: number;
  cameraY: number;
};

const LOGICAL_WIDTH = 480;
const LOGICAL_HEIGHT = 270;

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

  const scale = Math.max(cssWidth / LOGICAL_WIDTH, cssHeight / LOGICAL_HEIGHT);
  const width = cssWidth / scale;
  const height = cssHeight / scale;
  const cameraY = Math.max(0, LOGICAL_HEIGHT - height);
  return { scale, width, height, cameraY };
}
