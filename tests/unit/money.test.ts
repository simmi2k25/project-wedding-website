import { describe, expect, it } from "vitest";
import { formatINR, rupeesToPaise } from "@/lib/money";
import { packages } from "@/content/site";

describe("formatINR", () => {
  it("formats whole rupees without decimals, Indian grouping", () => {
    expect(formatINR(49_900)).toBe("₹499");
    expect(formatINR(3_49_900)).toBe("₹3,499");
    expect(formatINR(1_00_00_000)).toBe("₹1,00,000");
  });

  it("keeps paise when present", () => {
    expect(formatINR(1_99_950)).toBe("₹1,999.50");
  });

  it("rejects non-integer or negative paise", () => {
    expect(() => formatINR(10.5)).toThrow(RangeError);
    expect(() => formatINR(-1)).toThrow(RangeError);
  });
});

describe("rupeesToPaise", () => {
  it("converts without floating point drift", () => {
    expect(rupeesToPaise(19.99)).toBe(1999);
    expect(rupeesToPaise(0.1 + 0.2)).toBe(30);
  });
});

describe("package catalogue", () => {
  it("stores every price as integer paise, ascending", () => {
    const prices = packages.map((p) => p.pricePaise);
    prices.forEach((p) => expect(Number.isSafeInteger(p)).toBe(true));
    expect([...prices].sort((a, b) => a - b)).toEqual(prices);
  });

  it("has unique package codes", () => {
    const codes = packages.map((p) => p.code);
    expect(new Set(codes).size).toBe(codes.length);
  });
});
