// app/MunasakhaTerms.ts
// Relation words exactly as the book writes them (zauj, zauja, umm, ab, bint, ibn ...), shown before each name in the naqsha.
import { HEIR_DEFS } from "../lib/heirs";
import type { Lang, HeirKey } from "../lib/heirs";

// [urdu (Arabic term as in the book), roman, hindi]
const T: Partial<Record<HeirKey, [string, string, string]>> = {
  husband: ["زوج", "zauj", "ज़ौज"], wives: ["زوجہ", "zauja", "ज़ौजा"],
  son: ["ابن", "ibn", "इब्न"], daughter: ["بنت", "bint", "बिन्त"],
  sonsSon: ["ابن الابن", "ibn al-ibn", "इब्नुल इब्न"], sonsDaughter: ["بنت الابن", "bint al-ibn", "बिन्तुल इब्न"],
  sonsSonsSon: ["ابن ابن الابن", "ibn ibn al-ibn", "इब्न इब्नुल इब्न"], sonsSonsDaughter: ["بنت ابن الابن", "bint ibn al-ibn", "बिन्त इब्नुल इब्न"],
  father: ["اب", "ab", "अब"], mother: ["ام", "umm", "उम्म"],
  paternalGrandfather: ["جد", "jadd", "जद्द"], paternalGreatGrandfather: ["جد الجد", "jadd al-jadd", "जद्दुल जद्द"],
  paternalGrandmother: ["جدہ ابویہ", "jadda abawiyya", "जद्दा अबविय्या"], paternalGreatGrandmother: ["جدہ ابویہ علیا", "jadda abawiyya ulya", "जद्दा अबविय्या उल्या"],
  maternalGrandmother: ["جدہ امیہ", "jadda ummiyya", "जद्दा उम्मिय्या"], maternalGreatGrandmother: ["جدہ امیہ علیا", "jadda ummiyya ulya", "जद्दा उम्मिय्या उल्या"],
  fullBrother: ["اخ", "akh", "अख़"], fullSister: ["اخت", "ukht", "उख़्त"],
  consanguineBrother: ["اخ لاب", "akh li-ab", "अख़ लि-अब"], consanguineSister: ["اخت لاب", "ukht li-ab", "उख़्त लि-अब"],
  uterineBrother: ["اخ لام", "akh li-umm", "अख़ लि-उम्म"], uterineSister: ["اخت لام", "ukht li-umm", "उख़्त लि-उम्म"],
  fullNephew: ["ابن الاخ", "ibn al-akh", "इब्नुल अख़"], consanguineNephew: ["ابن الاخ لاب", "ibn al-akh li-ab", "इब्नुल अख़ लि-अब"],
  fullUncle: ["عم", "amm", "अम्म"], consanguineUncle: ["عم لاب", "amm li-ab", "अम्म लि-अब"],
  fullCousin: ["ابن العم", "ibn al-amm", "इब्नुल अम्म"], consanguineCousin: ["ابن العم لاب", "ibn al-amm li-ab", "इब्नुल अम्म लि-अब"]
};

export function termOf(key: HeirKey, lang: Lang): string {
  const t = T[key];
  if (t && lang !== "en") return lang === "ur" ? t[0] : lang === "roman" ? t[1] : t[2];
  const d = HEIR_DEFS.find((x) => x.key === key);
  return d ? (d.label as any)[lang] ?? key : key;
}

// Header of a radd masala in the first batn, as in the book: "baqi 3 · radd 4 (masala 6)".
export const raddHead = (lang: Lang, baqi: string, bp: string, b: string): string =>
  lang === "ur" ? `باقی ${baqi} · رد ${bp} (مسئلہ ${b})`
  : lang === "hi" ? `बाक़ी ${baqi} · रद्द ${bp} (मसअला ${b})`
  : lang === "roman" ? `Baqi ${baqi} · Radd ${bp} (Masla ${b})`
  : `Remainder ${baqi} · Radd ${bp} (masala ${b})`;
