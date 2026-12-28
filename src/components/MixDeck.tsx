import { useInView, useReducedMotion } from "framer-motion";
import { type ReactNode, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { CLASHES, drawLane, OVERLAP, type Side, type Treatment } from "./mixWave";

const BOTH: Treatment = { fade: true, bassSwap: true };
const TRACKS: Record<Side, { title: string; artist: string; key: string }> = {
  out: { title: "Night Signal", artist: "Mira Vale", key: "8A" },
  in: { title: "Low Tide", artist: "Oska Renn", key: "9A" },
};

interface MixDeckProps {
  /** How many beats the incoming track is late. */
  shift: number;
  treatment?: Treatment;
  /** Under the lanes. */
  children?: ReactNode;
}

/** Two tracks on one bar grid, drawn as in Mix Studio's transition view. */
export function MixDeck({ shift, treatment = BOTH, children }: MixDeckProps) {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const lanes = { out: useRef<HTMLCanvasElement>(null), in: useRef<HTMLCanvasElement>(null) };
  const now = useRef(shift);
  const [around, setAround] = useState(8);
  const seen = useInView(box);

  useEffect(() => {
    const paintSide = (side: Side) => {
      const canvas = lanes[side].current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;
      const { width, height } = canvas.getBoundingClientRect();
      const scale = Math.min(2, window.devicePixelRatio || 1);
      const [w, h] = [Math.round(width * scale), Math.round(height * scale)];
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      drawLane(ctx, width, height, side, around, side === "in" ? now.current : 0, treatment);
    };
    let frame = 0;
    const settle = () => {
      const left = shift - now.current;
      now.current = Math.abs(left) < 0.004 || reduce ? shift : now.current + left * 0.14;
      paintSide("in");
      if (now.current !== shift) frame = requestAnimationFrame(settle);
    };
    paintSide("out");
    settle();
    const resized = new ResizeObserver(() => {
      setAround((box.current?.clientWidth ?? 1000) < 640 ? 4 : 8);
      paintSide("out");
      paintSide("in");
    });
    if (box.current) resized.observe(box.current);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
    };
    // `lanes` holds refs, which never change.
  }, [shift, treatment, around, reduce]);

  const shown = OVERLAP + 2 * around;
  const left = (bar: number) => `${((bar + around) / shown) * 100}%`;
  const wide = `${100 / shown}%`;

  const label = (side: Side) => (
    <p className="flex min-w-0 items-baseline gap-x-3 px-4 py-2.5 text-[13px] sm:px-6">
      <span className="font-semibold text-accent">{t(`mix.demo.${side}`)}</span>
      <span className="truncate font-bold">{TRACKS[side].title}</span>
      <span className="hidden truncate text-faint sm:inline">{TRACKS[side].artist}</span>
      <span className="ml-auto shrink-0 font-mono text-xs text-muted">126.00 · {TRACKS[side].key}</span>
    </p>
  );

  return (
    <div ref={box} className="border-y border-line bg-onyx">
      {label("out")}
      <div className="relative" role="img" aria-label={t("mix.demo.picture")}>
        <canvas ref={lanes.out} className="block h-24 w-full sm:h-36" />
        <div className="relative h-6 border-y border-line bg-ink" aria-hidden>
          {CLASHES.map((bar) => (
            <span
              key={bar}
              className={`absolute inset-y-0 transition-colors ${treatment.bassSwap ? "bg-danger/25" : "bg-danger/80"}`}
              style={{ left: left(bar), width: `calc(${wide} - 1px)` }}
            />
          ))}
          {[0, 4, 8, 12].map((bar) => (
            <span
              key={bar}
              className="absolute top-1 pl-1.5 font-mono text-[11px] text-fog"
              style={{ left: left(bar) }}
            >
              {bar + 1}
            </span>
          ))}
        </div>
        <canvas ref={lanes.in} className="block h-24 w-full sm:h-36" />
        <span
          className="absolute inset-y-0 border-l border-dashed border-paper/70"
          style={{ left: left(OVERLAP / 2) }}
          aria-hidden
        />
        {!reduce && (
          <span
            className="mix-playhead absolute inset-y-0 left-0 w-full"
            style={{ animationPlayState: seen ? "running" : "paused" }}
            aria-hidden
          >
            <span className="block h-full w-0.5 bg-paper shadow-[0_0_12px_rgba(244,241,234,.8)]" />
          </span>
        )}
      </div>
      {label("in")}
      {children}
    </div>
  );
}
