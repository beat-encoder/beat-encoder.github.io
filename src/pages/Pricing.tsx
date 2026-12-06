import { motion } from "framer-motion";
import { Check, Info, Minus } from "lucide-react";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Footer } from "../components/Footer";
import { Nav } from "../components/Nav";
import { openCheckout } from "../paddle/client";
import { usePrices } from "../paddle/usePrices";

interface Tier {
  name: string;
  /** Fixed label for the free tier; paid tiers get theirs from Paddle. */
  price?: string;
  period: string;
  blurb: string;
  cta: string;
  features: string[];
}

interface Row {
  label: string;
  free: string;
  pro: string;
}

const NONE = "—";

function Cell({ value, pro }: { value: string; pro?: boolean }) {
  const { t } = useTranslation();
  if (value === NONE)
    return (
      <>
        <Minus size={16} aria-hidden="true" className="text-dim" />
        <span className="sr-only">{t("pricing.notIncluded")}</span>
      </>
    );
  return (
    <span className={pro ? "font-semibold text-white" : "text-fog"}>{value}</span>
  );
}

export default function Pricing() {
  const { t, i18n } = useTranslation();
  const tiers = t("pricing.tiers", { returnObjects: true }) as Tier[];
  const rows = t("pricing.rows", { returnObjects: true }) as Row[];

  const prices = usePrices();

  useEffect(() => {
    document.title = t("pricing.metaTitle");
    const description = document.querySelector('meta[name="description"]');
    if (description) description.setAttribute("content", t("pricing.metaDescription"));
  }, [t, i18n.language]);

  return (
    <div className="min-h-screen bg-ink text-paper">
      <Nav />
      <main>
        <section className="mx-auto max-w-6xl px-5 pb-12 pt-36 md:px-8">
          <p className="font-mono text-xs font-medium text-accent">
            {t("pricing.kicker")}
          </p>
          <h1 className="mt-4 text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
            {t("pricing.titleA")}
            <br />
            <span className="text-accent">{t("pricing.titleB")}</span>
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-muted">
            {t("pricing.subtitle")}
          </p>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {tiers.map((tier, i) => {
              const featured = i === 1;
              const paid = tier.price === undefined;
              const priceId =
                prices.status === "ready"
                  ? prices.tiers.find((p) => p.name === tier.name)?.priceId.lifetime
                  : undefined;
              const total = prices.status === "ready" && priceId ? prices.totals[priceId] : undefined;
              const buttonClass = `mt-8 rounded-full px-5 py-3 text-center text-sm font-bold transition-colors ${
                featured ? "bg-accent text-white hover:bg-bright" : "bg-paper text-black hover:bg-bone"
              }`;
              return (
                <motion.article
                  key={tier.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative flex flex-col rounded-2xl border p-7 ${
                    featured ? "border-accent bg-coal" : "border-edge bg-coal"
                  }`}
                >
                  {featured && (
                    <span className="absolute right-6 top-6 rounded-full bg-accent/15 px-3 py-1 font-mono text-[11px] font-medium text-bright">
                      {t("pricing.popular")}
                    </span>
                  )}
                  <h2 className="text-lg font-bold">{tier.name}</h2>
                  <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                    <span className="whitespace-nowrap text-4xl font-black tracking-tight sm:text-5xl" aria-live="polite">
                      {paid ? (total ?? "—") : tier.price}
                    </span>
                    <span className="text-sm text-faint">{tier.period}</span>
                  </p>
                  {paid && prices.status !== "ready" && (
                    <p role="status" className="mt-2 text-sm text-faint">
                      {t(prices.status === "loading" ? "pricing.priceLoading" : "pricing.priceError")}
                    </p>
                  )}
                  <p className="mt-3 text-[15px] text-muted">{tier.blurb}</p>
                  <ul className="mt-6 flex-1 space-y-3 text-[15px]">
                    {tier.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <Check size={18} className="mt-0.5 shrink-0 text-lime" />
                        <span className="text-fog">{f}</span>
                      </li>
                    ))}
                  </ul>
                  {paid ? (
                    <button
                      type="button"
                      disabled={!total}
                      onClick={() => priceId && void openCheckout(priceId)}
                      className={`${buttonClass} cursor-pointer disabled:cursor-not-allowed disabled:opacity-50`}
                    >
                      {tier.cta}
                    </button>
                  ) : (
                    <a href="/#download" className={buttonClass}>
                      {tier.cta}
                    </a>
                  )}
                </motion.article>
              );
            })}
          </div>
          <p className="mt-6 text-sm leading-relaxed text-faint">
            {t("legal.beforeBuying")}{" "}
            {(["terms", "refunds", "privacy"] as const).map((doc, i) => (
              <span key={doc}>
                {i > 0 && " · "}
                <a className="text-muted underline underline-offset-4 hover:text-white" href={`/${doc}/`}>
                  {t(`legal.${doc}.title`)}
                </a>
              </span>
            ))}
          </p>
        </section>

        <section className="mx-auto max-w-6xl px-5 pb-24 md:px-8">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">
            {t("pricing.compareTitle")}
          </h2>
          <div className="mt-8 overflow-hidden rounded-xl border border-edge">
            <div
              role="table"
              className="grid grid-cols-[1.4fr_1fr_1fr] text-sm sm:grid-cols-[2fr_1fr_1fr]"
            >
              <div role="row" className="contents font-mono text-xs text-faint">
                <div role="columnheader" className="bg-night px-4 py-3 sm:px-6">
                  {t("pricing.compareFeature").toUpperCase()}
                </div>
                {tiers.map((tier, i) => (
                  <div
                    key={tier.name}
                    role="columnheader"
                    className={`bg-night px-4 py-3 sm:px-6 ${i === 1 ? "text-bright" : ""}`}
                  >
                    {tier.name.toUpperCase()}
                  </div>
                ))}
              </div>
              {rows.map((r) => (
                <div role="row" key={r.label} className="contents">
                  <div role="cell" className="border-t border-line px-4 py-4 font-semibold sm:px-6">
                    {r.label}
                  </div>
                  <div role="cell" className="flex items-center border-t border-line px-4 py-4 sm:px-6">
                    <Cell value={r.free} />
                  </div>
                  <div role="cell" className="flex items-center border-t border-line bg-accent/[0.04] px-4 py-4 sm:px-6">
                    <Cell value={r.pro} pro />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-6 flex max-w-2xl gap-3 rounded-xl border border-edge bg-coal p-4 text-sm leading-relaxed text-fog">
            <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <span>
              <strong className="block font-bold text-white">
                {t("pricing.futureTitle")}
              </strong>
              {t("pricing.future")}
            </span>
          </p>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-faint">
            {t("pricing.note")}
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
