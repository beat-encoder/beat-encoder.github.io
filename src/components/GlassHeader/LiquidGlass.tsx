import { useId, useRef } from "react";
import { useCanRefract } from "./hooks/useCanRefract";
import { useDisplacementMap } from "./hooks/useDisplacementMap";

type LiquidGlassProps = {
  /** CSS color of the glass fill. */
  tint: string;
  /** Blur used with refraction, in px. */
  blur: number;
  /** Width of the curved edge band, in px. */
  bezel: number;
  /** Maximum pixel displacement at the edge. */
  shift: number;
};

export function LiquidGlass({ tint, blur, bezel, shift }: LiquidGlassProps) {
  const ref = useRef<HTMLDivElement>(null);
  const map = useDisplacementMap(ref, useCanRefract(), bezel, shift);
  const uid = useId().replace(/\W/g, "");
  // A new id per size makes sure the browser repaints with the new map.
  const filterId = map ? `gh-glass-${uid}-${map.width}x${map.height}-${map.scale}` : "";
  const filter = map
    ? `url(#${filterId}) blur(${blur}px) contrast(1.15) brightness(1.05) saturate(1.1)`
    : "blur(12px) saturate(1.6)";

  return (
    <div ref={ref} className="gh-glass" aria-hidden="true">
      {map && (
        <svg width="0" height="0" style={{ position: "absolute" }}>
          <filter
            id={filterId}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
            x="0"
            y="0"
            width={map.width}
            height={map.height}
          >
            <feImage
              href={map.url}
              x="0"
              y="0"
              width={map.width}
              height={map.height}
              preserveAspectRatio="none"
              result="map"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="map"
              scale={map.scale}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </svg>
      )}
      <div
        className="gh-pane"
        style={{
          backdropFilter: filter,
          WebkitBackdropFilter: filter,
          background: tint,
        }}
      />
      <div className="gh-rim" />
    </div>
  );
}
