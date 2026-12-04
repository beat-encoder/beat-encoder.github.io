import { initializePaddle, type Paddle } from "@paddle/paddle-js";
import { readPaddleEnv } from "./env";

const successUrl = () => `${window.location.origin}/welcome/`;

let instance: Promise<Paddle> | undefined;

/**
 * One Paddle.js instance per page. Initializing on /pricing/ also makes that page
 * work as the default payment link: Paddle.js opens `?_ptxn=` transactions itself.
 */
export function getPaddle(): Promise<Paddle> {
  instance ??= (async () => {
    const { environment, clientToken } = readPaddleEnv(import.meta.env);
    const paddle = await initializePaddle({
      environment,
      token: clientToken,
      checkout: { settings: { displayMode: "overlay", variant: "one-page", successUrl: successUrl() } },
    });
    if (!paddle) throw new Error("Paddle.js did not load.");
    return paddle;
  })();
  return instance;
}

/** Pass `email` only for a signed-in customer; the site has no sign-in yet. */
export async function openCheckout(priceId: string, email?: string) {
  const paddle = await getPaddle();
  paddle.Checkout.open({
    items: [{ priceId, quantity: 1 }],
    settings: { displayMode: "overlay", variant: "one-page", successUrl: successUrl() },
    // The license webhook reads custom_data.email first.
    ...(email ? { customer: { email }, customData: { email } } : {}),
  });
}
