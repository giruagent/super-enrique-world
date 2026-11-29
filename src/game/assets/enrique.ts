export const ATLAS_FILE = "atlas_game.webp";
export const SPRITE_MAP_FILE = "sprite_map.json";

interface FrameRect {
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
    idle?: { frames?: string[] };
  };
  frames?: Record<string, { rects?: Record<string, FrameRect> }>;
}

interface AtlasSize {
  width: number;
  height: number;
}

export function getIdleFrame(mapText: string | undefined, size: AtlasSize) {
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

  const frameId = map.animations?.idle?.frames?.[0];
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
