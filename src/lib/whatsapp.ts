/**
 * src/lib/whatsapp.ts
 *
 * Sends a WhatsApp notification via Twilio when a new order is placed.
 *
 * Prerequisites (to activate this feature):
 *  1. Sign up at https://www.twilio.com (free trial available)
 *  2. Go to Messaging → Try WhatsApp → Sandbox
 *  3. The recipient (+919815754676) must text "join <keyword>" to +14155238886 once
 *  4. Fill in TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN in .env.local
 *
 * When Twilio env vars are NOT set, this function is a safe no-op — it logs a
 * warning and returns. Orders always succeed regardless of this function.
 */

import { env, isTwilioConfigured } from "@/lib/env";
import type { OrderRecord } from "@/lib/types";

function formatOrderMessage(order: OrderRecord): string {
  const itemLines = order.items
    .map((item) => `  • ${item.name} (${item.size}) × ${item.quantity}`)
    .join("\n");

  return [
    `🛍️ *New Order Received!*`,
    ``,
    `*Customer:* ${order.customer.name}`,
    `*Phone:* ${order.customer.phone}`,
    `*Address:* ${order.customer.address}`,
    order.customer.note ? `*Note:* ${order.customer.note}` : null,
    ``,
    `*Items:*`,
    itemLines,
    ``,
    `*Total:* ₹${order.total}`,
    `*Order ID:* ${order._id}`,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

/**
 * Sends a WhatsApp message to the configured recipient number.
 * Safe to call without awaiting — failures are logged, not thrown.
 */
export async function sendOrderWhatsApp(order: OrderRecord): Promise<void> {
  if (!isTwilioConfigured()) {
    console.warn(
      "[whatsapp] Twilio not configured — skipping WhatsApp notification.\n" +
        "           Add TWILIO_ACCOUNT_SID and TWILIO_AUTH_TOKEN to .env.local to enable.",
    );
    return;
  }

  const from = env.TWILIO_WHATSAPP_FROM ?? "whatsapp:+14155238886";
  const to = env.TWILIO_WHATSAPP_TO ?? "whatsapp:+919815754676";

  try {
    // Dynamic import so the Twilio SDK is never loaded when not configured.
    const { default: twilio } = await import("twilio");
    const client = twilio(env.TWILIO_ACCOUNT_SID!, env.TWILIO_AUTH_TOKEN!);

    await client.messages.create({
      from,
      to,
      body: formatOrderMessage(order),
    });

    console.log(`[whatsapp] Notification sent for order ${order._id}`);
  } catch (error) {
    // Never let a WhatsApp failure break the order — just log it.
    console.error("[whatsapp] Failed to send notification:", error);
  }
}
