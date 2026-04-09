import type { BoundingBox } from "../types/analysis";

export async function getImageDimensions(src: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve({ width: image.width, height: image.height });
    image.onerror = () => reject(new Error("Failed to load image preview."));
    image.src = src;
  });
}

export function buildDataUrlFromBase64(base64?: string): string | undefined {
  if (!base64) {
    return undefined;
  }
  return `data:image/png;base64,${base64}`;
}

export function clampBoundingBox(
  bbox: BoundingBox,
  imageWidth: number,
  imageHeight: number,
): BoundingBox {
  const [x, y, width, height] = bbox;
  const safeX = Math.max(0, Math.min(x, Math.max(0, imageWidth - 1)));
  const safeY = Math.max(0, Math.min(y, Math.max(0, imageHeight - 1)));
  const safeWidth = Math.max(1, Math.min(width, Math.max(1, imageWidth - safeX)));
  const safeHeight = Math.max(1, Math.min(height, Math.max(1, imageHeight - safeY)));
  return [safeX, safeY, safeWidth, safeHeight];
}
