import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useTranslation } from "react-i18next";
import { LANGUAGE_STORAGE_KEY, type SiteLanguage } from "../i18n";
import { LiquidGlass } from "./GlassHeader/LiquidGlass";
import { useScrolled } from "./GlassHeader/hooks/useScrolled";
import "./GlassHeader/GlassHeader.css";

// Absolute hrefs so the same nav works on the home page and on /pricing/.
const LINKS = [
  { href: "/#tools", key: "nav.tools" },
  { href: "/#spectrum", key: "nav.spectrum" },
  { href: "/#grading", key: "nav.verdicts" },
  { href: "/#workflow", key: "nav.workflow" },
  { href: "/pricing/", key: "nav.pricing" },
] as const;

const onPricing = () => window.location.pathname.startsWith("/pricing");

const GLASS = { tint: "rgba(18, 18, 20, 0.55)", blur: 6, bezel: 18, shift: 14 };

function LanguageSwitch() {
  const { t, i18n } = useTranslation();
  const current: SiteLanguage = i18n.language.startsWith("pt")
    ? "pt-BR"
    : "en-US";
  const set = (lng: SiteLanguage) => {
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, lng);
    } catch {
      // storage unavailable — language still applies for this visit
    }
    void i18n.changeLanguage(lng);
  };
  return (
    <div
      role="group"
      aria-label={t("nav.language")}
      className="flex items-center gap-0.5 rounded-full border border-pill p-0.5 text-xs font-bold"
    >
      {(["en-US", "pt-BR"] as const).map((lng) => (
        <button
          key={lng}
          onClick={() => set(lng)}
          aria-pressed={current === lng}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            current === lng
              ? "bg-paper text-black"
              : "text-muted hover:text-white"
          }`}
        >
          {lng === "en-US" ? "EN" : "PT"}
        </button>
      ))}
    </div>
  );
}

export function Nav() {
  const { t } = useTranslation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });
  const bar = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const scrolled = useScrolled(24);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close the mobile menu on Escape, outside taps, and when leaving the mobile layout.
  useEffect(() => {
    if (!mobileOpen) return;
    const close = () => setMobileOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      burger.current?.focus();
      close();
    };
    const onPointer = (e: PointerEvent) => {
      if (!bar.current?.parentElement?.contains(e.target as Node)) close();
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <motion.div
        className="fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-accent"
        style={{ scaleX }}
      />
      <header className="gh-root" data-floating={scrolled || mobileOpen}>
        <div className="gh-container">
          <div ref={bar} className="gh-bar">
            <LiquidGlass {...GLASS} />
            <a href="/#top" className="gh-brand gap-2.5" aria-label="Beat Encoder">
              <img
                src="/app-icon.png"
                alt=""
                className="h-10 w-10 rounded-lg sm:h-12 sm:w-12"
              />
              <span className="leading-none">
                <span className="block whitespace-nowrap text-[17px] font-black tracking-tight sm:text-[24px]">
                  BEAT ENCODER
                </span>
                <span className="block font-mono text-[10px] tracking-[0.18em] text-muted sm:text-[15px]">
                  UTILITIES
                </span>
              </span>
            </a>
            <nav aria-label="Main" className="gh-nav">
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  className="gh-link"
                  href={l.href}
                  aria-current={l.href === "/pricing/" && onPricing() ? "page" : undefined}
                >
                  {t(l.key)}
                </a>
              ))}
            </nav>
            <div className="gh-actions">
              <LanguageSwitch />
              <button
                ref={burger}
                type="button"
                className="gh-burger"
                aria-label={mobileOpen ? t("nav.closeMenu") : t("nav.openMenu")}
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen((v) => !v)}
              >
                <span />
                <span />
              </button>
            </div>
          </div>

          {mobileOpen && (
            <nav className="gh-mobile" aria-label={t("nav.mobile")}>
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={closeMobile}
                  aria-current={l.href === "/pricing/" && onPricing() ? "page" : undefined}
                >
                  {t(l.key)}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
