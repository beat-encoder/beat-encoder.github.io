import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { HubDemo } from "../components/HubDemo";
import { NextPage } from "../components/NextPage";
import { Page } from "../components/Page";
import { PageHero } from "../components/PageHero";
import { Grading } from "../sections/Grading";
import { Spectrum } from "../sections/Spectrum";

interface Job {
  name: string;
  tagline: string;
  description: string;
  bullets: string[];
}

/** Before and after of a file name's tags. */
function TagPicture() {
  const { t } = useTranslation();
  const rows = t("hub.tags", { returnObjects: true }) as {
    field: string;
    was: string;
    now: string;
  }[];
  return (
    <dl className="divide-y divide-line rounded-xl border border-line bg-coal px-5">
      {rows.map(({ field, was, now }) => (
        <div
          key={field}
          className="grid grid-cols-[4.5rem_1fr] gap-4 py-4 text-sm"
        >
          <dt className="text-faint">{field}</dt>
          <dd>
            <span className="block text-dim line-through">{was}</span>
            <span className="mt-0.5 block font-semibold text-lime">{now}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Where a loose file ends up. */
function FolderPicture() {
  const { t } = useTranslation();
  const path = t("hub.folders", { returnObjects: true }) as string[];
  return (
    <div className="rounded-xl border border-line bg-coal p-5 text-sm">
      <p className="truncate font-mono text-[13px] text-dim line-through">
        Downloads/track_07_FINAL(2).flac
      </p>
      <ul className="mt-4 space-y-2.5 font-semibold">
        {path.map((folder, i) => (
          <li
            key={folder}
            style={{ marginLeft: `${i * 1.25}rem` }}
            className={i === path.length - 1 ? "text-lime" : ""}
          >
            <span className="border-l-2 border-accent pl-3">{folder}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const LEVELS = [42, 78, 55, 96, 63, 38, 84, 50, 70, 46];

/** Uneven tracks, brought to one line. */
function LevelPicture() {
  return (
    <div
      className="relative flex h-56 items-end gap-2 rounded-xl border border-line bg-coal p-5"
      aria-hidden
    >
      {LEVELS.map((level, i) => (
        <span key={i} className="relative flex-1 self-stretch">
          <span
            className="absolute inset-x-0 bottom-0 rounded-sm bg-btn"
            style={{ height: `${level}%` }}
          />
          <span className="absolute inset-x-0 bottom-0 h-[68%] rounded-sm bg-accent/60" />
        </span>
      ))}
      <span className="absolute inset-x-5 bottom-[calc(1.25rem+(100%-2.5rem)*.68)] border-t-2 border-lime" />
      <span className="absolute right-6 top-5 font-mono text-xs text-lime">
        −9 LUFS
      </span>
    </div>
  );
}

const PARTS: [key: string, width: number, tone: string][] = [
  ["intro", 12, "bg-btn"],
  ["groove", 18, "bg-accent/70"],
  ["breakdown", 12, "bg-ice/60"],
  ["buildup", 7, "bg-ember"],
  ["drop", 17, "bg-flame"],
  ["breakdown", 10, "bg-ice/60"],
  ["drop", 14, "bg-flame"],
  ["outro", 10, "bg-btn"],
];

function Sections() {
  const { t } = useTranslation();
  return (
    <section
      id="sections"
      className="scroll-mt-20 border-y border-line bg-night py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="max-w-3xl text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
          {t("hub.sections.title")}
        </h2>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted">
          {t("hub.sections.body")}
        </p>
        <div
          className="mt-12 flex gap-1"
          role="img"
          aria-label={t("hub.sections.picture")}
        >
          {PARTS.map(([key, width, tone], i) => (
            <span key={i} className="min-w-0" style={{ flex: `${width} 1 0` }}>
              <span className="mb-2 hidden truncate text-[13px] font-semibold text-fog sm:block">
                {t(`hub.sections.parts.${key}`)}
              </span>
              <span className={`block h-3 rounded-sm ${tone}`} />
            </span>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-sm leading-relaxed text-faint">
          {t("hub.sections.note")}
        </p>
      </div>
    </section>
  );
}

const JOBS: { id: string; picture: ReactNode; pro?: true }[] = [
  { id: "tags", picture: <TagPicture /> },
  { id: "folders", picture: <FolderPicture /> },
  { id: "loudness", picture: <LevelPicture />, pro: true },
];

export default function TrackHub() {
  const { t } = useTranslation();
  const jobs = t("hub.jobs", { returnObjects: true }) as Job[];
  return (
    <Page meta="hub.meta">
      <PageHero of="hub" name="Track Hub">
        <div className="mx-auto mt-12 max-w-6xl px-5 pb-20 md:px-8">
          <HubDemo />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-faint">
            {t("hub.beta")}
          </p>
        </div>
      </PageHero>
      <Spectrum />
      <Grading />
      <Sections />
      <div className="mx-auto max-w-6xl divide-y divide-line px-5 md:px-8">
        {jobs.map((job, i) => (
          <section
            key={job.name}
            id={JOBS[i].id}
            className="grid scroll-mt-20 gap-10 py-20 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20"
          >
            <div>
              <p className="text-base font-bold text-accent">{job.name}</p>
              <h2 className="mt-2 text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
                {job.tagline}
              </h2>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">
                {job.description}
              </p>
              <ul className="mt-6 space-y-2.5">
                {job.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-2.5 text-base">
                    <Check
                      size={18}
                      className="mt-0.5 shrink-0 text-lime"
                      aria-hidden
                    />{" "}
                    {bullet}
                  </li>
                ))}
              </ul>
              {JOBS[i].pro && (
                <p className="mt-6 text-sm text-faint">
                  {t("hub.pro", { name: job.name })}
                </p>
              )}
            </div>
            {JOBS[i].picture}
          </section>
        ))}
      </div>
      <div className="border-t border-line">
        <NextPage of="hub" href="/mix-studio/" />
      </div>
    </Page>
  );
}
