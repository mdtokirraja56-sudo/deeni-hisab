// lib/takharuj.ts
// Takharuj (mussalaha): one heir takes some definite thing from the estate (or from another heir) and leaves.
// Rule (Al-Sirajiyya, Fasl fi al-takharuj; Tirazi pp 176-179):
//   "man salaha ala shay-in min al-tarika fa-trah sihamahu min al-tashih thumma uqsim ma baqiya min al-tashih ala siham al-baqin"
//   1. Solve the whole masala first, counting the heir who settles, up to the tashih.
//   2. Subtract his shares (parts) from the tashih.
//   3. What remains of the estate (after what he took) is divided among the other heirs
//      in the ratio of their own parts.
import type { MirathResult } from "./mirath";

export interface TakharujRow {
  key: string;
  count: number;
  parts: number;            // parts in the original tashih (all persons of this kind)
  perHeadParts: number;
  fractionOfRemaining: { n: number; d: number }; // share of what is left after the settler
}
export interface TakharujOut {
  ok: boolean;
  reason?: "not_found" | "all_settled" | "no_parts";
  tashih: number;           // original total
  settlerParts: number;     // parts of the settler(s)
  remaining: number;        // tashih - settlerParts
  rows: TakharujRow[];      // the others (only heirs who actually inherit)
}
const gcd = (a: number, b: number): number => { a = Math.abs(a); b = Math.abs(b); while (b) { const t = a % b; a = b; b = t; } return a; };

/** key = heir who settles; settlers = how many persons of that kind settle (default: all of them in the group). */
export function takharuj(res: MirathResult, key: string, settlers?: number): TakharujOut {
  const live = res.rows.filter((r) => r.status === "inherits" && r.parts > 0);
  const s = live.find((r) => r.key === key);
  if (!s) return { ok: false, reason: "not_found", tashih: res.tashih, settlerParts: 0, remaining: res.tashih, rows: [] };
  const k = Math.min(Math.max(settlers ?? s.count, 1), s.count);
  const settlerParts = s.perHeadParts * k;
  const remaining = res.tashih - settlerParts;
  const others: TakharujRow[] = [];
  for (const r of live) {
    let parts = r.parts, count = r.count;
    if (r.key === key) { parts = r.parts - settlerParts; count = r.count - k; if (parts <= 0) continue; }
    const g = gcd(parts, remaining) || 1;
    others.push({ key: r.key, count, parts, perHeadParts: parts / count, fractionOfRemaining: { n: parts / g, d: remaining / g } });
  }
  if (others.length === 0) return { ok: false, reason: "all_settled", tashih: res.tashih, settlerParts, remaining, rows: [] };
  return { ok: true, tashih: res.tashih, settlerParts, remaining, rows: others };
}
