import { motion } from "framer-motion";
import { Apple, ArrowDownToLine, ArrowRight, Monitor } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Footer } from "../components/Footer";
import { PLATFORM_DOWNLOADS } from "../data";

const PLATFORM_ICONS = [Apple, Monitor];

interface Platform {
  name: string;
  cta: string;
  detail: string;
}

export function Closing() {
  const { t } = useTranslation();
  const platforms = t("closing.platforms", { returnObjects: true }) as Platform[];
  return (
    <>
      <section id="download" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-4xl font-black leading-[1.02] tracking-tight sm:text-6xl">
            {t("closing.dlTitleA")}
            <br />
            {t("closing.dlTitleB")}
          </h2>
          <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
            {t("closing.dlBody")}
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {platforms.map((p, i) => {
              const Icon = PLATFORM_ICONS[i] ?? Monitor;
              return (
                <div
                  key={p.name}
                  className="rounded-xl border border-edge bg-coal p-6"
                >
                  <div className="flex items-center gap-4">
                    <Icon size={30} className="shrink-0 text-paper" />
                    <span className="flex-1">
                      <span className="block text-lg font-bold">{p.cta}</span>
                      <span className="block text-sm text-faint">
                        {p.name} · {p.detail}
                      </span>
                    </span>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {PLATFORM_DOWNLOADS[i]?.map((d) => (
                      <a
                        key={d.href}
                        href={d.href}
                        aria-label={`${p.cta} — ${d.label}`}
                        className="inline-flex items-center gap-2 rounded-full border border-edge px-4 py-2 text-sm font-bold transition-colors hover:border-accent hover:text-accent"
                      >
                        <ArrowDownToLine size={16} aria-hidden="true" />
                        {d.label}
                      </a>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      <section
        id="pricing"
        className="scroll-mt-24 border-t border-line bg-night"
      >
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-6xl px-5 py-24 md:px-8"
        >
          <div>
            <p className="font-mono text-xs font-medium text-accent">
              {t("closing.pricingKicker")}
            </p>
            <h2 className="mt-4 text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
              {t("closing.pricingTitleA")}
              <br />
              <span className="text-accent">{t("closing.pricingTitleB")}</span>
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-muted">
              {t("closing.pricingBody")}
            </p>
            <a
              href="/pricing/"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-bright"
            >
              {t("closing.pricingCta")} <ArrowRight size={16} />
            </a>
          </div>
        </motion.div>
      </section>

      <Footer />
    </>
  );
}
