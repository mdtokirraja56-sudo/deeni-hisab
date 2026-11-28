// lib/copyMahr.ts
// Mahr text in 4 languages. Source: Muntakhab Fatwe (pp. 28, 30-33, from Fatawa Razaviyya). Nothing else is ruled here.
import type { Lang } from "./heirs";

const en = {
  title: "Mahr", sub: "Minimum mahr (10 dirham) at the silver price on the day of nikah",
  price: "Silver price per gram on the day of nikah", priceHint: "Not today's price. Use the rate of the nikah day.",
  mode: "Mahr was fixed in", rs: "Rupees", g: "Silver (grams)",
  agreedRs: "Mahr fixed (optional)", agreedG: "Silver fixed, grams (optional)",
  min: "Minimum mahr (10 dirham)", buys: "Silver the fixed mahr could buy", value: "Value of the fixed silver",
  reach: "The fixed mahr reached the minimum (10 dirham = 32.6592 g of silver).",
  notReach: "The fixed mahr did not reach the minimum (10 dirham = 32.6592 g of silver). Ask Mufti sahab for the ruling.",
  fatimi: "Mahr-e-Fatimi (400 mithqal)", silver: "silver", gram: "g",
  ashrafi: "Do not fix mahr as a plain \"ashrafi\": ashrafis had different weights. Fix it by weight of gold or silver (tola, masha or gram).",
  src: "Source: Muntakhab Fatwe pp. 28, 30-33 (from Fatawa Razaviyya).", errPrice: "Enter the price."
};
export type CopyMahr = typeof en;

export const copyMahr: Record<Lang, CopyMahr> = {
  en,
  roman: {
    title: "Mahr", sub: "Kam az kam mahr (10 dirham), nikah ke din ki chaandi ki qeemat se",
    price: "Nikah ke din chaandi ki qeemat fi gram", priceHint: "Aaj ki qeemat nahi. Nikah ke din ka bhaav likhein.",
    mode: "Mahr kis cheez mein tay hua", rs: "Rupaye", g: "Chaandi (gram)",
    agreedRs: "Tay shuda mahr (marzi)", agreedG: "Tay shuda chaandi, gram (marzi)",
    min: "Kam az kam mahr (10 dirham)", buys: "Tay shuda mahr se utni chaandi aati thi", value: "Tay shuda chaandi ki qeemat",
    reach: "Tay shuda mahr aqal mahr tak pahunch gaya (10 dirham = 32.6592 gram chaandi).",
    notReach: "Tay shuda mahr aqal mahr (10 dirham = 32.6592 gram chaandi) tak nahi pahuncha. Hukm Mufti sahab se poochein.",
    fatimi: "Mahr-e-Fatimi (400 mithqal)", silver: "chaandi", gram: "g",
    ashrafi: "Mahr sirf \"ashrafi\" na likhein: ashrafiyon ka wazan alag alag tha. Sone ya chaandi ka wazan (tola, masha, gram) tay karein.",
    src: "Hawala: Muntakhab Fatwe safha 28, 30 se 33 (Fatawa Razaviyya se).", errPrice: "Qeemat likhein."
  },
  ur: {
    title: "مہر", sub: "کم از کم مہر (10 درہم)، نکاح کے دن کی چاندی کی قیمت سے",
    price: "نکاح کے دن چاندی کی قیمت فی گرام", priceHint: "آج کی قیمت نہیں۔ نکاح کے دن کا بھاؤ لکھیں۔",
    mode: "مہر کس چیز میں طے ہوا", rs: "روپے", g: "چاندی (گرام)",
    agreedRs: "طے شدہ مہر (اختیاری)", agreedG: "طے شدہ چاندی، گرام (اختیاری)",
    min: "کم از کم مہر (10 درہم)", buys: "طے شدہ مہر سے اتنی چاندی آتی تھی", value: "طے شدہ چاندی کی قیمت",
    reach: "طے شدہ مہر اقل مہر تک پہنچ گیا (10 درہم = 32.6592 گرام چاندی)۔",
    notReach: "طے شدہ مہر اقل مہر (10 درہم = 32.6592 گرام چاندی) تک نہیں پہنچا۔ حکم مفتی صاحب سے پوچھیں۔",
    fatimi: "مہرِ فاطمی (400 مثقال)", silver: "چاندی", gram: "گرام",
    ashrafi: "مہر صرف \"اشرفی\" نہ لکھیں: اشرفیوں کا وزن الگ الگ تھا۔ سونے یا چاندی کا وزن (تولہ، ماشہ، گرام) طے کریں۔",
    src: "حوالہ: منتخب فتوے صفحہ 28، 30 تا 33 (فتاوی رضویہ سے)۔", errPrice: "قیمت لکھیں۔"
  },
  hi: {
    title: "मह्र", sub: "कम से कम मह्र (10 दिरहम), निकाह के दिन की चाँदी की क़ीमत से",
    price: "निकाह के दिन चाँदी की क़ीमत फ़ी ग्राम", priceHint: "आज की क़ीमत नहीं। निकाह के दिन का भाव लिखें।",
    mode: "मह्र किस चीज़ में तय हुआ", rs: "रुपये", g: "चाँदी (ग्राम)",
    agreedRs: "तय किया हुआ मह्र (मर्ज़ी)", agreedG: "तय की हुई चाँदी, ग्राम (मर्ज़ी)",
    min: "कम से कम मह्र (10 दिरहम)", buys: "तय किए हुए मह्र से इतनी चाँदी आती थी", value: "तय की हुई चाँदी की क़ीमत",
    reach: "तय किया हुआ मह्र अक़ल्ल मह्र तक पहुँच गया (10 दिरहम = 32.6592 ग्राम चाँदी)।",
    notReach: "तय किया हुआ मह्र अक़ल्ल मह्र (10 दिरहम = 32.6592 ग्राम चाँदी) तक नहीं पहुँचा। हुक्म मुफ़्ती साहब से पूछें।",
    fatimi: "मह्र-ए-फ़ातिमी (400 मिस्क़ाल)", silver: "चाँदी", gram: "ग्राम",
    ashrafi: "मह्र सिर्फ़ \"अशरफ़ी\" न लिखें: अशरफ़ियों का वज़न अलग-अलग था। सोने या चाँदी का वज़न (तोला, माशा, ग्राम) तय करें।",
    src: "हवाला: मुंतख़ब फ़तवे सफ़्हा 28, 30 से 33 (फ़तावा रज़विय्या से)।", errPrice: "क़ीमत लिखें।"
  }
};
