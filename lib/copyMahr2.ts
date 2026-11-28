// lib/copyMahr2.ts
// Extra Mahr text (4 languages). Source: Bahar-e-Shariat Hissa 7 (mehr ka bayan), masail 1, 2, 8, 12, 14, 15.
// Where Bahar-e-Shariat and Muntakhab Fatwe differ, Muntakhab Fatwe is followed.
import type { Lang } from "./heirs";

const en = {
  fixedQ: "Was a mahr fixed at the nikah?", yes: "Yes", no: "No",
  sit: "Situation", sitFull: "Wati or khalwat-e-sahiha happened, or one of them died", sitTalaq: "Talaq before wati and khalwat",
  inc: "Increase in mahr, accepted in the same majlis (optional)", misl: "Mahr-e-misl, if known (optional)",
  paid: "Already paid (optional)", forgiven: "Forgiven by the wife (optional)",
  due: "Mahr due", balance: "Still to be paid", refund: "To be returned to the husband", joda: "A joda (set of clothes)",
  nFull: "After wati, khalwat-e-sahiha or the death of either, the full mahr is due (Bahar-e-Shariat, masla 2).",
  nHalf: "Talaq before wati and khalwat: half of the fixed mahr is due; no half of any increase (masla 2, 14).",
  nInc: "An increase is valid when it is accepted in the same majlis (masla 12).",
  nMin: "The fixed mahr was below 10 dirham, so 10 dirham is due (masla 1). Half of it is taken for talaq before khalwat; confirm this with Mufti sahab.",
  nMisl: "No mahr fixed: after wati, khalwat or death the mahr-e-misl is due (masla 8). It is set from women of the wife's father's family (masla 27 to 30), so the app does not work it out. Enter it if you know it.",
  nJoda: "No mahr fixed and talaq before khalwat: a joda is due, not a sum (masla 8). Ask Mufti sahab for its measure.",
  nRefund: "If more than half was already paid, the extra goes back to the husband (masla 2).",
  nForgive: "A wife may forgive all or part of the mahr, if the husband does not refuse (masla 15).",
  nDiff: "Bahar-e-Shariat gives 10 dirham as 30.618 g; here Muntakhab Fatwe's 32.6592 g is used.",
  src2: "Rulings: Bahar-e-Shariat Hissa 7. Where the books differ: Muntakhab Fatwe."
};
export type CopyMahr2 = typeof en;

export const copyMahr2: Record<Lang, CopyMahr2> = {
  en,
  roman: {
    fixedQ: "Kya nikah mein mahr tay hua tha?", yes: "Haan", no: "Nahi",
    sit: "Surat-e-haal", sitFull: "Wati ya khalwat-e-sahiha hui, ya dono mein se kisi ki maut ho gayi", sitTalaq: "Wati aur khalwat se pehle talaq ho gayi",
    inc: "Mahr barhaya gaya, usi majlis mein qubool hua (marzi)", misl: "Mahr-e-misl, agar maloom ho (marzi)",
    paid: "Ab tak ada kiya (marzi)", forgiven: "Aurat ne maaf kiya (marzi)",
    due: "Wajib mahr", balance: "Abhi dena baqi hai", refund: "Shohar ko wapas milega", joda: "Ek joda (kapde)",
    nFull: "Wati, khalwat-e-sahiha ya kisi ki maut ke baad poora mahr wajib hai (Bahar-e-Shariat, masla 2).",
    nHalf: "Wati aur khalwat se pehle talaq par tay shuda mahr ka aadha wajib hai. Barhotri ka aadha nahi (masla 2, 14).",
    nInc: "Barhotri tab durust hai jab usi majlis mein qubool ho jaye (masla 12).",
    nMin: "Tay shuda mahr 10 dirham se kam tha, isliye 10 dirham wajib hain (masla 1). Khalwat se pehle talaq par uska aadha liya hai, ye Mufti sahab se confirm kar lein.",
    nMisl: "Mahr tay nahi hua: wati, khalwat ya maut ke baad mahr-e-misl wajib hai (masla 8). Wo aurat ke baap ke khandaan ki aurton se tay hota hai (masla 27 se 30), isliye app khud nahi nikalta. Maloom ho to likh dein.",
    nJoda: "Mahr tay nahi hua aur khalwat se pehle talaq hui: ek joda wajib hai, raqam nahi (masla 8). Uski miqdar Mufti sahab se poochein.",
    nRefund: "Aadhe se zyada pehle de diya tha to baqi shohar ko wapas milega (masla 2).",
    nForgive: "Aurat poora ya kuch mahr maaf kar sakti hai, agar shohar inkar na kare (masla 15).",
    nDiff: "Bahar-e-Shariat mein 10 dirham 30.618 g likha hai; yahan Muntakhab Fatwe ka 32.6592 g liya hai.",
    src2: "Masail: Bahar-e-Shariat Hissa 7. Jahan kitabon mein farq ho wahan Muntakhab Fatwe."
  },
  ur: {
    fixedQ: "کیا نکاح میں مہر طے ہوا تھا؟", yes: "ہاں", no: "نہیں",
    sit: "صورتِ حال", sitFull: "وطی یا خلوتِ صحیحہ ہوئی، یا دونوں میں سے کسی کی موت ہو گئی", sitTalaq: "وطی اور خلوت سے پہلے طلاق ہو گئی",
    inc: "مہر بڑھایا گیا، اسی مجلس میں قبول ہوا (اختیاری)", misl: "مہرِ مثل، اگر معلوم ہو (اختیاری)",
    paid: "اب تک ادا کیا (اختیاری)", forgiven: "عورت نے معاف کیا (اختیاری)",
    due: "واجب مہر", balance: "ابھی دینا باقی ہے", refund: "شوہر کو واپس ملے گا", joda: "ایک جوڑا (کپڑے)",
    nFull: "وطی، خلوتِ صحیحہ یا کسی کی موت کے بعد پورا مہر واجب ہے (بہارِ شریعت، مسئلہ 2)۔",
    nHalf: "وطی اور خلوت سے پہلے طلاق پر طے شدہ مہر کا نصف واجب ہے۔ بڑھوتری کا نصف نہیں (مسئلہ 2، 14)۔",
    nInc: "بڑھوتری تب درست ہے جب اسی مجلس میں قبول ہو جائے (مسئلہ 12)۔",
    nMin: "طے شدہ مہر 10 درہم سے کم تھا، اس لیے 10 درہم واجب ہیں (مسئلہ 1)۔ خلوت سے پہلے طلاق پر اس کا نصف لیا ہے، یہ مفتی صاحب سے تصدیق کر لیں۔",
    nMisl: "مہر طے نہیں ہوا: وطی، خلوت یا موت کے بعد مہرِ مثل واجب ہے (مسئلہ 8)۔ وہ عورت کے باپ کے خاندان کی عورتوں سے طے ہوتا ہے (مسئلہ 27 تا 30)، اس لیے ایپ خود نہیں نکالتا۔ معلوم ہو تو لکھ دیں۔",
    nJoda: "مہر طے نہیں ہوا اور خلوت سے پہلے طلاق ہوئی: ایک جوڑا واجب ہے، رقم نہیں (مسئلہ 8)۔ اس کی مقدار مفتی صاحب سے پوچھیں۔",
    nRefund: "آدھے سے زیادہ پہلے دے دیا تھا تو باقی شوہر کو واپس ملے گا (مسئلہ 2)۔",
    nForgive: "عورت پورا یا کچھ مہر معاف کر سکتی ہے، اگر شوہر انکار نہ کرے (مسئلہ 15)۔",
    nDiff: "بہارِ شریعت میں 10 درہم 30.618 گرام لکھا ہے؛ یہاں منتخب فتوے کا 32.6592 گرام لیا ہے۔",
    src2: "مسائل: بہارِ شریعت حصہ 7۔ جہاں کتابوں میں فرق ہو وہاں منتخب فتوے۔"
  },
  hi: {
    fixedQ: "क्या निकाह में मह्र तय हुआ था?", yes: "हाँ", no: "नहीं",
    sit: "सूरत-ए-हाल", sitFull: "वती या ख़ल्वत-ए-सहीहा हुई, या दोनों में से किसी की मौत हो गई", sitTalaq: "वती और ख़ल्वत से पहले तलाक़ हो गई",
    inc: "मह्र बढ़ाया गया, उसी मजलिस में क़बूल हुआ (मर्ज़ी)", misl: "मह्र-ए-मिस्ल, अगर मालूम हो (मर्ज़ी)",
    paid: "अब तक अदा किया (मर्ज़ी)", forgiven: "औरत ने माफ़ किया (मर्ज़ी)",
    due: "वाजिब मह्र", balance: "अभी देना बाक़ी है", refund: "शौहर को वापस मिलेगा", joda: "एक जोड़ा (कपड़े)",
    nFull: "वती, ख़ल्वत-ए-सहीहा या किसी की मौत के बाद पूरा मह्र वाजिब है (बहार-ए-शरीअत, मसला 2)।",
    nHalf: "वती और ख़ल्वत से पहले तलाक़ पर तय किए हुए मह्र का आधा वाजिब है। बढ़ोतरी का आधा नहीं (मसला 2, 14)।",
    nInc: "बढ़ोतरी तब दुरुस्त है जब उसी मजलिस में क़बूल हो जाए (मसला 12)।",
    nMin: "तय किया हुआ मह्र 10 दिरहम से कम था, इसलिए 10 दिरहम वाजिब हैं (मसला 1)। ख़ल्वत से पहले तलाक़ पर उसका आधा लिया है, यह मुफ़्ती साहब से तस्दीक़ कर लें।",
    nMisl: "मह्र तय नहीं हुआ: वती, ख़ल्वत या मौत के बाद मह्र-ए-मिस्ल वाजिब है (मसला 8)। वह औरत के बाप के ख़ानदान की औरतों से तय होता है (मसला 27 से 30), इसलिए ऐप ख़ुद नहीं निकालता। मालूम हो तो लिख दें।",
    nJoda: "मह्र तय नहीं हुआ और ख़ल्वत से पहले तलाक़ हुई: एक जोड़ा वाजिब है, रक़म नहीं (मसला 8)। उसकी मिक़दार मुफ़्ती साहब से पूछें।",
    nRefund: "आधे से ज़्यादा पहले दे दिया था तो बाक़ी शौहर को वापस मिलेगा (मसला 2)।",
    nForgive: "औरत पूरा या कुछ मह्र माफ़ कर सकती है, अगर शौहर इनकार न करे (मसला 15)।",
    nDiff: "बहार-ए-शरीअत में 10 दिरहम 30.618 ग्राम लिखा है; यहाँ मुंतख़ब फ़तवे का 32.6592 ग्राम लिया है।",
    src2: "मसाइल: बहार-ए-शरीअत हिस्सा 7। जहाँ किताबों में फ़र्क़ हो वहाँ मुंतख़ब फ़तवे।"
  }
};
