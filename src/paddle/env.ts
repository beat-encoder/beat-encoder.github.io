// Validates the Paddle settings. Shared by vite.config.ts (build time) and the
// browser code, so a missing or mismatched value fails loudly in both.

export interface PaddleEnv {
  environment: "sandbox" | "production";
  clientToken: string;
  proPriceId: string;
}

export function readPaddleEnv(env: Record<string, unknown>): PaddleEnv {
  const required = (name: string) => {
    const value = String(env[name] ?? "").trim();
    if (!value) throw new Error(`${name} is not set. Add it to .env.local (see .env.example).`);
    return value;
  };

  const environment = required("VITE_PADDLE_ENV");
  if (environment !== "sandbox" && environment !== "production")
    throw new Error(`VITE_PADDLE_ENV must be "sandbox" or "production".`);

  const clientToken = required("VITE_PADDLE_CLIENT_TOKEN");
  const prefix = environment === "sandbox" ? "test_" : "live_";
  if (!clientToken.startsWith(prefix))
    // Never echo the value: someone may have pasted a secret API key here.
    throw new Error(`VITE_PADDLE_CLIENT_TOKEN must be a client-side token starting with "${prefix}" when VITE_PADDLE_ENV is "${environment}".`);

  const proPriceId = required("VITE_PADDLE_PRO_PRICE_ID");
  if (!/^pri_[a-z\d]{26}$/.test(proPriceId))
    throw new Error("VITE_PADDLE_PRO_PRICE_ID must be a Paddle price ID (pri_...).");

  return { environment, clientToken, proPriceId };
}
