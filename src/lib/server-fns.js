/**
 * Sudhi Impex Server-Side Retail Counter Billing & Return Logic
 * Extracted from erp-siona (src/lib/server-fns.js)
 */

export function filterEligibleBagsForSudhi(allPacks) {
  return allPacks.filter(
    (p) =>
      p.kind === "BAG" &&
      Number(p.totalPackets || 0) > 0 &&
      p.destinationCompany === "Sudhi Impex" &&
      p.status === "Received",
  );
}

export function calculateCounterSaleTotals(items, discount = 0, gstType = "NONE", gstRate = 0) {
  const computedItems = items.map((it) => ({
    ...it,
    lineTotal: Number((Number(it.qty) * Number(it.unitPrice)).toFixed(2)),
  }));
  const subtotal = Number(computedItems.reduce((s, i) => s + i.lineTotal, 0).toFixed(2));
  const taxableValue = Math.max(0, Number((subtotal - Number(discount || 0)).toFixed(2)));
  const effectiveGst = gstType === "NONE" ? 0 : Number(gstRate || 0);
  const totalTax = effectiveGst > 0 ? Number(((taxableValue * effectiveGst) / 100).toFixed(2)) : 0;
  const grandTotal = Number((taxableValue + totalTax).toFixed(2));
  return { computedItems, subtotal, taxableValue, totalTax, grandTotal };
}
