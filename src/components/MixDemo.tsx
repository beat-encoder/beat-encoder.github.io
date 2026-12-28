import { Check, Minus, Plus } from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { MixDeck } from "./MixDeck";
import { CLASHES, OVERLAP, type Treatment } from "./mixWave";

const BUTTON =
  "inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors disabled:opacity-40";

/** The transition view to play with: one beat off at first. */
export function MixDemo() {
  const { t } = useTranslation();
  const [shift, setShift] = useState(1);
  const [treatment, setTreatment] = useState<Treatment>({
    fade: true,
    bassSwap: true,
  });
  const lined = shift === 0;
  const clash = t("mix.demo.clash", { count: CLASHES.length, of: OVERLAP });

  return (
    <MixDeck shift={shift} treatment={treatment}>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line px-4 py-4 sm:px-6">
        <div
          className="flex items-center gap-2"
          role="group"
          aria-label={t("mix.demo.move")}
        >
          <button
            type="button"
            className={`${BUTTON} border-btn hover:border-paper`}
            disabled={shift <= -3}
            onClick={() => setShift(shift - 1)}
          >
            <Minus size={15} aria-hidden /> {t("mix.demo.beat")}
          </button>
          <button
            type="button"
            className={`${BUTTON} border-btn hover:border-paper`}
            disabled={shift >= 3}
            onClick={() => setShift(shift + 1)}
          >
            <Plus size={15} aria-hidden /> {t("mix.demo.beat")}
          </button>
        </div>
        <div className="flex items-center gap-2">
          {(["fade", "bassSwap"] as const).map((which) => (
            <button
              key={which}
              type="button"
              aria-pressed={treatment[which]}
              className={`${BUTTON} ${treatment[which] ? "border-accent bg-accent text-white hover:bg-bright" : "border-btn hover:border-paper"}`}
              onClick={() =>
                setTreatment({ ...treatment, [which]: !treatment[which] })
              }
            >
              {t(`mix.demo.${which}`)}
            </button>
          ))}
        </div>
        <div
          className="text-sm leading-relaxed sm:ml-auto sm:text-right"
          aria-live="polite"
        >
          <p
            className={`flex items-center gap-1.5 font-semibold sm:justify-end ${lined ? "text-lime" : "text-ember"}`}
          >
            {lined && <Check size={16} aria-hidden />}
            {lined
              ? t("mix.demo.lined")
              : t("mix.demo.off", { count: Math.abs(shift) })}
          </p>
          <p className="text-faint">
            {treatment.bassSwap ? `${clash} ${t("mix.demo.swapped")}` : clash}
          </p>
        </div>
      </div>
    </MixDeck>
  );
}
