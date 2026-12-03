import { useEffect } from "react";

/**
 * Arriving from another page with a hash (e.g. /pricing/ → /#download), the
 * browser looks for the anchor before React has rendered it and gives up. Scroll
 * once the sections exist, and again after web fonts shift the layout, unless the
 * visitor has already started scrolling.
 */
export function useScrollToHash() {
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    for (const type of inputs) window.addEventListener(type, cancel, { passive: true });

    const scroll = () => {
      if (!cancelled) document.getElementById(id)?.scrollIntoView({ behavior: "instant" });
    };
    const frame = window.requestAnimationFrame(scroll);
    void document.fonts.ready.then(scroll);

    return () => {
      cancel();
      window.cancelAnimationFrame(frame);
      for (const type of inputs) window.removeEventListener(type, cancel);
    };
  }, []);
}
