// lib/mahrRules.ts
// Mahr amounts. Rulings: Bahar-e-Shariat Hissa 7 (masail 1, 2, 8, 12, 14, 15); where books differ, Muntakhab Fatwe wins
// (10 dirham = 32.6592 g of silver, valued at the silver price of the nikah day, Muntakhab Fatwe pp. 28, 32-33).
import { EXTRA_RULES } from "./extras";

export const MAHR_MIN_GRAMS = Math.round(EXTRA_RULES.minMahrDirham * EXTRA_RULES.dirhamSilverGrams * 10000) / 10000;
export const MAHR_FATIMI_GRAMS = Math.round(EXTRA_RULES.fatimiMithqal * EXTRA_RULES.mithqalGrams * 10000) / 10000;

export interface MahrIn {
  price: number; // silver price per gram on the nikah day
  fixed: number; // mahr fixed at nikah, in rupees (0 = not fixed)
  situation: "full" | "talaq"; // full: wati / khalwat-e-sahiha / death. talaq: talaq before both
  increase: number; // increase accepted in the same majlis
  misl: number; // mahr-e-misl, only when no mahr was fixed (0 = unknown)
  paid: number;
  forgiven: number;
}
export interface MahrOut {
  minValue: number; belowMin: boolean; base: number; due: number;
  needsMisl: boolean; joda: boolean; balance: number; refund: number;
}

export function calculateMahrDue(i: MahrIn): MahrOut {
  const minValue = MAHR_MIN_GRAMS * i.price;
  const hasFixed = i.fixed > 0;
  const belowMin = hasFixed && i.fixed < minValue;
  const base = hasFixed ? Math.max(i.fixed, minValue) : 0; // masla 1: less than 10 dirham -> 10 dirham
  let due = 0, needsMisl = false, joda = false;
  if (hasFixed) due = i.situation === "full" ? base + i.increase : base / 2; // masla 2, 12, 14
  else if (i.situation === "full") { due = i.misl; needsMisl = i.misl <= 0; } // masla 8
  else joda = true; // masla 8: a joda is due, not a sum
  const balance = Math.max(due - i.forgiven - i.paid, 0);
  const refund = Math.max(i.paid - due, 0);
  return { minValue, belowMin, base, due, needsMisl, joda, balance, refund };
}
