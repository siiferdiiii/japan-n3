import { JlptQuestion, JlptSectionId } from "@/types/learning";

export const JLPT_N5_SECTIONS: {
  id: JlptSectionId;
  title: string;
  subtitle: string;
  durationSeconds: number;
}[] = [
  {
    id: "mojigoi",
    title: "Sesi 1: Mojigoi",
    subtitle: "Kanji & Kosakata",
    durationSeconds: 5 * 60,
  },
  {
    id: "bunpou_dokkai",
    title: "Sesi 2: Bunpou & Dokkai",
    subtitle: "Tata Bahasa & Pemahaman Bacaan",
    durationSeconds: 7 * 60,
  },
  {
    id: "choukai",
    title: "Sesi 3: Choukai",
    subtitle: "Mendengar (Audio 1x putar)",
    durationSeconds: 5 * 60,
  },
];

export const JLPT_N5_QUESTIONS: JlptQuestion[] = [
  // SESI 1: MOJIGOI (4 soal)
  {
    id: "n5q-1",
    section: "mojigoi",
    promptId: "Bagaimana cara baca kata bergaris bawah?",
    promptSegments: [
      { text: "まいにち " },
      { text: "水" },
      { text: "を のみます。" },
    ],
    options: [
      { id: "a", label: "やま (yama)", isCorrect: false },
      { id: "b", label: "みず (mizu)", isCorrect: true },
      { id: "c", label: "かわ (kawa)", isCorrect: false },
      { id: "d", label: "き (ki)", isCorrect: false },
    ],
    explanation: "Kanji 水 dibaca みず (mizu) yang berarti air.",
  },
  {
    id: "n5q-2",
    section: "mojigoi",
    promptId: "Pilih Kanji yang tepat untuk kata 'にほんじん' (Orang Jepang):",
    options: [
      { id: "a", label: "日本人", isCorrect: true },
      { id: "b", label: "月本人", isCorrect: false },
      { id: "c", label: "日本山", isCorrect: false },
      { id: "d", label: "木本人", isCorrect: false },
    ],
    explanation: "日 (matahari) + 本 (asal) + 人 (orang) = 日本人 (nihonjin).",
  },
  {
    id: "n5q-3",
    section: "mojigoi",
    promptId: "Apa arti kata 'がくせい'?",
    options: [
      { id: "a", label: "Guru", isCorrect: false },
      { id: "b", label: "Stasiun", isCorrect: false },
      { id: "c", label: "Pelajar / Mahasiswa", isCorrect: true },
      { id: "d", label: "Perusahaan", isCorrect: false },
    ],
    explanation: "学生 (gakusei) berarti pelajar atau mahasiswa.",
  },
  {
    id: "n5q-4",
    section: "mojigoi",
    promptId: "Pilih bacaan yang benar untuk '三月':",
    options: [
      { id: "a", label: "みつき", isCorrect: false },
      { id: "b", label: "さんがつ", isCorrect: true },
      { id: "c", label: "さんげつ", isCorrect: false },
      { id: "d", label: "にがつ", isCorrect: false },
    ],
    explanation: "Nama bulan memakai akhiran がつ: 三月 dibaca さんがつ (Maret).",
  },

  // SESI 2: BUNPOU & DOKKAI (4 soal)
  {
    id: "n5q-5",
    section: "bunpou_dokkai",
    promptId: "Pilih partikel yang tepat: 'きょうは でんしゃ ____ かいしゃへ いきます。'",
    options: [
      { id: "a", label: "を", isCorrect: false },
      { id: "b", label: "で", isCorrect: true },
      { id: "c", label: "は", isCorrect: false },
      { id: "d", label: "か", isCorrect: false },
    ],
    explanation: "Partikel で menunjukkan alat transportasi (でんしゃで = naik kereta).",
  },
  {
    id: "n5q-6",
    section: "bunpou_dokkai",
    promptId: "Lengkapi kalimat: 'きのう ともだちと パンを ____。'",
    options: [
      { id: "a", label: "たべます", isCorrect: false },
      { id: "b", label: "たべました", isCorrect: true },
      { id: "c", label: "たべません", isCorrect: false },
      { id: "d", label: "たべて", isCorrect: false },
    ],
    explanation: "Karena ada keterangan waktu lampau 'きのう' (kemarin), gunakan 〜ました.",
  },
  {
    id: "n5q-7",
    section: "bunpou_dokkai",
    passageSegments: [
      { text: "わたしは " },
      { text: "田中", reading: "たなか" },
      { text: "です。" },
      { text: "毎日", reading: "まいにち" },
      { text: " " },
      { text: "朝", reading: "あさ" },
      { text: " コーヒーを " },
      { text: "飲", reading: "の" },
      { text: "みます。それから " },
      { text: "電車", reading: "でんしゃ" },
      { text: "で " },
      { text: "大学", reading: "だいがく" },
      { text: "へ " },
      { text: "行", reading: "い" },
      { text: "きます。" },
    ],
    promptId: "Berdasarkan bacaan di atas, naik apakah Tanaka pergi ke universitas?",
    options: [
      { id: "a", label: "Jalan kaki", isCorrect: false },
      { id: "b", label: "Kereta listrik (電車)", isCorrect: true },
      { id: "c", label: "Bus", isCorrect: false },
      { id: "d", label: "Sepeda", isCorrect: false },
    ],
    explanation: "Di kalimat terakhir tertulis: 電車で大学へ行きます (pergi ke universitas naik kereta).",
  },
  {
    id: "n5q-8",
    section: "bunpou_dokkai",
    promptId: "Manakah kalimat permintaan sopan yang benar untuk 'Tolong lihat buku ini'?",
    options: [
      { id: "a", label: "この ほんを みてください。", isCorrect: true },
      { id: "b", label: "この ほんを みますください。", isCorrect: false },
      { id: "c", label: "この ほんは みるください。", isCorrect: false },
      { id: "d", label: "この ほんに みてです。", isCorrect: false },
    ],
    explanation: "Permintaan sopan memakai pola [Kata Kerja Bentuk-て] + ください (みてください).",
  },

  // SESI 3: CHOUKAI (4 soal, audio 1x putar di mode simulasi)
  {
    id: "n5q-9",
    section: "choukai",
    audioText: "すみません、えきは どこですか。",
    promptId: "Dengarkan audio (putar maks. 1x). Apa yang sedang ditanyakan pembicara?",
    options: [
      { id: "a", label: "Menanyakan harga tiket kereta", isCorrect: false },
      { id: "b", label: "Menanyakan lokasi stasiun", isCorrect: true },
      { id: "c", label: "Memesan kopi di stasiun", isCorrect: false },
      { id: "d", label: "Menanyakan jam keberangkatan", isCorrect: false },
    ],
    explanation: "Audio mengucapkan: 'Sumimasen, eki wa doko desu ka' (Permisi, stasiun di mana?).",
  },
  {
    id: "n5q-10",
    section: "choukai",
    audioText: "きのう ほんを さんさつ かいました。",
    promptId: "Dengarkan audio. Benda apa yang dibeli kemarin?",
    options: [
      { id: "a", label: "Kopi", isCorrect: false },
      { id: "b", label: "Tiket kereta", isCorrect: false },
      { id: "c", label: "Buku", isCorrect: true },
      { id: "d", label: "Roti", isCorrect: false },
    ],
    explanation: "Audio mengucapkan: 'Kinou hon o sansatsu kaimashita' (Kemarin membeli 3 buku).",
  },
  {
    id: "n5q-11",
    section: "choukai",
    audioText: "あしたは にちようびですから、だいがくへ いきません。",
    promptId: "Dengarkan audio. Mengapa pembicara tidak pergi ke universitas besok?",
    options: [
      { id: "a", label: "Karena besok hari Minggu", isCorrect: true },
      { id: "b", label: "Karena keretanya libur", isCorrect: false },
      { id: "c", label: "Karena sedang sakit", isCorrect: false },
      { id: "d", label: "Karena hujan deras", isCorrect: false },
    ],
    explanation: "Audio mengucapkan: 'Ashita wa nichiyoubi desu kara, daigaku e ikimasen' (Karena besok hari Minggu...).",
  },
  {
    id: "n5q-12",
    section: "choukai",
    audioText: "すみません、つめたい みずを ひとつ ください。",
    promptId: "Dengarkan audio. Apa yang dipesan oleh pembicara?",
    options: [
      { id: "a", label: "Satu kopi panas", isCorrect: false },
      { id: "b", label: "Dua roti manis", isCorrect: false },
      { id: "c", label: "Satu air dingin", isCorrect: true },
      { id: "d", label: "Tiga tiket kereta", isCorrect: false },
    ],
    explanation: "Audio mengucapkan: 'Tsumetai mizu o hitotsu kudasai' (Tolong satu air dingin).",
  },
];
