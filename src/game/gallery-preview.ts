export const GALLERY_PREVIEW_LOGICAL_WIDTH = 128;
export const GALLERY_PREVIEW_LOGICAL_HEIGHT = 96;
export const GALLERY_PREVIEW_SCALE = 3;
export const GALLERY_PREVIEW_WIDTH =
  GALLERY_PREVIEW_LOGICAL_WIDTH * GALLERY_PREVIEW_SCALE;
export const GALLERY_PREVIEW_HEIGHT =
  GALLERY_PREVIEW_LOGICAL_HEIGHT * GALLERY_PREVIEW_SCALE;
export const GALLERY_DETAIL_PREVIEW_SCALE = GALLERY_PREVIEW_SCALE * 2;
export const GALLERY_DETAIL_PREVIEW_WIDTH =
  GALLERY_PREVIEW_LOGICAL_WIDTH * GALLERY_DETAIL_PREVIEW_SCALE;
export const GALLERY_DETAIL_PREVIEW_HEIGHT =
  GALLERY_PREVIEW_LOGICAL_HEIGHT * GALLERY_DETAIL_PREVIEW_SCALE;
export const GALLERY_PREVIEW_PADDING = 8;
export const GALLERY_PREVIEW_ART_BLEED = 8;

export type GalleryPreviewBounds = {
  x: number;
  y: number;
  w: number;
  h: number;
};

export type GalleryPreviewTransform = {
  scale: number;
  offsetX: number;
  offsetY: number;
};

/** Fit artwork bounds inside the logical preview frame with a clear margin. */
export function fitGalleryPreview(
  bounds: GalleryPreviewBounds,
  visualBleed = 0,
): GalleryPreviewTransform {
  const framedBounds = {
    x: bounds.x - visualBleed,
    y: bounds.y - visualBleed,
    w: bounds.w + visualBleed * 2,
    h: bounds.h + visualBleed * 2,
  };
  const availableWidth =
    GALLERY_PREVIEW_LOGICAL_WIDTH - GALLERY_PREVIEW_PADDING * 2;
  const availableHeight =
    GALLERY_PREVIEW_LOGICAL_HEIGHT - GALLERY_PREVIEW_PADDING * 2;
  const scale = Math.min(
    availableWidth / framedBounds.w,
    availableHeight / framedBounds.h,
  );
  return {
    scale,
    offsetX:
      (GALLERY_PREVIEW_LOGICAL_WIDTH - framedBounds.w * scale) / 2 -
      framedBounds.x * scale,
    offsetY:
      (GALLERY_PREVIEW_LOGICAL_HEIGHT - framedBounds.h * scale) / 2 -
      framedBounds.y * scale,
  };
}
