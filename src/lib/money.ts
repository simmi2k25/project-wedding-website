/**
 * Money is stored and passed around as integer paise (DATABASE.md §2).
 * These helpers are the only place paise become display strings.
 */

const inrWhole = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

const inrExact = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function assertPaise(paise: number): void {
  if (!Number.isSafeInteger(paise) || paise < 0) {
    throw new RangeError(`Expected a non-negative integer of paise, got ${paise}`);
  }
}

/** ₹1,999 for whole rupees, ₹1,999.50 otherwise. */
export function formatINR(paise: number): string {
  assertPaise(paise);
  return paise % 100 === 0 ? inrWhole.format(paise / 100) : inrExact.format(paise / 100);
}

export function rupeesToPaise(rupees: number): number {
  const paise = Math.round(rupees * 100);
  assertPaise(paise);
  return paise;
}
