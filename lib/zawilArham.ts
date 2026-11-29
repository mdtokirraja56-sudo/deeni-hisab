// lib/zawilArham.ts
// Dhawil-arham (distant relatives), Stage 1: only the cases the book states without needing more information.
// Source: Al-Sirajiyya (Dawat-e-Islami print), Bab Dhawil-arham, pp 70-93.
//   * Hanafi ruling: dhawil-arham inherit when there is no asaba and no fixed-share heir (spouses excluded; see below).
//   * Four classes (p 71-72): (1) children of daughters / son's daughters, (2) false grandfathers & grandmothers,
//     (3) children of brothers & sisters, (4) paternal and maternal aunts / uncles and their children.
//   * Order (p 72-73): class 1, then 2, then 3, then 4 (like the order of asaba), but Abu Yusuf and Muhammad put
//     class 3 BEFORE the mother's father.
//   * Class 1, same degree, sons and daughters of daughters (roots all female): the male takes twice the female (p 75).
//   * One single heir of a class takes all (p 88-89).
// NOT done here (the app halts and says "ask a mufti"): several heirs of class 3 or 4 (needs to know whether each is
// full / consanguine / uterine and the Abu Yusuf / Muhammad methods), grandchildren through several generations,
// and a spouse together with dhawil-arham.

export type ZaKey = "daughtersSon" | "daughtersDaughter" | "maternalGrandfather" | "sistersSon" | "sistersDaughter" | "brothersDaughter" | "paternalAunt" | "maternalAunt" | "maternalUncle";
export type ZaCounts = Partial<Record<ZaKey, number>>;
export interface ZaRow { key: ZaKey; count: number; parts: number; perHeadParts: number }
export interface ZaCase { cls: 1 | 2 | 3 | 4; total: number; rows: ZaRow[] }
export type ZaHalt = "spouse" | "needs_detail" | "invalid" | "none";
export interface ZaOut {
  halt: ZaHalt | null;
  // when the imams differ, both cases are given: hanifa (class order 1-2-3-4) and sahibayn (class 3 before maternal grandfather)
  hanifa: ZaCase | null;
  sahibayn: ZaCase | null;
  differ: boolean;
}
const CLASS: Record<ZaKey, 1 | 2 | 3 | 4> = { daughtersSon: 1, daughtersDaughter: 1, maternalGrandfather: 2, sistersSon: 3, sistersDaughter: 3, brothersDaughter: 3, paternalAunt: 4, maternalAunt: 4, maternalUncle: 4 };
const KEYS = Object.keys(CLASS) as ZaKey[];

function solve(cls: 1 | 2 | 3 | 4, c: Record<ZaKey, number>): { case?: ZaCase; halt?: ZaHalt } {
  const members = KEYS.filter((k) => CLASS[k] === cls && c[k] > 0);
  const persons = members.reduce((s, k) => s + c[k], 0);
  if (cls === 1) {
    // all are children of daughters: bodies of the branches, male = 2, female = 1
    // male = 2, female = 1; when only one sex is present, the number is just the number of heads (book: masala = heads)
    const mixed = c.daughtersSon > 0 && c.daughtersDaughter > 0;
    const w = (k: ZaKey) => (mixed && k === "daughtersSon" ? 2 : 1);
    const rows = members.map((k) => ({ key: k, count: c[k], parts: w(k) * c[k], perHeadParts: w(k) }));
    const total = rows.reduce((s, r) => s + r.parts, 0);
    return { case: { cls, total, rows } };
  }
  if (cls === 2) {
    if (persons !== 1) return { halt: "invalid" };
    return { case: { cls, total: 1, rows: [{ key: members[0], count: 1, parts: 1, perHeadParts: 1 }] } };
  }
  // classes 3 and 4: only a single heir is certain from the book without more details
  if (persons === 1) return { case: { cls, total: 1, rows: [{ key: members[0], count: 1, parts: 1, perHeadParts: 1 }] } };
  return { halt: "needs_detail" };
}

export function zawilArham(counts: ZaCounts, spouses = 0): ZaOut {
  const c = {} as Record<ZaKey, number>;
  for (const k of KEYS) c[k] = Math.max(0, Math.floor(counts[k] || 0));
  const out: ZaOut = { halt: null, hanifa: null, sahibayn: null, differ: false };
  const present = ([1, 2, 3, 4] as const).filter((cl) => KEYS.some((k) => CLASS[k] === cl && c[k] > 0));
  if (present.length === 0) return { ...out, halt: "none" };
  if (spouses > 0) return { ...out, halt: "spouse" };
  const first = present[0];
  // Abu Hanifa: strict order 1,2,3,4. Sahibayn: class 3 before the maternal grandfather (class 2).
  const hanCls = first;
  let sahCls = first;
  if (first === 2 && present.includes(3)) sahCls = 3;
  const h = solve(hanCls, c);
  if (h.halt) return { ...out, halt: h.halt };
  out.hanifa = h.case!;
  if (sahCls !== hanCls) {
    const s = solve(sahCls, c);
    if (s.halt) return { ...out, halt: s.halt };
    out.sahibayn = s.case!; out.differ = true;
  } else { out.sahibayn = out.hanifa; }
  return out;
      }
                                            
