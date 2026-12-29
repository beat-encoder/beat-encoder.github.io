import { useState } from "react";
import { useTranslation } from "react-i18next";
import { FilmThumb } from "../components/FilmThumb";
import { MixDemo } from "../components/MixDemo";
import { NextPage } from "../components/NextPage";
import { Page } from "../components/Page";
import { PageHero } from "../components/PageHero";

const MOVES = [
  { id: "all", keys: ["8A", "9A", "7A", "8B"] },
  { id: "diagonal", keys: ["9B", "7B"] },
  { id: "boost", keys: ["10A"] },
  { id: "semitone", keys: ["3A"] },
] as const;

/** Where a key is on the wheel, in percent; minor inside, major outside. */
const spot = (key: string) => {
  const angle = ((Number.parseInt(key, 10) % 12) / 12) * 2 * Math.PI;
  const radius = key.endsWith("A") ? 29 : 43;
  return {
    left: `${50 + radius * Math.sin(angle)}%`,
    top: `${50 - radius * Math.cos(angle)}%`,
  };
};
const KEYS = Array.from({ length: 12 }, (_, i) => [
  `${i + 1}A`,
  `${i + 1}B`,
]).flat();

/** The Camelot wheel, with the keys that each energy move leads to. */
function NextTrack() {
  const { t } = useTranslation();
  const [move, setMove] = useState<(typeof MOVES)[number]>(MOVES[0]);
  return (
    <section id="next-track" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20">
        <div>
          <h2 className="text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
            {t("mix.pick.title")}
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
            {t("mix.pick.body")}
          </p>
          <div
            className="mt-8 divide-y divide-line border-y border-line"
            role="group"
            aria-label={t("mix.pick.label")}
          >
            {MOVES.map((one) => (
              <button
                key={one.id}
                type="button"
                aria-pressed={one === move}
                onClick={() => setMove(one)}
                className={`block w-full px-3 py-4 text-left transition-colors ${one === move ? "bg-accent text-white" : "hover:bg-coal"}`}
              >
                <span className="block text-lg font-bold">
                  {t(`mix.pick.moves.${one.id}.name`)}
                </span>
                <span
                  className={`mt-0.5 block text-[15px] leading-relaxed ${one === move ? "text-white" : "text-muted"}`}
                >
                  {t(`mix.pick.moves.${one.id}.body`)}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div
          className="relative mx-auto aspect-square w-full max-w-[26rem]"
          aria-live="polite"
        >
          <p className="sr-only">
            {t("mix.pick.leads", { keys: move.keys.join(", ") })}
          </p>
          <span
            className="absolute inset-0 rounded-full border border-line"
            aria-hidden
          />
          <span
            className="absolute inset-[14%] rounded-full border border-line"
            aria-hidden
          />
          <span
            className="absolute inset-[29%] rounded-full border border-line"
            aria-hidden
          />
          <span
            className="absolute inset-0 flex flex-col items-center justify-center text-center"
            aria-hidden
          >
            <span className="text-sm text-faint">{t("mix.pick.from")}</span>
            <span className="text-4xl font-black">8A</span>
          </span>
          {KEYS.map((key) => {
            const on = (move.keys as readonly string[]).includes(key);
            return (
              <span
                key={key}
                aria-hidden
                style={spot(key)}
                className={`absolute flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[13px] font-bold transition-all duration-300 sm:h-11 sm:w-11 ${on ? "scale-110 bg-accent text-white" : key === "8A" ? "border-2 border-accent text-paper" : "text-dim"}`}
              >
                {key}
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface Item {
  title: string;
  body: string;
}

function LineUp() {
  const { t } = useTranslation();
  const items = t("mix.lineUp.items", { returnObjects: true }) as Item[];
  return (
    <section
      id="transitions"
      className="scroll-mt-20 border-y border-line bg-night py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="max-w-3xl text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
          {t("mix.lineUp.title")}
        </h2>
        <dl className="mt-12 grid gap-x-16 gap-y-10 sm:grid-cols-2">
          {items.map(({ title, body }) => (
            <div key={title}>
              <dt className="text-xl font-bold">{title}</dt>
              <dd className="mt-2 max-w-md text-base leading-relaxed text-muted">
                {body}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

const CUES = [
  {
    track: "Night Signal",
    at: [58, 76],
    names: ["Start: Low Tide", "Bass swap: Low Tide"],
  },
  {
    track: "Low Tide",
    at: [2, 20],
    names: ["Start from: Night Signal", "Bass swap from: Night Signal"],
  },
];
const BARS = Array.from(
  { length: 96 },
  (_, i) => 24 + 60 * Math.abs(Math.sin(i * 0.61) * Math.cos(i * 0.13 + 0.6)),
);

function Cues() {
  const { t } = useTranslation();
  return (
    <section id="cues" className="scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-x-16 gap-y-5 lg:grid-cols-2">
          <h2 className="text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
            {t("mix.cues.title")}
          </h2>
          <div className="text-base leading-relaxed text-muted">
            <p>{t("mix.cues.body")}</p>
            <p className="mt-3 text-sm leading-relaxed text-faint">
              {t("mix.cues.limit")}
            </p>
          </div>
        </div>
        <div className="mt-12 space-y-10">
          {CUES.map(({ track, at, names }) => (
            <div key={track}>
              <p className="font-bold">{track}</p>
              <div
                className="relative mt-3 flex h-16 items-center gap-px"
                aria-hidden
              >
                {BARS.map((height, i) => (
                  <span
                    key={i}
                    className="flex-1 rounded-full bg-btn"
                    style={{ height: `${height}%` }}
                  />
                ))}
                {at.map((left, i) => (
                  <span
                    key={left}
                    className={`absolute -inset-y-1 w-0.5 ${i === 0 ? "bg-lime" : "bg-flame"}`}
                    style={{ left: `${left}%` }}
                  />
                ))}
              </div>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1.5 text-[15px] font-semibold">
                {names.map((name, i) => (
                  <li key={name} className="flex items-center gap-2">
                    <span
                      className={`h-3 w-3 rounded-sm ${i === 0 ? "bg-lime" : "bg-flame"}`}
                      aria-hidden
                    />{" "}
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SyncBack() {
  const { t } = useTranslation();
  const steps = t("mix.sync.steps", { returnObjects: true }) as Item[];
  return (
    <section
      id="dj-library"
      className="scroll-mt-20 border-y border-line bg-night py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="max-w-3xl text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
          {t("mix.sync.title")}
        </h2>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map(({ title, body }, i) => (
            <li key={title} className="border-t-2 border-accent pt-5">
              <h3 className="text-xl font-bold">
                {i + 1}. {title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-muted">
                {body}
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 max-w-2xl text-base leading-relaxed text-fog">
          {t("mix.sync.also")}
        </p>
      </div>
    </section>
  );
}

export default function MixStudio() {
  const { t } = useTranslation();
  return (
    <Page meta="mix.meta">
      <PageHero of="mix" name="Mix Studio" film={<FilmThumb of="mix" />}>
        <p className="mx-auto mt-10 max-w-6xl px-5 text-base font-semibold text-paper md:px-8">
          {t("mix.demo.hint")}
        </p>
        <div className="mt-4">
          <MixDemo />
        </div>
      </PageHero>
      <NextTrack />
      <LineUp />
      <Cues />
      <SyncBack />
      <NextPage of="mix" href="/track-hub/" />
    </Page>
  );
}
