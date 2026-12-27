"use server";

import { redirect } from "next/navigation";
import { calculateTotal } from "../../component/cardPricing";
import { paymentBackend } from "./backend";

type CheckoutState = { orderId?: string; message?: string; signIn?: boolean };

export async function startCheckout(cardCount: number, previous: CheckoutState): Promise<CheckoutState> {
  let orderId = previous.orderId;
  let checkoutUrl: URL;
  const unavailable = "Could not open PhonePe. Try again.";

  try {
    if (!orderId) {
      const amount = calculateTotal(cardCount);
      const response = await paymentBackend("/api/v1/orders/create-order", {
        product_name: "iCard",
        amount,
      });
      if (response.status === 401) return { message: "Sign in to continue.", signIn: true };
      if (!response.ok) return { message: unavailable };

      const order = await response.json();
      if (order.amount !== amount) {
        return { message: "The order price differs from your cart total." };
      }
      orderId = order.id;
    }

    const response = await paymentBackend("/api/v1/payments/phonepe/checkout", { orderId });
    if (response.status === 401) return { orderId, message: "Sign in to continue.", signIn: true };
    if (response.status === 202) {
      return { orderId, message: "PhonePe is preparing checkout. Select Pay again to continue." };
    }
    if (!response.ok) return { orderId, message: unavailable };

    const checkout = await response.json();
    checkoutUrl = new URL(checkout.checkoutUrl);
    if (checkoutUrl.protocol !== "https:") return { orderId, message: unavailable };
  } catch {
    return { orderId, message: unavailable };
  }

  redirect(checkoutUrl.href);
}
