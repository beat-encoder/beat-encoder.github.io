import { useTranslation } from "react-i18next";

interface Promise {
  title: string;
  body: string;
}

/** Why it is safe to let an app near a library that took years. */
export function Safe() {
  const { t } = useTranslation();
  const items = t("home.safe.items", { returnObjects: true }) as Promise[];
  return (
    <section id="workflow" className="scroll-mt-20 bg-night py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20">
        <h2 className="text-balance text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
          {t("home.safe.title")}
        </h2>
        <dl className="divide-y divide-line border-y border-line">
          {items.map(({ title, body }) => (
            <div key={title} className="py-5">
              <dt className="text-lg font-bold">{title}</dt>
              <dd className="mt-1 text-base leading-relaxed text-muted">{body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
