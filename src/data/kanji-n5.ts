import { KanjiN5Item } from "@/types/learning";

export const KANJI_N5_DATA: KanjiN5Item[] = [
  // ANGKA & WAKTU
  {
    id: "n5-ichi",
    char: "一",
    meaningId: "Satu",
    onyomi: "イチ / イツ",
    kunyomi: "ひと(つ)",
    group: "Angka & Waktu",
    compositionType: "pictograph",
    radicals: [{ symbol: "一", nameId: "Satu garis mendatar", role: "pictograph" }],
    mnemonic: "Satu garis lurus mendatar melambangkan angka satu.",
    examples: [
      { word: "一つ", reading: "ひとつ", meaning: "Satu buah" },
      { word: "一月", reading: "いちがつ", meaning: "Bulan Januari" },
    ],
    strokes: [
      {
        d: "M 16 50 L 84 50",
        points: [
          { x: 16, y: 50 },
          { x: 50, y: 50 },
          { x: 84, y: 50 },
        ],
      },
    ],
  },
  {
    id: "n5-ni",
    char: "二",
    meaningId: "Dua",
    onyomi: "ニ",
    kunyomi: "ふた(つ)",
    group: "Angka & Waktu",
    compositionType: "pictograph",
    radicals: [{ symbol: "二", nameId: "Dua garis sejajar", role: "pictograph" }],
    mnemonic: "Dua garis mendatar: garis atas lebih pendek, garis bawah lebih panjang.",
    examples: [
      { word: "二つ", reading: "ふたつ", meaning: "Dua buah" },
      { word: "二月", reading: "にがつ", meaning: "Bulan Februari" },
    ],
    strokes: [
      {
        d: "M 26 36 L 74 36",
        points: [
          { x: 26, y: 36 },
          { x: 50, y: 36 },
          { x: 74, y: 36 },
        ],
      },
      {
        d: "M 16 68 L 84 68",
        points: [
          { x: 16, y: 68 },
          { x: 50, y: 68 },
          { x: 84, y: 68 },
        ],
      },
    ],
  },
  {
    id: "n5-san",
    char: "三",
    meaningId: "Tiga",
    onyomi: "サン",
    kunyomi: "みっ(つ)",
    group: "Angka & Waktu",
    compositionType: "kaii",
    radicals: [
      { symbol: "一", nameId: "Langit (atas)", role: "semantic" },
      { symbol: "二", nameId: "Manusia & Bumi", role: "semantic" },
    ],
    mnemonic: "Tiga garis bertingkat: langit, manusia di tengah, dan bumi di bawah.",
    examples: [
      { word: "三つ", reading: "みっつ", meaning: "Tiga buah" },
      { word: "三月", reading: "さんがつ", meaning: "Bulan Maret" },
    ],
    strokes: [
      {
        d: "M 24 28 L 76 28",
        points: [
          { x: 24, y: 28 },
          { x: 50, y: 28 },
          { x: 76, y: 28 },
        ],
      },
      {
        d: "M 28 50 L 72 50",
        points: [
          { x: 28, y: 50 },
          { x: 50, y: 50 },
          { x: 72, y: 50 },
        ],
      },
      {
        d: "M 16 74 L 84 74",
        points: [
          { x: 16, y: 74 },
          { x: 50, y: 74 },
          { x: 84, y: 74 },
        ],
      },
    ],
  },
  {
    id: "n5-nichi",
    char: "日",
    meaningId: "Hari / Matahari",
    onyomi: "ニチ / ジツ",
    kunyomi: "ひ / か",
    group: "Angka & Waktu",
    compositionType: "pictograph",
    radicals: [{ symbol: "日", nameId: "Matahari", role: "pictograph" }],
    mnemonic: "Bentuk kotak matahari yang disederhanakan dengan garis tengah.",
    examples: [
      { word: "日本", reading: "にほん", meaning: "Jepang" },
      { word: "毎日", reading: "まいにち", meaning: "Setiap hari" },
    ],
    strokes: [
      {
        d: "M 28 22 L 28 80",
        points: [
          { x: 28, y: 22 },
          { x: 28, y: 51 },
          { x: 28, y: 80 },
        ],
      },
      {
        d: "M 28 22 L 72 22 L 72 80",
        points: [
          { x: 28, y: 22 },
          { x: 72, y: 22 },
          { x: 72, y: 80 },
        ],
      },
      {
        d: "M 28 50 L 72 50",
        points: [
          { x: 28, y: 50 },
          { x: 50, y: 50 },
          { x: 72, y: 50 },
        ],
      },
      {
        d: "M 28 80 L 72 80",
        points: [
          { x: 28, y: 80 },
          { x: 50, y: 80 },
          { x: 72, y: 80 },
        ],
      },
    ],
  },
  {
    id: "n5-getsu",
    char: "月",
    meaningId: "Bulan",
    onyomi: "ゲツ / ガツ",
    kunyomi: "つき",
    group: "Angka & Waktu",
    compositionType: "pictograph",
    radicals: [{ symbol: "月", nameId: "Bulan sabit", role: "pictograph" }],
    mnemonic: "Seperti bulan sabit yang berdiri dengan dua garis awan melintang.",
    examples: [
      { word: "月曜日", reading: "げつようび", meaning: "Hari Senin" },
      { word: "一月", reading: "いちがつ", meaning: "Januari" },
    ],
    strokes: [
      {
        d: "M 32 20 C 32 50 30 68 20 84",
        points: [
          { x: 32, y: 20 },
          { x: 31, y: 54 },
          { x: 20, y: 84 },
        ],
      },
      {
        d: "M 32 20 L 70 20 L 70 84 L 58 78",
        points: [
          { x: 32, y: 20 },
          { x: 70, y: 20 },
          { x: 70, y: 84 },
          { x: 58, y: 78 },
        ],
      },
      {
        d: "M 32 42 L 70 42",
        points: [
          { x: 32, y: 42 },
          { x: 51, y: 42 },
          { x: 70, y: 42 },
        ],
      },
      {
        d: "M 30 60 L 70 60",
        points: [
          { x: 30, y: 60 },
          { x: 50, y: 60 },
          { x: 70, y: 60 },
        ],
      },
    ],
  },

  // ALAM & TEMPAT
  {
    id: "n5-yama",
    char: "山",
    meaningId: "Gunung",
    onyomi: "サン",
    kunyomi: "やま",
    group: "Alam & Tempat",
    compositionType: "pictograph",
    radicals: [{ symbol: "山", nameId: "Tiga puncak gunung", role: "pictograph" }],
    mnemonic: "Tiga puncak gunung dengan puncak tengah paling tinggi.",
    examples: [
      { word: "富士山", reading: "ふじさん", meaning: "Gunung Fuji" },
      { word: "山", reading: "やま", meaning: "Gunung" },
    ],
    strokes: [
      {
        d: "M 50 18 L 50 76",
        points: [
          { x: 50, y: 18 },
          { x: 50, y: 47 },
          { x: 50, y: 76 },
        ],
      },
      {
        d: "M 22 40 L 22 76 L 78 76",
        points: [
          { x: 22, y: 40 },
          { x: 22, y: 76 },
          { x: 78, y: 76 },
        ],
      },
      {
        d: "M 78 36 L 78 82",
        points: [
          { x: 78, y: 36 },
          { x: 78, y: 59 },
          { x: 78, y: 82 },
        ],
      },
    ],
  },
  {
    id: "n5-kawa",
    char: "川",
    meaningId: "Sungai",
    onyomi: "セン",
    kunyomi: "かわ",
    group: "Alam & Tempat",
    compositionType: "pictograph",
    radicals: [{ symbol: "川", nameId: "Aliran sungai", role: "pictograph" }],
    mnemonic: "Tiga aliran air sungai yang mengalir dari atas ke bawah.",
    examples: [
      { word: "川", reading: "かわ", meaning: "Sungai" },
      { word: "山川", reading: "やまかわ", meaning: "Gunung dan sungai" },
    ],
    strokes: [
      {
        d: "M 28 24 C 28 52 24 68 18 82",
        points: [
          { x: 28, y: 24 },
          { x: 26, y: 54 },
          { x: 18, y: 82 },
        ],
      },
      {
        d: "M 50 22 L 50 74",
        points: [
          { x: 50, y: 22 },
          { x: 50, y: 48 },
          { x: 50, y: 74 },
        ],
      },
      {
        d: "M 74 18 L 74 84",
        points: [
          { x: 74, y: 18 },
          { x: 74, y: 51 },
          { x: 74, y: 84 },
        ],
      },
    ],
  },
  {
    id: "n5-mizu",
    char: "水",
    meaningId: "Air",
    onyomi: "スイ",
    kunyomi: "みず",
    group: "Alam & Tempat",
    compositionType: "pictograph",
    radicals: [{ symbol: "水", nameId: "Percikan air", role: "pictograph" }],
    mnemonic: "Aliran sungai utama di tengah dengan percikan air di kiri dan kanan.",
    examples: [
      { word: "水", reading: "みず", meaning: "Air" },
      { word: "水曜日", reading: "すいようび", meaning: "Hari Rabu" },
    ],
    strokes: [
      {
        d: "M 50 14 L 50 84 L 40 76",
        points: [
          { x: 50, y: 14 },
          { x: 50, y: 54 },
          { x: 50, y: 84 },
          { x: 40, y: 76 },
        ],
      },
      {
        d: "M 20 42 L 40 42 C 34 58 24 70 16 78",
        points: [
          { x: 20, y: 42 },
          { x: 40, y: 42 },
          { x: 28, y: 62 },
          { x: 16, y: 78 },
        ],
      },
      {
        d: "M 78 30 L 54 48",
        points: [
          { x: 78, y: 30 },
          { x: 66, y: 39 },
          { x: 54, y: 48 },
        ],
      },
      {
        d: "M 52 46 L 84 78",
        points: [
          { x: 52, y: 46 },
          { x: 68, y: 62 },
          { x: 84, y: 78 },
        ],
      },
    ],
  },
  {
    id: "n5-ki",
    char: "木",
    meaningId: "Pohon / Kayu",
    onyomi: "モク / ボク",
    kunyomi: "き / こ",
    group: "Alam & Tempat",
    compositionType: "pictograph",
    radicals: [{ symbol: "木", nameId: "Pohon", role: "pictograph" }],
    mnemonic: "Batang pohon tegak dengan dahan mendatar dan dua akar ke bawah.",
    examples: [
      { word: "木", reading: "き", meaning: "Pohon" },
      { word: "木曜日", reading: "もくようび", meaning: "Hari Kamis" },
    ],
    strokes: [
      {
        d: "M 20 38 L 80 38",
        points: [
          { x: 20, y: 38 },
          { x: 50, y: 38 },
          { x: 80, y: 38 },
        ],
      },
      {
        d: "M 50 14 L 50 86",
        points: [
          { x: 50, y: 14 },
          { x: 50, y: 50 },
          { x: 50, y: 86 },
        ],
      },
      {
        d: "M 50 38 L 18 78",
        points: [
          { x: 50, y: 38 },
          { x: 34, y: 58 },
          { x: 18, y: 78 },
        ],
      },
      {
        d: "M 50 38 L 82 78",
        points: [
          { x: 50, y: 38 },
          { x: 66, y: 58 },
          { x: 82, y: 78 },
        ],
      },
    ],
  },

  // MANUSIA & AKSI
  {
    id: "n5-hito",
    char: "人",
    meaningId: "Orang / Manusia",
    onyomi: "ジン / ニン",
    kunyomi: "ひと",
    group: "Manusia & Aksi",
    compositionType: "pictograph",
    radicals: [{ symbol: "人", nameId: "Orang berjalan", role: "pictograph" }],
    mnemonic: "Dua kaki manusia yang sedang berjalan menyamping.",
    examples: [
      { word: "日本人", reading: "にほんじん", meaning: "Orang Jepang" },
      { word: "三人", reading: "さんにん", meaning: "Tiga orang" },
    ],
    strokes: [
      {
        d: "M 50 18 C 46 46 34 68 18 84",
        points: [
          { x: 50, y: 18 },
          { x: 38, y: 54 },
          { x: 18, y: 84 },
        ],
      },
      {
        d: "M 46 44 C 58 62 70 74 84 84",
        points: [
          { x: 46, y: 44 },
          { x: 64, y: 66 },
          { x: 84, y: 84 },
        ],
      },
    ],
  },
  {
    id: "n5-dai",
    char: "大",
    meaningId: "Besar",
    onyomi: "ダイ / タイ",
    kunyomi: "おお(きい)",
    group: "Manusia & Aksi",
    compositionType: "kaii",
    radicals: [
      { symbol: "一", nameId: "Tangan terentang", role: "semantic" },
      { symbol: "人", nameId: "Orang", role: "semantic" },
    ],
    mnemonic: "Orang (人) merentangkan kedua tangan lebar-lebar untuk menunjukkan ukuran besar.",
    examples: [
      { word: "大きい", reading: "おおきい", meaning: "Besar" },
      { word: "大学", reading: "だいがく", meaning: "Universitas" },
    ],
    strokes: [
      {
        d: "M 18 40 L 82 40",
        points: [
          { x: 18, y: 40 },
          { x: 50, y: 40 },
          { x: 82, y: 40 },
        ],
      },
      {
        d: "M 50 16 C 48 48 36 70 18 84",
        points: [
          { x: 50, y: 16 },
          { x: 40, y: 56 },
          { x: 18, y: 84 },
        ],
      },
      {
        d: "M 50 42 C 62 62 72 74 84 84",
        points: [
          { x: 50, y: 42 },
          { x: 66, y: 66 },
          { x: 84, y: 84 },
        ],
      },
    ],
  },
  {
    id: "n5-hon",
    char: "本",
    meaningId: "Buku / Asal",
    onyomi: "ホン",
    kunyomi: "もと",
    group: "Manusia & Aksi",
    compositionType: "kaii",
    radicals: [
      { symbol: "木", nameId: "Pohon", role: "semantic" },
      { symbol: "一", nameId: "Garis pangkal", role: "semantic" },
    ],
    mnemonic: "Pohon (木) diberi tanda garis di pangkal akar—asal mula kertas buku.",
    examples: [
      { word: "日本", reading: "にほん", meaning: "Jepang (Asal matahari)" },
      { word: "本", reading: "ほん", meaning: "Buku" },
    ],
    strokes: [
      {
        d: "M 20 34 L 80 34",
        points: [
          { x: 20, y: 34 },
          { x: 50, y: 34 },
          { x: 80, y: 34 },
        ],
      },
      {
        d: "M 50 14 L 50 86",
        points: [
          { x: 50, y: 14 },
          { x: 50, y: 50 },
          { x: 50, y: 86 },
        ],
      },
      {
        d: "M 50 34 L 18 72",
        points: [
          { x: 50, y: 34 },
          { x: 34, y: 53 },
          { x: 18, y: 72 },
        ],
      },
      {
        d: "M 50 34 L 82 72",
        points: [
          { x: 50, y: 34 },
          { x: 66, y: 53 },
          { x: 82, y: 72 },
        ],
      },
      {
        d: "M 32 68 L 68 68",
        points: [
          { x: 32, y: 68 },
          { x: 50, y: 68 },
          { x: 68, y: 68 },
        ],
      },
    ],
  },
];
