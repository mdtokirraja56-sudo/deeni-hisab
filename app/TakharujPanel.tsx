"use client";

import { useState } from "react";
import type { Lang } from "../lib/heirs";
import type { MirathResult } from "../lib/mirath";
import { takharuj } from "../lib/takharuj";

const TX: Record<Lang, Record<string, string>> = {
  ur: { title: "تخارج (صلح): کوئی وارث کچھ لے کر نکل جائے", intro: "اگر کوئی وارث ترکہ میں سے کوئی متعین چیز (دکان، مکان، رقم وغیرہ) لے کر راضی ہو جائے تو اس کا حصہ نکال کر باقی ورثہ میں بانٹا جاتا ہے۔", who: "کون سا وارث صلح کر کے نکلا؟", howmany: "کتنے افراد نکلے؟", from: "اس نے وہ چیز کس سے لی؟", fromEstate: "پورے ترکہ سے (سب ورثہ کی رضا سے)", fromHeir: "ایک وارث سے", taken: "اس نے ترکہ سے جو چیز لی اس کی قیمت (اختیاری)", orig: "پہلے حصہ", now: "اب حصہ", of: "باقی ترکہ میں سے", amount: "رقم", rule: "قاعدہ: صلح کرنے والے کا حصہ تصحیح سے گھٹاؤ، پھر باقی تصحیح باقی ورثہ میں ان کے حصوں کی نسبت سے بانٹو۔", ruleHeir: "قاعدہ: جس وارث سے صلح ہوئی، صلح کرنے والے کا حصہ اسی کو مل جاتا ہے۔", ref: "حوالہ: السراجیہ، فصل فی التخارج، ص ۵۶–۵۷؛ طرازی ص ۱۷۶–۱۷۹۔ شرط: صلح کرنے والا عاقل ہو۔", all: "سب نے صلح کر لی؛ تقسیم کی ضرورت نہیں۔", total: "کل", remain: "باقی ترکہ", none: "کوئی وارث نہیں چنا" },
  roman: { title: "Takharuj (sulh): koi waris kuch lekar nikal jaye", intro: "Agar koi waris tarka mein se koi muqarrar cheez (dukaan, makaan, raqam wagairah) lekar raazi ho jaye to uska hissa nikal kar baqi warsa mein baanta jata hai.", who: "Kaun sa waris sulh karke nikla?", howmany: "Kitne afraad nikle?", from: "Usne wo cheez kis se li?", fromEstate: "Poore tarke se (sab warsa ki raza se)", fromHeir: "Ek waris se", taken: "Usne tarke se jo cheez li uski qeemat (ikhtiyari)", orig: "Pehle hissa", now: "Ab hissa", of: "Baqi tarke mein se", amount: "Raqam", rule: "Qaida: sulh karne wale ka hissa tasheeh se ghatao, phir baqi tasheeh baqi warsa mein unke hisson ki nisbat se baanto.", ruleHeir: "Qaida: jis waris se sulh hui, sulh karne wale ka hissa usi ko mil jata hai.", ref: "Hawala: As-Sirajiya, Fasl fi at-Takharuj, p. 56–57; Tirazi p. 176–179. Shart: sulh karne wala aaqil ho.", all: "Sab ne sulh kar li; taqseem ki zarurat nahi.", total: "Kul", remain: "Baqi tarka", none: "Koi waris nahi chuna" },
  hi: { title: "तख़ारुज (सुल्ह): कोई वारिस कुछ लेकर निकल जाए", intro: "अगर कोई वारिस तरका में से कोई तय चीज़ (दुकान, मकान, रक़म वग़ैरह) लेकर राज़ी हो जाए तो उसका हिस्सा निकाल कर बाक़ी वारिसों में बाँटा जाता है।", who: "कौन सा वारिस सुल्ह करके निकला?", howmany: "कितने लोग निकले?", from: "उसने वो चीज़ किससे ली?", fromEstate: "पूरे तरके से (सब वारिसों की रज़ा से)", fromHeir: "एक वारिस से", taken: "उसने तरके से जो चीज़ ली उसकी क़ीमत (वैकल्पिक)", orig: "पहले हिस्सा", now: "अब हिस्सा", of: "बाक़ी तरके में से", amount: "रक़म", rule: "क़ायदा: सुल्ह करने वाले का हिस्सा तसहीह से घटाओ, फिर बाक़ी तसहीह बाक़ी वारिसों में उनके हिस्सों की निस्बत से बाँटो।", ruleHeir: "क़ायदा: जिस वारिस से सुल्ह हुई, सुल्ह करने वाले का हिस्सा उसी को मिल जाता है।", ref: "हवाला: अस-सिराजिया, फ़स्ल फ़ित-तख़ारुज, पृ. 56–57; तिराज़ी पृ. 176–179। शर्त: सुल्ह करने वाला आक़िल हो।", all: "सबने सुल्ह कर ली; तक़सीम की ज़रूरत नहीं।", total: "कुल", remain: "बाक़ी तरका", none: "कोई वारिस नहीं चुना" },
  en: { title: "Takharuj (settlement): an heir leaves for something", intro: "If an heir agrees to take a specific item (shop, house, cash, etc.) and leave, his share is removed and the rest is divided among the other heirs.", who: "Which heir settled and left?", howmany: "How many persons left?", from: "From whom did he take it?", fromEstate: "From the whole estate (all heirs agree)", fromHeir: "From one heir", taken: "Value of what he took from the estate (optional)", orig: "Before", now: "Now", of: "of the remaining estate", amount: "Amount", rule: "Rule: subtract the settler's parts from the tashih, then divide the rest among the others in proportion to their parts.", ruleHeir: "Rule: if he settled with another heir, the settler's share goes to that heir.", ref: "Source: As-Sirajiya, Fasl fi at-Takharuj, pp. 56–57; Tirazi pp. 176–179. Condition: the settler must be of sound mind.", all: "Everyone settled; nothing to divide.", total: "Total", remain: "Remaining estate", none: "No heir selected" }
};

export function TakharujPanel({ lang, result, heirLabel, money, distributable }: { lang: Lang; result: MirathResult; heirLabel: (k: any) => string; money: (n: number) => string; distributable: number }) {
  const t = TX[lang];
  const [key, setKey] = useState<string>("");
  const [n, setN] = useState<number>(1);
  const [src, setSrc] = useState<string>("estate");
  const [taken, setTaken] = useState<string>("");
  const live = result.rows.filter((r) => r.status === "inherits" && r.parts > 0);
  if (live.length < 2) return null;
  const sel = live.find((r) => r.key === key);
  const cnt = sel ? Math.min(Math.max(n, 1), sel.count) : 1;
  const T = result.tashih;
  const takenNum = Math.max(0, parseFloat((taken || "0").replace(/,/g, "")) || 0);
  const estate = Math.max(distributable - (src === "estate" ? takenNum : 0), 0);
  let rows: { key: string; count: number; before: number; after: number; per: number }[] = [];
  let denom = T; let allDone = false;
  if (sel) {
    if (src === "estate") {
      const r = takharuj(result, key, cnt);
      if (r.ok) { denom = r.remaining; rows = r.rows.map((x) => ({ key: x.key, count: x.count, before: live.find((l) => l.key === x.key)!.parts, after: x.parts, per: x.perHeadParts })); } else allDone = true;
    } else {
      const sp = sel.perHeadParts * cnt;
      rows = live.filter((l) => !(l.key === key && l.count - cnt <= 0)).map((l) => {
        let after = l.parts, count = l.count;
        if (l.key === key) { after = l.parts - sp; count = l.count - cnt; }
        if (l.key === src) after += sp;
        return { key: l.key, count, before: l.parts, after, per: after / count };
      });
    }
  }
  const payerOpts = live.filter((l) => l.key !== key);
  return <details className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3 print:hidden" dir={lang === "ur" ? "rtl" : "ltr"}>
    <summary className="cursor-pointer text-sm font-extrabold text-deen">{t.title}</summary>
    <p className="mt-2 text-[11px] leading-5 text-slate-600">{t.intro}</p>
    <div className="mt-2 text-xs font-bold text-slate-700">{t.who}</div>
    <div className="mt-1 flex flex-wrap gap-1.5">
      {live.map((l) => <button key={l.key} type="button" onClick={() => { setKey(key === l.key ? "" : l.key); setN(1); setSrc("estate"); }} aria-pressed={key === l.key} className={`rounded-full border px-3 py-1.5 text-xs font-bold ${key === l.key ? "border-deen bg-deen text-white" : "border-deen/30 bg-white text-deen"}`}>{heirLabel(l.key)}{l.count > 1 ? ` ×${l.count}` : ""}</button>)}
    </div>
    {!sel && <p className="mt-2 text-[11px] text-slate-400">{t.none}</p>}
    {sel && sel.count > 1 && <div className="mt-2 flex items-center gap-2 text-xs font-bold text-slate-700">{t.howmany}
      <select value={cnt} onChange={(e) => setN(Number(e.target.value))} className="rounded-lg border border-slate-300 bg-white px-2 py-1">{Array.from({ length: sel.count }, (_, i) => i + 1).map((i) => <option key={i} value={i}>{i}</option>)}</select></div>}
    {sel && <div className="mt-2 text-xs font-bold text-slate-700">{t.from}
      <select value={src} onChange={(e) => setSrc(e.target.value)} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-xs">
        <option value="estate">{t.fromEstate}</option>
        {payerOpts.map((p) => <option key={p.key} value={p.key}>{t.fromHeir}: {heirLabel(p.key)}</option>)}
      </select></div>}
    {sel && src === "estate" && <label className="mt-2 block text-xs font-bold text-slate-700">{t.taken}
      <input inputMode="decimal" value={taken} onChange={(e) => setTaken(e.target.value.replace(/[^0-9.,]/g, ""))} className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-2 py-1.5 text-sm" dir="ltr" placeholder="₹" /></label>}
    {sel && allDone && <p className="mt-2 text-xs font-bold text-deen">{t.all}</p>}
    {sel && !allDone && <>
      <p className="mt-2 text-[11px] font-bold leading-5 text-emerald-900">{src === "estate" ? t.rule : t.ruleHeir}</p>
      <div className="mt-2 overflow-x-auto"><table className="w-full border-collapse text-center text-[11px] tabular-nums" dir="ltr"><thead><tr className="bg-white text-slate-500"><th className="border border-slate-200 p-1.5">&nbsp;</th><th className="border border-slate-200 p-1.5">{t.orig} /{T}</th><th className="border border-slate-200 p-1.5">{t.now} /{denom}</th>{distributable > 0 && <th className="border border-slate-200 p-1.5">{t.amount}</th>}</tr></thead>
        <tbody>{rows.map((x) => <tr key={x.key} className="bg-white"><td className="border border-slate-200 p-1.5 font-bold text-slate-700">{heirLabel(x.key)}{x.count > 1 ? ` ×${x.count}` : ""}</td><td className="border border-slate-200 p-1.5">{x.before}</td><td className="border border-slate-200 p-1.5 font-extrabold text-deen">{x.after}{x.count > 1 ? ` (${x.per} each)` : ""}</td>{distributable > 0 && <td className="border border-slate-200 p-1.5">{money(Math.round((estate * x.after) / denom))}</td>}</tr>)}
        <tr className="bg-emerald-50 font-bold"><td className="border border-slate-200 p-1.5">{t.total}</td><td className="border border-slate-200 p-1.5">{T}</td><td className="border border-slate-200 p-1.5">{denom}</td>{distributable > 0 && <td className="border border-slate-200 p-1.5">{money(Math.round(estate))}</td>}</tr></tbody></table></div>
      {src === "estate" && distributable > 0 && <p className="mt-1 text-[10px] text-slate-500">{t.remain}: {money(Math.round(estate))}</p>}
    </>}
    <p className="mt-2 text-[10px] leading-4 text-slate-500">{t.ref}</p>
  </details>;
                                                                                                                                                       }
