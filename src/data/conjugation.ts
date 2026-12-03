export type ConjugationFormKey = "dict" | "masu" | "te" | "ta" | "nai" | "potential";

export interface ConjugationFormEntry {
  key: ConjugationFormKey;
  label: string;
  stem: string;
  changedSuffix: string;
  reading: string;
  meaningId: string;
  ruleNote: string;
}

export interface ConjugationWordGroup {
  id: string;
  groupLabel: string;
  baseWord: string;
  reading: string;
  meaningId: string;
  forms: ConjugationFormEntry[];
}

export const CONJUGATION_WORDS: ConjugationWordGroup[] = [
  {
    id: "conj-nomu",
    groupLabel: "Kata Kerja Gol. 1 (Akhiran -む)",
    baseWord: "飲む",
    reading: "のむ",
    meaningId: "Minum",
    forms: [
      { key: "dict", label: "Kamus", stem: "飲", changedSuffix: "む", reading: "のむ", meaningId: "Minum (kasual/kamus)", ruleNote: "Bentuk dasar di kamus berakhiran bunyi vokal -u." },
      { key: "masu", label: "ます", stem: "飲", changedSuffix: "みます", reading: "のみます", meaningId: "Minum (sopan)", ruleNote: "Ubah akhiran -u menjadi -i (む → み) + ます." },
      { key: "te", label: "て", stem: "飲", changedSuffix: "んで", reading: "んで → のんで", meaningId: "Minum (sambung/tolong)", ruleNote: "Akhiran む・ぶ・ぬ berubah menjadi んで (て-form)." },
      { key: "ta", label: "た", stem: "飲", changedSuffix: "んだ", reading: "のんだ", meaningId: "Sudah minum (kasual)", ruleNote: "Sama persis dengan bentuk-て, ganti で menjadi だ." },
      { key: "nai", label: "ない", stem: "飲", changedSuffix: "まない", reading: "のまない", meaningId: "Tidak minum (kasual)", ruleNote: "Ubah akhiran -u menjadi -a (む → ま) + ない." },
      { key: "potential", label: "可能 (Bisa)", stem: "飲", changedSuffix: "める", reading: "のめる", meaningId: "Bisa minum", ruleNote: "Ubah akhiran -u menjadi -e (む → め) + る." },
    ],
  },
  {
    id: "conj-kaku",
    groupLabel: "Kata Kerja Gol. 1 (Akhiran -く)",
    baseWord: "書く",
    reading: "かく",
    meaningId: "Menulis",
    forms: [
      { key: "dict", label: "Kamus", stem: "書", changedSuffix: "く", reading: "かく", meaningId: "Menulis (kamus)", ruleNote: "Akhiran bunyi -ku." },
      { key: "masu", label: "ます", stem: "書", changedSuffix: "きます", reading: "かきます", meaningId: "Menulis (sopan)", ruleNote: "く → き + ます." },
      { key: "te", label: "て", stem: "書", changedSuffix: "いて", reading: "かいて", meaningId: "Menulis (sambung)", ruleNote: "Akhiran く berubah menjadi いて (kecuali 行く → いって)." },
      { key: "ta", label: "た", stem: "書", changedSuffix: "いた", reading: "かいた", meaningId: "Sudah menulis (kasual)", ruleNote: "Ganti て menjadi た → かいた." },
      { key: "nai", label: "ない", stem: "書", changedSuffix: "かない", reading: "かかない", meaningId: "Tidak menulis (kasual)", ruleNote: "く → か + ない." },
      { key: "potential", label: "可能 (Bisa)", stem: "書", changedSuffix: "ける", reading: "かける", meaningId: "Bisa menulis", ruleNote: "く → け + る." },
    ],
  },
  {
    id: "conj-taberu",
    groupLabel: "Kata Kerja Gol. 2 (Ichidan -る)",
    baseWord: "食べる",
    reading: "たべる",
    meaningId: "Makan",
    forms: [
      { key: "dict", label: "Kamus", stem: "食べ", changedSuffix: "る", reading: "たべる", meaningId: "Makan (kamus)", ruleNote: "Golongan 2 paling mudah: cukup buang akhiran る!" },
      { key: "masu", label: "ます", stem: "食べ", changedSuffix: "ます", reading: "たべます", meaningId: "Makan (sopan)", ruleNote: "Buang る, tempel langsung ます." },
      { key: "te", label: "て", stem: "食べ", changedSuffix: "て", reading: "たべて", meaningId: "Makan (sambung)", ruleNote: "Buang る, tempel langsung て." },
      { key: "ta", label: "た", stem: "食べ", changedSuffix: "た", reading: "たべた", meaningId: "Sudah makan (kasual)", ruleNote: "Buang る, tempel langsung た." },
      { key: "nai", label: "ない", stem: "食べ", changedSuffix: "ない", reading: "たべない", meaningId: "Tidak makan (kasual)", ruleNote: "Buang る, tempel langsung ない." },
      { key: "potential", label: "可能 (Bisa)", stem: "食べ", changedSuffix: "られる", reading: "たべられる", meaningId: "Bisa makan", ruleNote: "Buang る, tempel られる." },
    ],
  },
  {
    id: "conj-suru",
    groupLabel: "Kata Kerja Gol. 3 (Irregular する)",
    baseWord: "する",
    reading: "する",
    meaningId: "Melakukan",
    forms: [
      { key: "dict", label: "Kamus", stem: "", changedSuffix: "する", reading: "する", meaningId: "Melakukan (kamus)", ruleNote: "Kata kerja tak beraturan — hafalkan polanya karena sering dipakai (べんきょうする, うんてんする)." },
      { key: "masu", label: "ます", stem: "", changedSuffix: "します", reading: "します", meaningId: "Melakukan (sopan)", ruleNote: "する → します." },
      { key: "te", label: "て", stem: "", changedSuffix: "して", reading: "して", meaningId: "Melakukan (sambung)", ruleNote: "する → して." },
      { key: "ta", label: "た", stem: "", changedSuffix: "した", reading: "した", meaningId: "Sudah melakukan", ruleNote: "する → した." },
      { key: "nai", label: "ない", stem: "", changedSuffix: "しない", reading: "しない", meaningId: "Tidak melakukan", ruleNote: "する → しない." },
      { key: "potential", label: "可能 (Bisa)", stem: "", changedSuffix: "できる", reading: "できる", meaningId: "Bisa melakukan", ruleNote: "Bentuk potensial する berubah total menjadi できる." },
    ],
  },
  {
    id: "conj-takai",
    groupLabel: "Kata Sifat -い (Adjektiva-I)",
    baseWord: "高い",
    reading: "たかい",
    meaningId: "Mahal / Tinggi",
    forms: [
      { key: "dict", label: "Kini", stem: "高", changedSuffix: "い", reading: "たかい", meaningId: "Mahal / Tinggi", ruleNote: "Akhiran い tetap dipertahankan untuk pernyataan sekarang." },
      { key: "masu", label: "Sopan", stem: "高", changedSuffix: "いです", reading: "たかいです", meaningId: "Mahal (sopan)", ruleNote: "Cukup tambah です setelah い." },
      { key: "te", label: "て", stem: "高", changedSuffix: "くて", reading: "たかくて", meaningId: "Mahal dan...", ruleNote: "Ganti い menjadi くて untuk menyambung dua sifat." },
      { key: "ta", label: "Lampau", stem: "高", changedSuffix: "かった", reading: "たかかった", meaningId: "Dulu mahal", ruleNote: "Ganti い menjadi かった." },
      { key: "nai", label: "Negatif", stem: "高", changedSuffix: "くない", reading: "たかくない", meaningId: "Tidak mahal", ruleNote: "Ganti い menjadi くない (sopan: くありません)." },
      { key: "potential", label: "Menjadi", stem: "高", changedSuffix: "くなる", reading: "たかくなる", meaningId: "Menjadi mahal", ruleNote: "Ganti い menjadi く + なる." },
    ],
  },
];

export interface ConjugationDrillQuestion {
  id: string;
  baseJp: string;
  reading: string;
  meaningId: string;
  targetFormLabel: string;
  promptId: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const CONJUGATION_DRILLS: ConjugationDrillQuestion[] = [
  {
    id: "cd-1",
    baseJp: "待ちます (待つ)",
    reading: "まつ",
    meaningId: "Menunggu",
    targetFormLabel: "Bentuk-て",
    promptId: "Ubah '待つ' (matsu) menjadi Bentuk-て (untuk 'Tolong tunggu'):",
    options: [
      { id: "a", label: "まって", isCorrect: true, explanation: "Tepat! Akhiran う・つ・る berubah menjadi って (まって)." },
      { id: "b", label: "まちて", isCorrect: false, explanation: "つ di Gol. 1 tidak memakai -ちて, melainkan -って." },
      { id: "c", label: "まんで", isCorrect: false, explanation: "Akhiran -んで hanya untuk む・ぶ・ぬ." },
    ],
  },
  {
    id: "cd-2",
    baseJp: "行きます (行く)",
    reading: "いく",
    meaningId: "Pergi",
    targetFormLabel: "Bentuk-て (Pengecualian)",
    promptId: "Ubah '行く' (iku) menjadi Bentuk-て:",
    options: [
      { id: "a", label: "いいて", isCorrect: false, explanation: "行く adalah pengecualian Gol. 1 — tidak berubah jadi いいて." },
      { id: "b", label: "いって", isCorrect: true, explanation: "Benar! 行く adalah pengecualian wajib hafal: 行く → いって." },
      { id: "c", label: "いきて", isCorrect: false, explanation: "Tidak memakai akar -き untuk bentuk-て." },
    ],
  },
  {
    id: "cd-3",
    baseJp: "話します (話す)",
    reading: "はなす",
    meaningId: "Berbicara",
    targetFormLabel: "Bentuk-ない",
    promptId: "Ubah '話す' (hanasu) menjadi Bentuk-ない (Tidak bicara):",
    options: [
      { id: "a", label: "はなさない", isCorrect: true, explanation: "Betul! す → さ + ない = はなさない." },
      { id: "b", label: "はなしない", isCorrect: false, explanation: "し dipakai untuk ます (はなします), sedangkan ない memakai vokal -a (さ)." },
      { id: "c", label: "はなすない", isCorrect: false, explanation: "Bentuk kamus + ない bukan negatif biasa, melainkan larangan kasar." },
    ],
  },
  {
    id: "cd-4",
    baseJp: "来ます (来る)",
    reading: "くる",
    meaningId: "Datang",
    targetFormLabel: "Bentuk-ない (Irregular)",
    promptId: "Ubah '来る' (kuru — Gol. 3) menjadi Bentuk-ない:",
    options: [
      { id: "a", label: "きない", isCorrect: false, explanation: "Hati-hati! Cara baca akar 来る berubah saat menjadi ない." },
      { id: "b", label: "こない", isCorrect: true, explanation: "Tepat! 来る (kuru) → きます (ます) → こない (ない)!" },
      { id: "c", label: "くらない", isCorrect: false, explanation: "来る bukan Gol. 1, tidak menjadi くらない." },
    ],
  },
  {
    id: "cd-5",
    baseJp: "見ます (見る)",
    reading: "みる",
    meaningId: "Melihat",
    targetFormLabel: "Bentuk Lampau (た)",
    promptId: "Ubah '見る' (miru — Gol. 2) menjadi Bentuk-た (Sudah melihat):",
    options: [
      { id: "a", label: "みった", isCorrect: false, explanation: "みる adalah Gol. 2 (Ichidan), cukup buang る dan tambah た." },
      { id: "b", label: "みた", isCorrect: true, explanation: "Benar! Gol. 2 tinggal buang る → み + た = みた." },
      { id: "c", label: "みいた", isCorrect: false, explanation: "Tidak ada sisipan い pada Gol. 2." },
    ],
  },
  {
    id: "cd-6",
    baseJp: "泳ぎます (泳ぐ)",
    reading: "およぐ",
    meaningId: "Berenang",
    targetFormLabel: "Bentuk-て (Akhiran -ぐ)",
    promptId: "Ubah '泳ぐ' (oyogu) menjadi Bentuk-て:",
    options: [
      { id: "a", label: "およいて", isCorrect: false, explanation: "Akhiran -ぐ memakai dakuten pada akhirnya (いで), bukan いて." },
      { id: "b", label: "およいで", isCorrect: true, explanation: "Tepat! く → いて, sedangkan ぐ → いで (およいで)." },
      { id: "c", label: "およんで", isCorrect: false, explanation: "-んで hanya untuk む・ぶ・ぬ." },
    ],
  },
  {
    id: "cd-7",
    baseJp: "寒い",
    reading: "さむい",
    meaningId: "Dingin (cuaca)",
    targetFormLabel: "Lampau Kata Sifat -い",
    promptId: "Ubah '寒い' menjadi bentuk lampau kasual ('Kemarin dingin'):",
    options: [
      { id: "a", label: "さむかった", isCorrect: true, explanation: "Benar! Untuk kata sifat -い, ganti い → かった." },
      { id: "b", label: "さむいでした", isCorrect: false, explanation: "Lampau kata sifat -い tidak memakai いでした." },
      { id: "c", label: "さむくた", isCorrect: false, explanation: "く dipakai untuk negatif (くない) atau bentuk-て (くて)." },
    ],
  },
  {
    id: "cd-8",
    baseJp: "静か (な)",
    reading: "しずか",
    meaningId: "Tenang / Sepi",
    targetFormLabel: "Negatif Kata Sifat -な",
    promptId: "Ubah '静か' menjadi negatif sopan ('Tidak sepi'):",
    options: [
      { id: "a", label: "しずかくないです", isCorrect: false, explanation: "静か adalah kata sifat -な, tidak berubah seperti kata sifat -い (くない)." },
      { id: "b", label: "しずかではありません", isCorrect: true, explanation: "Tepat! Kata sifat -な mengikuti aturan kata benda: + ではありません / じゃありません." },
      { id: "c", label: "しずかかった", isCorrect: false, explanation: "-かった hanya untuk kata sifat -い." },
    ],
  },
];
