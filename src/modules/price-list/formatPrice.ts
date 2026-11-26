const amountFormatter = new Intl.NumberFormat("cs-CZ");

export function formatAmount(price: number | [number, number]) {
  return Array.isArray(price)
    ? `${amountFormatter.format(price[0])} – ${amountFormatter.format(price[1])}`
    : amountFormatter.format(price);
}
