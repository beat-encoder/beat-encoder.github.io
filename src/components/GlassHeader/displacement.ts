const smoothstep = (t: number) => t * t * (3 - 2 * t);

export type DisplacementMap = {
  url: string;
  width: number;
  height: number;
  scale: number;
};

/**
 * Draws a map for <feDisplacementMap>. Red = horizontal shift, green =
 * vertical shift, 128 = none. Only the band near the pill's edge bends,
 * and it pulls pixels from further inside, like the rim of a lens.
 */
export function createDisplacementMap(
  width: number,
  height: number,
  bezel: number,
  shift: number,
): DisplacementMap | null {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const image = ctx.createImageData(width, height);
  const radius = Math.min(width, height) / 2;

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      // Position relative to the center, sampled at the middle of the pixel.
      const px = x + 0.5 - width / 2;
      const py = y + 0.5 - height / 2;
      // Offsets from the box that the rounded corners are drawn around.
      const qx = Math.abs(px) - (width / 2 - radius);
      const qy = Math.abs(py) - (height / 2 - radius);

      let depth: number; // distance inward from the edge
      let nx = 0; // outward normal
      let ny = 0;
      if (qx > 0 && qy > 0) {
        const length = Math.hypot(qx, qy);
        depth = radius - length;
        nx = (qx / length) * Math.sign(px);
        ny = (qy / length) * Math.sign(py);
      } else if (qx > qy) {
        depth = radius - qx;
        nx = Math.sign(px);
      } else {
        depth = radius - qy;
        ny = Math.sign(py);
      }

      const t = 1 - smoothstep(Math.min(1, Math.max(0, depth / bezel)));
      const strength = t * t; // fraction of the maximum shift

      const i = (y * width + x) * 4;
      image.data[i] = 255 * (0.5 - (nx * strength) / 2);
      image.data[i + 1] = 255 * (0.5 - (ny * strength) / 2);
      image.data[i + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  return { url: canvas.toDataURL(), width, height, scale: 2 * shift };
}
