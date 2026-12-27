import { ArrowRight, Check } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";

interface Fix {
  was: string;
  now: string;
}

/** The two halves of the app, each a way to its own page. */
export function Doors() {
  const { t } = useTranslation();
  const fixes = t("home.hub.fixes", { returnObjects: true }) as Fix[];
  const set = t("home.mix.set", { returnObjects: true }) as string[];

  const door = (which: "hub" | "mix", href: string, name: string, picture: ReactNode) => (
    <a
      href={href}
      className="group flex flex-col border-line px-5 py-16 transition-colors hover:bg-coal md:px-8 lg:py-24 lg:even:border-l lg:even:pl-12 lg:odd:pr-12"
    >
      <span className="text-lg font-bold text-accent">{name}</span>
      <h2 className="mt-3 text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
        {t(`home.${which}.question`)}
      </h2>
      <p className="mt-5 max-w-md text-base leading-relaxed text-muted">{t(`home.${which}.body`)}</p>
      <div className="mt-10 flex flex-1 flex-col justify-end">{picture}</div>
      <span className="mt-10 inline-flex items-center gap-2 text-base font-bold">
        {t(`home.${which}.cta`)}
        <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" aria-hidden />
      </span>
    </a>
  );

  return (
    <section id="tools" className="scroll-mt-20 border-b border-line">
      <div className="mx-auto grid max-w-6xl divide-y divide-line lg:grid-cols-2 lg:divide-y-0">
        {door(
          "hub",
          "/track-hub/",
          "Track Hub",
          <ul className="divide-y divide-line border-y border-line">
            {fixes.map(({ was, now }) => (
              <li key={was} className="grid grid-cols-2 items-center gap-4 py-3 text-sm">
                <span className="truncate text-dim line-through">{was}</span>
                <span className="flex min-w-0 items-center gap-2 font-semibold">
                  <Check size={15} className="shrink-0 text-lime" aria-hidden />
                  <span className="truncate">{now}</span>
                </span>
              </li>
            ))}
          </ul>,
        )}
        {door(
          "mix",
          "/mix-studio/",
          "Mix Studio",
          <ol className="relative">
            {set.map((title, i) => (
              <li key={title} className="flex items-center gap-4 pb-5 text-sm last:pb-0">
                <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-xs font-bold text-white">
                  {i + 1}
                  {i < set.length - 1 && (
                    <span className="absolute left-1/2 top-7 h-5 w-0.5 -translate-x-1/2 bg-accent" aria-hidden />
                  )}
                </span>
                <span className="truncate font-semibold">{title}</span>
                <span className="ml-auto shrink-0 font-mono text-xs text-muted">{["8A", "9A", "9B", "11B"][i]}</span>
              </li>
            ))}
          </ol>,
        )}
      </div>
    </section>
  );
}
