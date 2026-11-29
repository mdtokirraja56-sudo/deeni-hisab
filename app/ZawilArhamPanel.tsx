"use client";

import type { Lang } from "../lib/heirs";
import { zawilArham, type ZaCase, type ZaCounts } from "../lib/zawilArham";

const TX: Record<Lang, Record<string, string>> = {
  ur: { title: "ذوی الارحام کا حساب", sub: "میت کا کوئی ذوی الفروض یا عصبہ نہیں، اس لیے حنفیہ کے نزدیک ذوی الارحام وارث ہوتے ہیں۔", cls: "صنف", c1: "پہلا صنف: میت کی بیٹیوں کی اولاد", c2: "دوسرا صنف: نانا (جدِ فاسد)", c3: "تیسرا صنف: بھائی بہنوں کی اولاد", c4: "چوتھا صنف: پھوپھی، خالہ، ماموں", parts: "حصے", amount: "رقم", total: "کل", rule1: "حکم: ایک ہی درجے کے نواسے نواسیوں میں مذکر کو مؤنث سے دو گنا ملتا ہے۔ ایک ہی جنس ہو تو برابر۔ (سراجیہ ص ۷۵)", rule2: "حکم: اس صنف میں ایک ہی وارث ہو تو سارا مال اسے ملتا ہے۔ (سراجیہ ص ۸۸–۸۹)", ik: "اس صورت میں اماموں کا اختلاف ہے", han: "امام ابو حنیفہ رحمہ اللہ: صنف کی ترتیب ۱، ۲، ۳، ۴۔ نانا تیسرے صنف سے مقدم۔", sah: "صاحبین (ابو یوسف و محمد رحمہما اللہ): تیسرا صنف نانا (والدہ کے والد) سے مقدم۔", ikref: "حوالہ: سراجیہ ص ۷۲–۷۳۔ اس مسئلے میں دونوں قول الگ دکھائے گئے ہیں، فتویٰ کسی عالم سے پوچھ لیں۔", order: "ترتیب: پہلا صنف، پھر دوسرا، پھر تیسرا، پھر چوتھا۔ (سراجیہ ص ۷۲–۷۳)", spouse: "ذوی الارحام کے ساتھ شوہر یا بیوی ہو تو اس کا حساب ابھی نہیں شامل کیا۔ عالم سے رجوع کریں۔", detail: "اس صورت میں بھائی بہنوں یا پھوپھی خالہ ماموں کی قسم (حقیقی، علاتی، اخیافی) اور ابو یوسف و محمد کے طریقوں کی تفصیل چاہیے، جو ابھی شامل نہیں ہوئی۔ عالم سے رجوع کریں۔" },
  roman: { title: "Zawil-arham ka hisaab", sub: "Mayyit ka koi zawil-furooz ya asaba nahi, isliye Hanafiya ke nazdeek zawil-arham waris hote hain.", cls: "Sinf", c1: "Pehla sinf: mayyit ki betiyon ki aulad", c2: "Doosra sinf: nana (jadd-e-faasid)", c3: "Teesra sinf: bhai behnon ki aulad", c4: "Chautha sinf: phuphi, khala, mamu", parts: "Hisse", amount: "Raqam", total: "Kul", rule1: "Hukm: ek hi darje ke nawase nawasiyon mein muzakkar ko muannas se do guna milta hai. Ek hi jins ho to barabar. (Sirajiya p. 75)", rule2: "Hukm: is sinf mein ek hi waris ho to saara maal use milta hai. (Sirajiya p. 88–89)", ik: "Is surat mein imamon ka ikhtilaf hai", han: "Imam Abu Hanifa (RA): sinf ki tarteeb 1, 2, 3, 4. Nana teesre sinf se muqaddam.", sah: "Sahibain (Abu Yusuf aur Muhammad RA): teesra sinf nana (walida ke walid) se muqaddam.", ikref: "Hawala: Sirajiya p. 72–73. Is masle mein dono qaul alag dikhaye gaye hain, fatwa kisi Aalim se pooch lein.", order: "Tarteeb: pehla sinf, phir doosra, phir teesra, phir chautha. (Sirajiya p. 72–73)", spouse: "Zawil-arham ke saath shohar ya biwi ho to uska hisaab abhi shamil nahi kiya. Aalim se rujoo karein.", detail: "Is surat mein bhai behnon ya phuphi khala mamu ki qism (haqeeqi, alaati, akhyaafi) aur Abu Yusuf o Muhammad ke tareeqon ki tafseel chahiye, jo abhi shamil nahi hui. Aalim se rujoo karein." },
  hi: { title: "ज़विल-अरहाम का हिसाब", sub: "मय्यित का कोई ज़विल-फ़ुरूज़ या असबा नहीं, इसलिए हनफ़िया के नज़दीक ज़विल-अरहाम वारिस होते हैं।", cls: "सिन्फ़", c1: "पहला सिन्फ़: मय्यित की बेटियों की औलाद", c2: "दूसरा सिन्फ़: नाना (जद्द-ए-फ़ासिद)", c3: "तीसरा सिन्फ़: भाई बहनों की औलाद", c4: "चौथा सिन्फ़: बुआ, ख़ाला, मामू", parts: "हिस्से", amount: "रक़म", total: "कुल", rule1: "हुक्म: एक ही दर्जे के नवासे नवासियों में मुज़क्कर को मुअन्नस से दो गुना मिलता है। एक ही जिंस हो तो बराबर। (सिराजिया पृ. 75)", rule2: "हुक्म: इस सिन्फ़ में एक ही वारिस हो तो सारा माल उसे मिलता है। (सिराजिया पृ. 88–89)", ik: "इस सूरत में इमामों का इख़्तिलाफ़ है", han: "इमाम अबू हनीफ़ा (र.अ.): सिन्फ़ की तर्तीब 1, 2, 3, 4। नाना तीसरे सिन्फ़ से मुक़द्दम।", sah: "साहिबैन (अबू यूसुफ़ और मुहम्मद र.अ.): तीसरा सिन्फ़ नाना (वालिदा के वालिद) से मुक़द्दम।", ikref: "हवाला: सिराजिया पृ. 72–73। इस मसले में दोनों क़ौल अलग दिखाए गए हैं, फ़तवा किसी आलिम से पूछ लें।", order: "तर्तीब: पहला सिन्फ़, फिर दूसरा, फिर तीसरा, फिर चौथा। (सिराजिया पृ. 72–73)", spouse: "ज़विल-अरहाम के साथ शौहर या बीवी हो तो उसका हिसाब अभी शामिल नहीं किया। आलिम से रुजू करें।", detail: "इस सूरत में भाई बहनों या बुआ ख़ाला मामू की क़िस्म (हक़ीक़ी, अलाती, अख़याफ़ी) और अबू यूसुफ़ व मुहम्मद के तरीक़ों की तफ़सील चाहिए, जो अभी शामिल नहीं हुई। आलिम से रुजू करें।" },
  en: { title: "Dhawil-arham calculation", sub: "The deceased has no fixed-share heir and no asaba, so in the Hanafi school the distant relatives inherit.", cls: "Class", c1: "Class 1: children of the deceased's daughters", c2: "Class 2: maternal grandfather (false grandfather)", c3: "Class 3: children of brothers and sisters", c4: "Class 4: aunts and uncles", parts: "Parts", amount: "Amount", total: "Total", rule1: "Rule: among grandchildren of the same degree through daughters, the male gets twice the female; equal if all are the same sex. (Sirajiyya p. 75)", rule2: "Rule: a single heir of a class takes everything. (Sirajiyya pp. 88–89)", ik: "The imams differ in this case", han: "Imam Abu Hanifa (RA): order of classes 1, 2, 3, 4; the maternal grandfather comes before class 3.", sah: "The two companions (Abu Yusuf and Muhammad, RA): class 3 comes before the maternal grandfather.", ikref: "Source: Sirajiyya pp. 72–73. Both opinions are shown; ask a scholar for the fatwa.", order: "Order: class 1, then 2, then 3, then 4. (Sirajiyya pp. 72–73)", spouse: "With a spouse and dhawil-arham the calculation is not included yet. Please ask a scholar.", detail: "This case needs the kind of each sibling or aunt/uncle (full, consanguine, uterine) and the Abu Yusuf / Muhammad methods, which are not included yet. Please ask a scholar." }
};

function Table({ c, lang, heirLabel, money, distributable }: { c: ZaCase; lang: Lang; heirLabel: (k: any) => string; money: (n: number) => string; distributable: number }) {
  const t = TX[lang];
  return <div className="overflow-x-auto"><table className="mt-2 w-full border-collapse text-center text-[12px] tabular-nums" dir="ltr">
    <thead><tr className="bg-white text-slate-500"><th className="border border-slate-200 p-1.5">&nbsp;</th><th className="border border-slate-200 p-1.5">{t.parts} /{c.total}</th>{distributable > 0 && <th className="border border-slate-200 p-1.5">{t.amount}</th>}</tr></thead>
    <tbody>{c.rows.map((r) => <tr key={r.key} className="bg-white"><td className="border border-slate-200 p-1.5 font-bold text-slate-700">{heirLabel(r.key)}{r.count > 1 ? ` ×${r.count}` : ""}</td><td className="border border-slate-200 p-1.5 font-extrabold text-deen">{r.parts}{r.count > 1 ? ` (${r.perHeadParts} each)` : ""}</td>{distributable > 0 && <td className="border border-slate-200 p-1.5">{money(Math.round((distributable * r.parts) / c.total))}</td>}</tr>)}</tbody></table></div>;
}

export function ZawilArhamPanel({ lang, heirs, heirLabel, money, distributable, fallback }: { lang: Lang; heirs: any; heirLabel: (k: any) => string; money: (n: number) => string; distributable: number; fallback: string }) {
  const t = TX[lang];
  const counts: ZaCounts = heirs || {};
  const spouses = (heirs?.husband || 0) + (heirs?.wives || 0);
  const r = zawilArham(counts, spouses);
  const clsText = (n: number) => (n === 1 ? t.c1 : n === 2 ? t.c2 : n === 3 ? t.c3 : t.c4);
  if (r.halt || !r.hanifa) {
    const msg = r.halt === "spouse" ? t.spouse : r.halt === "needs_detail" ? t.detail : fallback;
    return <div role="alert" className="mt-5 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-sm font-bold leading-6 text-amber-900" dir={lang === "ur" ? "rtl" : "ltr"}>{msg}</div>;
  }
  return <section className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3" dir={lang === "ur" ? "rtl" : "ltr"}>
    <h3 className="text-sm font-extrabold text-deen">{t.title}</h3>
    <p className="mt-1 text-[11px] leading-5 text-slate-600">{t.sub}</p>
    <p className="mt-1 text-[11px] font-bold leading-5 text-emerald-900">{t.order}</p>
    {r.differ && r.sahibayn ? <>
      <p className="mt-2 rounded-xl bg-amber-50 p-2 text-[11px] font-bold leading-5 text-amber-900">{t.ik}</p>
      <div className="mt-2 rounded-xl border border-slate-200 bg-white p-2"><div className="text-[11px] font-extrabold text-slate-800">{t.han}</div><div className="text-[10px] text-slate-500">{t.cls} {r.hanifa.cls}: {clsText(r.hanifa.cls)}</div><Table c={r.hanifa} lang={lang} heirLabel={heirLabel} money={money} distributable={distributable} /></div>
      <div className="mt-2 rounded-xl border border-slate-200 bg-white p-2"><div className="text-[11px] font-extrabold text-slate-800">{t.sah}</div><div className="text-[10px] text-slate-500">{t.cls} {r.sahibayn.cls}: {clsText(r.sahibayn.cls)}</div><Table c={r.sahibayn} lang={lang} heirLabel={heirLabel} money={money} distributable={distributable} /></div>
      <p className="mt-2 text-[10px] leading-4 text-slate-500">{t.ikref}</p>
    </> : <>
      <div className="mt-2 text-[11px] font-bold text-slate-700">{t.cls} {r.hanifa.cls}: {clsText(r.hanifa.cls)}</div>
      <Table c={r.hanifa} lang={lang} heirLabel={heirLabel} money={money} distributable={distributable} />
      <p className="mt-2 text-[11px] leading-5 text-emerald-900">{r.hanifa.cls === 1 ? t.rule1 : t.rule2}</p>
    </>}
  </section>;
}
