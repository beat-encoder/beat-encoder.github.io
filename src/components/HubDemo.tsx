import { Check } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

type Need = "analyze" | "normalize" | "fixTags" | "organize";
const NEEDS: Need[] = ["analyze", "normalize", "fixTags", "organize"];

interface DemoTrack {
  /** As it is found, and with its tags fixed. */
  name: string;
  fixed?: string;
  /** Index into the hub.demo.quality labels, once it is analyzed. */
  quality: number;
  lufs: number;
  needs: Need[];
}

/** Made up, so that no real track is called a fake. */
const TRACKS: DemoTrack[] = [
  { name: "Mira Vale — Night Signal", quality: 0, lufs: -9, needs: [] },
  { name: "track_07_FINAL(2)", fixed: "Oska Renn — Low Tide", quality: 0, lufs: -9, needs: ["fixTags", "organize"] },
  { name: "Juno Park — Glass Hours", quality: 1, lufs: -14.2, needs: ["normalize"] },
  { name: "Unknown Artist — Ember Line", fixed: "Tessel — Ember Line", quality: 2, lufs: -9, needs: ["fixTags"] },
  { name: "Halden — Concrete Garden", quality: 0, lufs: -11.8, needs: ["analyze", "normalize"] },
  { name: "Rue Noire — Afterimage", quality: 1, lufs: -9, needs: ["organize"] },
];

const TONES = ["text-lime", "text-ice", "text-danger"];
/** The quality no fix can help. */
const FAKE = 2;
const TARGET = -9;

/** Track Hub in small: pick what needs work, press the button, see it done. */
export function HubDemo() {
  const { t } = useTranslation();
  const [done, setDone] = useState<Record<string, true>>({});
  const [filter, setFilter] = useState<Need | null>(null);
  const quality = t("hub.demo.quality", { returnObjects: true }) as string[];

  /** What a track still needs. */
  const open = (track: DemoTrack, i: number) => track.needs.filter((need) => !done[`${i} ${need}`]);
  const left = (need: Need) => TRACKS.filter((track, i) => open(track, i).includes(need)).length;
  const rows = TRACKS.map((track, i) => ({ track, i, needs: open(track, i) })).filter(
    ({ needs }) => filter === null || needs.includes(filter),
  );
  const fix = (need: Need) => {
    const now = { ...done };
    for (const i of TRACKS.keys()) now[`${i} ${need}`] = true;
    setDone(now);
    setFilter(null);
  };

  const tile = (need: Need | null, count: number) => (
    <button
      key={need ?? "all"}
      type="button"
      aria-pressed={filter === need}
      onClick={() => setFilter(need)}
      className={`flex min-h-16 flex-1 basis-32 flex-col justify-center border-b border-r border-line px-4 py-3 text-left transition-colors ${filter === need ? "bg-accent text-white" : "hover:bg-soot"}`}
    >
      <span className="text-2xl font-black leading-none tabular-nums">{count}</span>
      <span className={`mt-1 text-[13px] leading-tight ${filter === need ? "text-white" : "text-muted"}`}>
        {t(`hub.demo.tiles.${need ?? "all"}`)}
      </span>
    </button>
  );

  return (
    <div className="overflow-hidden rounded-xl border border-edge bg-onyx shadow-[0_32px_80px_rgba(0,0,0,.55)]">
      <div className="-mb-px -mr-px flex flex-wrap">
        {tile(null, TRACKS.length)}
        {NEEDS.map((need) => tile(need, left(need)))}
      </div>
      <div className="flex min-h-16 flex-wrap items-center gap-3 border-y border-line bg-soot px-4 py-3" aria-live="polite">
        {filter && left(filter) > 0 ? (
          <>
            <span className="text-sm text-fog">{t("hub.demo.picked", { count: left(filter) })}</span>
            <button
              type="button"
              onClick={() => fix(filter)}
              className="ml-auto inline-flex min-h-10 items-center rounded-full bg-accent px-5 text-sm font-bold text-white hover:bg-bright"
            >
              {t(`hub.demo.actions.${filter}`)}
            </button>
          </>
        ) : (
          <span className="flex items-center gap-2 text-sm text-fog">
            {NEEDS.every((need) => left(need) === 0) ? (
              <>
                <Check size={16} className="text-lime" aria-hidden /> {t("hub.demo.allDone")}
              </>
            ) : (
              t("hub.demo.hint")
            )}
          </span>
        )}
      </div>
      <ul className="min-h-[348px]">
        {rows.map(({ track, needs }) => {
          const analyzed = !needs.includes("analyze");
          const level = needs.includes("normalize") ? track.lufs : TARGET;
          return (
            <li
              key={track.name}
              className="grid min-h-[58px] grid-cols-[1fr_auto] items-center gap-x-4 border-b border-row px-4 py-2 last:border-0 sm:grid-cols-[1fr_9rem_6.5rem]"
            >
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold">
                  {needs.includes("fixTags") ? track.name : (track.fixed ?? track.name)}
                </span>
                <span className="block truncate text-xs text-faint">
                  {needs.length === 0
                    ? t(track.quality === FAKE ? "hub.demo.replace" : "hub.demo.ready")
                    : needs.map((need) => t(`hub.demo.tiles.${need}`)).join(" · ")}
                </span>
              </span>
              <span className={`hidden text-right text-[13px] font-semibold sm:block ${analyzed ? TONES[track.quality] : "text-dim"}`}>
                {analyzed ? quality[track.quality] : "—"}
              </span>
              <span className={`text-right font-mono text-xs tabular-nums ${analyzed && level !== TARGET ? "text-ember" : "text-muted"}`}>
                {analyzed ? `${level.toFixed(1)} LUFS` : "—"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
