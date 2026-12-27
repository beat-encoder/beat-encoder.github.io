/**
 * The two made-up tracks of the transition demo, as the app would draw them:
 * lows red, mids green, highs blue, and each as high as it is heard.
 */

export type Side = "out" | "in";
export interface Treatment {
  fade: boolean;
  bassSwap: boolean;
}

export const OVERLAP = 16;

const noise = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** Whether a track has a low end in a bar, counted from the overlap's start. */
export const hasLows = (side: Side, bar: number) =>
  side === "out" ? bar < 13 : bar >= 2;

/** Lows, mids and highs of a track at one of its own beats, 0 to 1. */
const levels = (side: Side, beat: number): [number, number, number] => {
  const bar = Math.floor(beat / 4);
  const at = beat - Math.floor(beat);
  if (side === "in" && beat < 0) return [0, 0, 0];
  if (side === "out" && bar >= OVERLAP + 3) return [0, 0, 0];
  const seed = side === "out" ? 0 : 1000;
  const grain = 0.75 + 0.25 * noise(Math.floor(beat * 12) + seed);
  const kick = Math.exp(-2.6 * at);
  const bass = at > 0.35 ? (0.5 + 0.3 * noise(Math.floor(beat) + seed)) * grain : 0;
  const low = hasLows(side, bar) ? Math.max(kick, bass) : 0;
  const lift = side === "out" ? 0.3 + 0.4 * noise(Math.floor(bar / 2) + seed) : 0.3 + 0.015 * Math.min(20, bar);
  const mid = lift * (0.55 + 0.45 * Math.sin((beat / 8) * Math.PI + seed) ** 2) * grain;
  const hat = at > 0.45 ? Math.exp(-7 * (at - 0.45)) : 0;
  const high = 0.85 * hat * grain + 0.1;
  return [low, mid, high];
};

const volume = (side: Side, share: number, fade: boolean) => {
  if (!fade) return (side === "in" ? share >= 0 : share < 1) ? 1 : 0;
  return Math.min(1, Math.max(0, 2 * (side === "in" ? share : 1 - share)));
};

const TALL = [1, 0.8, 0.62];

const paint = (parts: number[]) => {
  const most = Math.max(...parts);
  if (most <= 0.02) return null;
  const [r, g, b] = parts.map((p) => Math.round(255 * (p / most) ** 1.5));
  return {
    colour: `rgb(${r} ${g} ${b})`,
    height: Math.min(1, Math.max(...parts.map((p, i) => p * TALL[i]))),
  };
};

/** Draws one lane; `shift` is how many beats the track is late. */
export function drawLane(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  side: Side,
  around: number,
  shift: number,
  { fade, bassSwap }: Treatment,
) {
  const shown = OVERLAP + 2 * around;
  const xAt = (bar: number) => ((bar + around) / shown) * width;
  ctx.clearRect(0, 0, width, height);
  for (let bar = -around; bar <= OVERLAP + around; bar++) {
    ctx.fillStyle = `rgb(244 241 234 / ${bar % 4 === 0 ? 0.16 : 0.06})`;
    ctx.fillRect(Math.round(xAt(bar)), 0, 1, height);
  }
  const step = 2;
  for (let x = 0; x < width; x += step) {
    const bar = (x / width) * shown - around;
    const share = bar / OVERLAP;
    const all = levels(side, bar * 4 - shift);
    const whole = paint(all);
    if (!whole) continue;
    const column = (h: number, colour: string) => {
      const tall = Math.max(1, h * (height - 6));
      ctx.fillStyle = colour;
      ctx.fillRect(x, (height - tall) / 2, step - 0.5, tall);
    };
    column(whole.height, "rgb(44 48 58)");
    const heard = volume(side, share, fade);
    const cut = bassSwap && (side === "in") === share < 0.5;
    const left = cut ? paint([0, all[1], all[2]]) : whole;
    if (heard > 0 && left) column(left.height * heard, left.colour);
  }
  ctx.fillStyle = "#0091ff";
  for (const bar of [0, OVERLAP]) ctx.fillRect(xAt(bar) - 1, 0, 2, height);
}

/** The overlap bars in which both low ends play, counted from 0. */
export const CLASHES = Array.from({ length: OVERLAP }, (_, bar) => bar).filter(
  (bar) => hasLows("out", bar) && hasLows("in", bar),
);
