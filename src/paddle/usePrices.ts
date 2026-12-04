import { useEffect, useState } from "react";
import { paidTiers, type Tier } from "../tiers";
import { getPaddle } from "./client";

export type Prices =
  | { status: "loading" }
  | { status: "error" }
  | { status: "ready"; tiers: Tier[]; totals: Record<string, string> };

/**
 * Localized totals from Paddle, keyed by price ID, exactly as Paddle formats
 * them. No country is sent: GitHub Pages is static, so there are no request
 * headers to read, and Paddle detects the location from the visitor's IP.
 */
export function usePrices(): Prices {
  const [prices, setPrices] = useState<Prices>({ status: "loading" });

  useEffect(() => {
    let active = true;
    (async () => {
      const tiers = paidTiers();
      const paddle = await getPaddle();
      const preview = await paddle.PricePreview({
        items: tiers.map((tier) => ({ priceId: tier.priceId.lifetime, quantity: 1 })),
      });
      const totals = Object.fromEntries(
        preview.data.details.lineItems.map((line) => [line.price.id, line.formattedTotals.total]),
      );
      if (active) setPrices({ status: "ready", tiers, totals });
    })().catch((error) => {
      console.error("Could not load Paddle prices:", error);
      if (active) setPrices({ status: "error" });
    });
    return () => {
      active = false;
    };
  }, []);

  return prices;
}
