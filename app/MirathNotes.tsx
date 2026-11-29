"use client";

import type { Lang } from "../lib/heirs";

interface Item { h: string; t: string[]; ref: string }
const N: Record<Lang, { title: string; sub: string; items: Item[] }> = {
  ur: { title: "خاص صورتوں کے احکام (کتاب سے)", sub: "یہ احکام ہیں، حساب نہیں۔ جہاں کتاب میں ائمہ کا اختلاف ہے وہاں دونوں قول لکھے ہیں۔", items: [
    { h: "مفقود (لاپتہ شخص)", t: ["اپنے مال میں وہ زندہ مانا جاتا ہے، اس لیے اس کے مال کا کوئی وارث نہیں بنتا اور اس کا مال روک لیا جاتا ہے۔", "دوسرے کے مال میں وہ مردہ مانا جاتا ہے، اس لیے اس کا حصہ روک لیا جاتا ہے (حمل کی طرح، کم والے حصے کے حساب سے)۔", "موت کا حکم: ظاہر الروایہ میں جب اس کے سب ہم عمر مر جائیں۔ مدت میں اختلاف ہے: حسن بن زیاد امام ابو حنیفہ سے ۱۲۰ سال (پیدائش سے)، امام محمد ۱۲۰ سال، امام ابو یوسف ۱۰۵ سال، بعض ۹۰ سال اور کتاب کے مطابق فتویٰ اسی پر ہے۔", "موت کا حکم ہونے پر اس کا مال اس وقت موجود ورثہ کو ملتا ہے، اور دوسرے کے مال میں روکا ہوا حصہ اسی میت کے ورثہ کو لوٹ جاتا ہے۔"], ref: "سراجیہ ص ۱۰۴–۱۰۶" },
    { h: "مرتد", t: ["مرتد کسی کا وارث نہیں بنتا۔ مرتدہ عورت کا سارا مال مسلمان ورثہ کو ملتا ہے (اس میں ہمارے اصحاب کا اختلاف نہیں)۔", "مرد مرتد کا وہ مال جو اسلام کی حالت میں کمایا، مسلمان ورثہ کو ملتا ہے۔", "جو مال ارتداد کی حالت میں کمایا اس میں اختلاف ہے: امام ابو حنیفہ کے نزدیک بیت المال میں، اور صاحبین (ابو یوسف و محمد) کے نزدیک سب کمائی مسلمان ورثہ کو۔", "اگر مرتد دارالحرب جا کر قاضی کے حکم سے ملحق ہو جائے تو وہ مرنے کے حکم میں ہے۔"], ref: "سراجیہ ص ۱۰۶–۱۰۸" },
    { h: "اسیر (قیدی)", t: ["اسیر کا حکم عام مسلمانوں جیسا ہے جب تک وہ اپنا دین نہ چھوڑے۔ دین چھوڑ دے تو مرتد کا حکم ہے۔"], ref: "سراجیہ ص ۱۰۸" },
    { h: "غرقی، حرقی، ہدمی (ایک ساتھ مرنے والے)", t: ["اگر کئی لوگ مر جائیں اور معلوم نہ ہو کہ پہلے کون مرا، تو سب کو ایک ساتھ مرنے والا مانا جاتا ہے۔ ہر ایک کا مال اس کے زندہ ورثہ کو ملتا ہے اور وہ آپس میں ایک دوسرے کے وارث نہیں بنتے۔ یہی مختار ہے۔", "حضرت علی اور ابن مسعود رضی اللہ عنہما سے ایک روایت میں ہے کہ وہ ایک دوسرے کے وارث بنتے ہیں۔"], ref: "سراجیہ ص ۱۰۹" }
  ] },
  roman: { title: "Khaas suraton ke ahkaam (kitab se)", sub: "Ye ahkaam hain, hisaab nahi. Jahan kitab mein aimma ka ikhtilaf hai wahan dono qaul likhe hain.", items: [
    { h: "Mafqud (laapata shakhs)", t: ["Apne maal mein wo zinda mana jata hai, isliye uske maal ka koi waris nahi banta aur uska maal rok liya jata hai.", "Doosre ke maal mein wo murda mana jata hai, isliye uska hissa rok liya jata hai (hamal ki tarah, kam wale hisse ke hisaab se).", "Maut ka hukm: zahir ar-riwaya mein jab uske sab hum-umr mar jayein. Muddat mein ikhtilaf hai: Hasan bin Ziyad Imam Abu Hanifa se 120 saal (paidaish se), Imam Muhammad 120 saal, Imam Abu Yusuf 105 saal, baaz 90 saal aur kitab ke mutabiq fatwa isi par hai.", "Maut ka hukm hone par uska maal us waqt maujood warsa ko milta hai, aur doosre ke maal mein roka hua hissa usi mayyit ke warsa ko laut jata hai."], ref: "Sirajiya p. 104–106" },
    { h: "Murtad", t: ["Murtad kisi ka waris nahi banta. Murtadda aurat ka saara maal Musalman warsa ko milta hai (isme hamare ashaab ka ikhtilaf nahi).", "Murtad mard ka jo maal Islam ki halat mein kamaya, Musalman warsa ko milta hai.", "Jo maal irtidad ki halat mein kamaya usme ikhtilaf hai: Imam Abu Hanifa ke nazdeek bayt-ul-maal mein, aur Sahibain (Abu Yusuf o Muhammad) ke nazdeek sab kamai Musalman warsa ko.", "Agar murtad Darul-harb jakar qazi ke hukm se mil jaye to wo marne ke hukm mein hai."], ref: "Sirajiya p. 106–108" },
    { h: "Asir (qaidi)", t: ["Asir ka hukm aam Musalmanon jaisa hai jab tak wo apna deen na chhode. Deen chhod de to murtad ka hukm hai."], ref: "Sirajiya p. 108" },
    { h: "Gharqa, haraqa, hadma (ek saath marne wale)", t: ["Agar kai log mar jayein aur maloom na ho ke pehle kaun mara, to sab ko ek saath marne wala mana jata hai. Har ek ka maal uske zinda warsa ko milta hai aur wo aapas mein ek doosre ke waris nahi bante. Yahi mukhtar hai.", "Hazrat Ali aur Ibn Mas'ud (RA) se ek riwayat mein hai ke wo ek doosre ke waris bante hain."], ref: "Sirajiya p. 109" }
  ] },
  hi: { title: "ख़ास सूरतों के अहकाम (किताब से)", sub: "ये अहकाम हैं, हिसाब नहीं। जहाँ किताब में अइम्मा का इख़्तिलाफ़ है वहाँ दोनों क़ौल लिखे हैं।", items: [
    { h: "मफ़क़ूद (लापता शख़्स)", t: ["अपने माल में वो ज़िंदा माना जाता है, इसलिए उसके माल का कोई वारिस नहीं बनता और उसका माल रोक लिया जाता है।", "दूसरे के माल में वो मुर्दा माना जाता है, इसलिए उसका हिस्सा रोक लिया जाता है (हमल की तरह, कम वाले हिस्से के हिसाब से)।", "मौत का हुक्म: ज़ाहिरुर-रिवाया में जब उसके सब हमउम्र मर जाएँ। मुद्दत में इख़्तिलाफ़ है: हसन बिन ज़ियाद इमाम अबू हनीफ़ा से 120 साल (पैदाइश से), इमाम मुहम्मद 120 साल, इमाम अबू यूसुफ़ 105 साल, बाज़ 90 साल और किताब के मुताबिक़ फ़तवा इसी पर है।", "मौत का हुक्म होने पर उसका माल उस वक़्त मौजूद वारिसों को मिलता है, और दूसरे के माल में रोका हुआ हिस्सा उसी मय्यित के वारिसों को लौट जाता है।"], ref: "सिराजिया पृ. 104–106" },
    { h: "मुर्तद", t: ["मुर्तद किसी का वारिस नहीं बनता। मुर्तद्दा औरत का सारा माल मुसलमान वारिसों को मिलता है (इसमें हमारे अस्हाब का इख़्तिलाफ़ नहीं)।", "मर्द मुर्तद का जो माल इस्लाम की हालत में कमाया, मुसलमान वारिसों को मिलता है।", "जो माल इरतिदाद की हालत में कमाया उसमें इख़्तिलाफ़ है: इमाम अबू हनीफ़ा के नज़दीक बैतुल-माल में, और साहिबैन (अबू यूसुफ़ व मुहम्मद) के नज़दीक सब कमाई मुसलमान वारिसों को।", "अगर मुर्तद दारुल-हर्ब जाकर क़ाज़ी के हुक्म से मिल जाए तो वो मरने के हुक्म में है।"], ref: "सिराजिया पृ. 106–108" },
    { h: "असीर (क़ैदी)", t: ["असीर का हुक्म आम मुसलमानों जैसा है जब तक वो अपना दीन न छोड़े। दीन छोड़ दे तो मुर्तद का हुक्म है।"], ref: "सिराजिया पृ. 108" },
    { h: "ग़र्क़ा, हर्क़ा, हदमी (एक साथ मरने वाले)", t: ["अगर कई लोग मर जाएँ और मालूम न हो कि पहले कौन मरा, तो सबको एक साथ मरने वाला माना जाता है। हर एक का माल उसके ज़िंदा वारिसों को मिलता है और वो आपस में एक दूसरे के वारिस नहीं बनते। यही मुख़्तार है।", "हज़रत अली और इब्न मसऊद (र.अ.) से एक रिवायत में है कि वो एक दूसरे के वारिस बनते हैं।"], ref: "सिराजिया पृ. 109" }
  ] },
  en: { title: "Rulings for special cases (from the book)", sub: "These are rulings, not calculations. Where the book records a difference between the imams, both opinions are given.", items: [
    { h: "Missing person (mafqud)", t: ["Regarding his own property he is treated as alive, so nobody inherits from him and his property is kept.", "Regarding others' property he is treated as dead, so his share is held back (like pregnancy, on the smaller share).", "Ruling of death: in the apparent narration, when all his peers have died. The period differs: Hasan ibn Ziyad from Abu Hanifa 120 years (from birth), Muhammad 120 years, Abu Yusuf 105 years, some 90 years, and the book says the fatwa is on 90.", "Once he is declared dead, his property goes to the heirs alive at that time; the share held back in another's estate returns to that deceased's heirs."], ref: "Sirajiyya pp. 104–106" },
    { h: "Apostate (murtad)", t: ["An apostate inherits from no one. An apostate woman's whole estate goes to her Muslim heirs (no disagreement among our scholars).", "An apostate man's property earned while Muslim goes to his Muslim heirs.", "What he earned while an apostate is disputed: for Abu Hanifa it goes to the public treasury, for the two companions (Abu Yusuf and Muhammad) everything goes to his Muslim heirs.", "If he joins the abode of war and a judge rules it, he is treated as dead."], ref: "Sirajiyya pp. 106–108" },
    { h: "Prisoner (asir)", t: ["A prisoner is treated like other Muslims as long as he does not leave his religion. If he leaves it, the apostate's ruling applies."], ref: "Sirajiyya p. 108" },
    { h: "Drowned, burnt, crushed together", t: ["If several people die and it is not known who died first, they are treated as having died together. Each one's estate goes to his living heirs and they do not inherit from each other. This is the preferred view.", "From Ali and Ibn Mas'ud (RA) there is a narration that they inherit from one another."], ref: "Sirajiyya p. 109" }
  ] }
};

export function MirathNotes({ lang }: { lang: Lang }) {
  const n = N[lang];
  return <details className="mt-3 rounded-2xl border border-slate-200 bg-slate-50 p-3 print:hidden" dir={lang === "ur" ? "rtl" : "ltr"}>
    <summary className="cursor-pointer text-sm font-extrabold text-slate-800">{n.title}</summary>
    <p className="mt-2 text-[11px] leading-5 text-slate-500">{n.sub}</p>
    <div className="mt-2 space-y-2">
      {n.items.map((it) => <div key={it.h} className="rounded-xl border border-slate-200 bg-white p-2.5">
        <div className="text-xs font-extrabold text-deen">{it.h}</div>
        <ul className="mt-1 list-disc space-y-1 ps-5 text-[11px] leading-5 text-slate-700">{it.t.map((x, i) => <li key={i}>{x}</li>)}</ul>
        <div className="mt-1 text-[10px] text-slate-400">{it.ref}</div>
      </div>)}
    </div>
  </details>;
}
