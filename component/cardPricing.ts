
export const PRICE_PER_CARD = 10;

export function calculateTotal(
  numberOfCards: number
): number {
  return numberOfCards * PRICE_PER_CARD;
}

export function formatPrice(amount: number): string {
  return `₹${amount.toFixed(2)}`;
}
