export const ATLAS_FILE = "atlas_game.webp";
export const SPRITE_MAP_FILE = "sprite_map.json";

export interface FrameRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface EnriqueSpriteMap {
  format?: string;
  atlas?: {
    game?: { file: string; width: number; height: number };
  };
  animations?: {
    [name: string]: { frames?: string[]; fps?: number } | undefined;
  };
  frames?: Record<string, { rects?: Record<string, FrameRect> }>;
}

interface AtlasSize {
  width: number;
  height: number;
}

export function getFrame(
  mapText: string | undefined,
  size: AtlasSize,
  frameId: string | undefined,
) {
  if (!mapText) return undefined;

  let map: EnriqueSpriteMap | null;
  try {
    map = JSON.parse(mapText);
  } catch {
    return undefined;
  }

  const atlas = map?.atlas?.game;
  if (
    map?.format !== "enrique-platformer-characters/v1" ||
    atlas?.file !== ATLAS_FILE ||
    atlas.width !== size.width ||
    atlas.height !== size.height
  ) {
    return undefined;
  }

  const rect = frameId && map.frames?.[frameId]?.rects?.[ATLAS_FILE];
  if (!rect) return undefined;

  const { x, y, w, h } = rect;
  if (
    ![x, y, w, h].every(Number.isInteger) ||
    x < 0 ||
    y < 0 ||
    w <= 0 ||
    h <= 0 ||
    x + w > size.width ||
    y + h > size.height
  ) {
    return undefined;
  }

  return rect;
}

export function getAnimation(
  mapText: string | undefined,
  size: AtlasSize,
  name: string,
) {
  if (!mapText) return undefined;
  try {
    const map = JSON.parse(mapText) as EnriqueSpriteMap;
    const animation = map.animations?.[name];
    const frames = animation?.frames?.map((frame) =>
      getFrame(mapText, size, frame),
    );
    if (!animation || !frames?.length || frames.some((frame) => !frame))
      return undefined;
    return {
      frames: frames.filter((frame): frame is FrameRect => Boolean(frame)),
      fps:
        animation.fps && animation.fps > 0 && Number.isFinite(animation.fps)
          ? animation.fps
          : 8,
    };
  } catch {
    return undefined;
  }
}

export const getIdleFrame = (mapText: string | undefined, size: AtlasSize) => {
  let frameId: string | undefined;
  try {
    frameId = (JSON.parse(mapText ?? "") as EnriqueSpriteMap).animations?.idle
      ?.frames?.[0];
  } catch {
    return undefined;
  }
  return getFrame(mapText, size, frameId);
};

export function getSpriteDestination(
  footX: number,
  footY: number,
  facingLeft = false,
): [number, number, number, number] {
  const width = 26;
  const height = 32;
  const anchorX = facingLeft ? 256 - 128 : 128;
  return [
    footX - width * (anchorX / 256),
    footY - height * (232 / 256),
    width,
    height,
  ];
}

export function snapSpriteDestinationToPixels(
  [x, y, width, height]: [number, number, number, number],
  cameraX: number,
  cameraY: number,
  scaleX: number,
  scaleY: number,
): [number, number, number, number] {
  const left = Math.round((x - cameraX) * scaleX) / scaleX + cameraX;
  const right = Math.round((x + width - cameraX) * scaleX) / scaleX + cameraX;
  const top = Math.round((y - cameraY) * scaleY) / scaleY + cameraY;
  const bottom = Math.round((y + height - cameraY) * scaleY) / scaleY + cameraY;
  return [left, top, right - left, bottom - top];
}
