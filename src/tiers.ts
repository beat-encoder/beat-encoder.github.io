import { readPaddleEnv } from "./paddle/env";

/**
 * Paid tiers sold through Paddle. Names must match `pricing.tiers[].name` in the
 * locale files, which hold each tier's description and features per language.
 * Price IDs come from env vars because sandbox and live have different ones.
 */
export interface Tier {
  name: "Pro";
  priceId: { lifetime: string };
}

export function paidTiers(): Tier[] {
  const { proPriceId } = readPaddleEnv(import.meta.env);
  return [{ name: "Pro", priceId: { lifetime: proPriceId } }];
}
