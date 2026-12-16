// Use the same recurring Pro product for dashboard and desktop checkouts.
export function getProProductId(): string {
  const id = process.env.DODO_PRODUCT_ID_PRO?.trim();
  if (!id) throw new Error("Missing DODO_PRODUCT_ID_PRO environment variable");
  return id;
}
