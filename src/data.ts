// Economic nexus thresholds for remote sellers.
// Verified against Kintsugi and Taxually state tables (Oct–Nov 2026).
// test: "or" = either sales OR transactions triggers nexus; "and" = both required; "sales" = dollar test only.

export const DATA_VERIFIED = "November 2026";

export interface NexusRule {
  name: string;
  sales: number | null; // null = no general state sales tax
  transactions?: number;
  test: "sales" | "or" | "and" | "none";
  period: string;
  note?: string;
}

export const NEXUS: Record<string, NexusRule> = {
  AL: { name: "Alabama", sales: 250000, test: "sales", period: "previous calendar year" },
  AK: { name: "Alaska", sales: 100000, test: "sales", period: "current or previous calendar year", note: "No state sales tax; local tax via the Alaska Remote Seller Sales Tax Commission (ARSSTC)." },
  AZ: { name: "Arizona", sales: 100000, test: "sales", period: "current or previous calendar year" },
  AR: { name: "Arkansas", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  CA: { name: "California", sales: 500000, test: "sales", period: "current or previous calendar year" },
  CO: { name: "Colorado", sales: 100000, test: "sales", period: "current or previous calendar year" },
  CT: { name: "Connecticut", sales: 100000, transactions: 200, test: "and", period: "12 months ending September 30" },
  DE: { name: "Delaware", sales: null, test: "none", period: "-", note: "No general sales tax." },
  DC: { name: "District of Columbia", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  FL: { name: "Florida", sales: 100000, test: "sales", period: "previous calendar year" },
  GA: { name: "Georgia", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  HI: { name: "Hawaii", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  ID: { name: "Idaho", sales: 100000, test: "sales", period: "current or previous calendar year" },
  IL: { name: "Illinois", sales: 100000, test: "sales", period: "preceding 12 months, checked quarterly", note: "200-transaction test removed Jan 1, 2026." },
  IN: { name: "Indiana", sales: 100000, test: "sales", period: "current or previous calendar year" },
  IA: { name: "Iowa", sales: 100000, test: "sales", period: "current or previous calendar year" },
  KS: { name: "Kansas", sales: 100000, test: "sales", period: "current or previous calendar year" },
  KY: { name: "Kentucky", sales: 100000, test: "sales", period: "current or previous calendar year", note: "200-transaction test removed Aug 1, 2026." },
  LA: { name: "Louisiana", sales: 100000, test: "sales", period: "current or previous calendar year" },
  ME: { name: "Maine", sales: 100000, test: "sales", period: "current or previous calendar year" },
  MD: { name: "Maryland", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  MA: { name: "Massachusetts", sales: 100000, test: "sales", period: "current or previous calendar year" },
  MI: { name: "Michigan", sales: 100000, transactions: 200, test: "or", period: "previous calendar year" },
  MN: { name: "Minnesota", sales: 100000, transactions: 200, test: "or", period: "prior 12 months" },
  MS: { name: "Mississippi", sales: 250000, test: "sales", period: "any 12-month period" },
  MO: { name: "Missouri", sales: 100000, test: "sales", period: "preceding 12 months, checked quarterly" },
  MT: { name: "Montana", sales: null, test: "none", period: "-", note: "No general sales tax." },
  NE: { name: "Nebraska", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  NV: { name: "Nevada", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  NH: { name: "New Hampshire", sales: null, test: "none", period: "-", note: "No general sales tax." },
  NJ: { name: "New Jersey", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  NM: { name: "New Mexico", sales: 100000, test: "sales", period: "previous calendar year" },
  NY: { name: "New York", sales: 500000, transactions: 100, test: "and", period: "previous four sales tax quarters", note: "Needs MORE than $500,000 AND more than 100 sales." },
  NC: { name: "North Carolina", sales: 100000, test: "sales", period: "current or previous calendar year" },
  ND: { name: "North Dakota", sales: 100000, test: "sales", period: "current or previous calendar year" },
  OH: { name: "Ohio", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  OK: { name: "Oklahoma", sales: 100000, test: "sales", period: "current or previous calendar year" },
  OR: { name: "Oregon", sales: null, test: "none", period: "-", note: "No general sales tax." },
  PA: { name: "Pennsylvania", sales: 100000, test: "sales", period: "previous calendar year" },
  RI: { name: "Rhode Island", sales: 100000, transactions: 200, test: "or", period: "previous calendar year" },
  SC: { name: "South Carolina", sales: 100000, test: "sales", period: "current or previous calendar year" },
  SD: { name: "South Dakota", sales: 100000, test: "sales", period: "current or previous calendar year" },
  TN: { name: "Tennessee", sales: 100000, test: "sales", period: "previous 12 months" },
  TX: { name: "Texas", sales: 500000, test: "sales", period: "preceding 12 calendar months" },
  UT: { name: "Utah", sales: 100000, test: "sales", period: "current or previous calendar year" },
  VT: { name: "Vermont", sales: 100000, transactions: 200, test: "or", period: "12 months before the monthly tax period" },
  VA: { name: "Virginia", sales: 100000, transactions: 200, test: "or", period: "current or previous calendar year" },
  WA: { name: "Washington", sales: 100000, test: "sales", period: "current or previous calendar year" },
  WV: { name: "West Virginia", sales: 100000, transactions: 200, test: "or", period: "previous calendar year, or current year once met" },
  WI: { name: "Wisconsin", sales: 100000, test: "sales", period: "current or previous calendar year" },
  WY: { name: "Wyoming", sales: 100000, test: "sales", period: "current or previous calendar year" },
};

const NAME_TO_CODE: Record<string, string> = Object.fromEntries(
  Object.entries(NEXUS).map(([code, r]) => [r.name.toLowerCase(), code]),
);

export function resolveState(input: string): string | null {
  const s = input.trim();
  if (NEXUS[s.toUpperCase()]) return s.toUpperCase();
  const lower = s.toLowerCase().replace(/\./g, "");
  if (lower === "washington dc" || lower === "dc") return "DC";
  return NAME_TO_CODE[lower] ?? null;
}

// 1099-NEC / most 1099-MISC thresholds (One Big Beautiful Bill Act, enacted July 4, 2025)
export function nec1099Threshold(taxYear: number): { amount: number; note: string } {
  if (taxYear <= 2025) return { amount: 600, note: "Payments made in 2025 or earlier use the old $600 threshold." };
  if (taxYear === 2026) return { amount: 2000, note: "OBBBA raised the threshold to $2,000 for payments made in 2026." };
  return {
    amount: 2000,
    note: `From 2027 the $2,000 threshold is indexed for inflation; the IRS publishes the ${taxYear} figure — $2,000 is used here as a floor, so confirm the current number.`,
  };
}
