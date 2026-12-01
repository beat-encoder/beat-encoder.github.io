import { useEffect, useState } from "react";

/** SVG filters inside backdrop-filter only render in Chromium browsers. */
export function useCanRefract() {
  const [can, setCan] = useState(false);
  useEffect(() => {
    if (!/Chrome|Chromium/.test(navigator.userAgent)) return;
    const queries = [
      "(pointer: fine)",
      "(min-width: 768px)",
      "(prefers-reduced-motion: no-preference)",
    ].map((q) => window.matchMedia(q));
    const update = () => setCan(queries.every((q) => q.matches));
    update();
    queries.forEach((q) => q.addEventListener("change", update));
    return () => queries.forEach((q) => q.removeEventListener("change", update));
  }, []);
  return can;
}
