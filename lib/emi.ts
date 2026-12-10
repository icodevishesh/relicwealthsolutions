/** Monthly EMI for a principal, annual interest rate (%) and tenure in months. */
export function emi(principal: number, annualRatePct: number, months: number): number {
  const r = annualRatePct / 12 / 100;
  if (r === 0) return principal / months;
  const f = Math.pow(1 + r, months);
  return (principal * r * f) / (f - 1);
}

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

/** Formats a rupee amount with Indian digit grouping, e.g. ₹45,00,000. */
export const formatINR = (n: number) => `₹${inr.format(Math.round(n))}`;
