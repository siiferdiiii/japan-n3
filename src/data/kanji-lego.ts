import { KanjiN5Item, KanjiRadical } from "@/types/learning";
import { KANJI_N5_DATA } from "@/data/kanji-n5";
import { KANJI_N4_DATA } from "@/data/tier-n4";
import { KANJI_N3_DATA } from "@/data/tier-n3";

export interface RadicalBlockInfo {
  symbol: string;
  nameId: string;
  meaningHint: string;
  role: "semantic" | "phonetic" | "pictograph";
  phoneticReading?: string;
}

export const RADICAL_BLOCK_CATALOG: RadicalBlockInfo[] = [
  { symbol: "一", nameId: "Garis Satu", meaningHint: "Angka satu, langit, atau batas pangkal", role: "pictograph" },
  { symbol: "二", nameId: "Garis Dua", meaningHint: "Angka dua / lapisan sejajar", role: "pictograph" },
  { symbol: "日", nameId: "Matahari", meaningHint: "Waktu, hari, cahaya, cuaca", role: "pictograph" },
  { symbol: "月", nameId: "Bulan", meaningHint: "Bulan kalender, malam, atau organ tubuh", role: "pictograph" },
  { symbol: "山", nameId: "Gunung", meaningHint: "Pegunungan, ketinggian, alam", role: "pictograph" },
  { symbol: "川", nameId: "Sungai", meaningHint: "Aliran sungai atau air mengalir", role: "pictograph" },
  { symbol: "水", nameId: "Air", meaningHint: "Air, cairan", role: "pictograph" },
  { symbol: "氵", nameId: "Tiga Tetes Air", meaningHint: "Cairan, laut, mencuci, mengalir, keputusan", role: "semantic" },
  { symbol: "木", nameId: "Pohon", meaningHint: "Pohon, kayu, tanaman, bahan bangunan", role: "pictograph" },
  { symbol: "人", nameId: "Orang", meaningHint: "Manusia, berkumpul, aktivitas orang", role: "semantic" },
  { symbol: "言", nameId: "Kata / Ucapan", meaningHint: "Bahasa, bicara, membaca, menjelaskan", role: "semantic" },
  { symbol: "食", nameId: "Makan", meaningHint: "Makanan, konsumsi, minum, restoran", role: "semantic" },
  { symbol: "目", nameId: "Mata", meaningHint: "Penglihatan, melihat, memperhatikan", role: "pictograph" },
  { symbol: "耳", nameId: "Telinga", meaningHint: "Mendengar, suara, kabar", role: "pictograph" },
  { symbol: "門", nameId: "Gerbang", meaningHint: "Pintu, masuk/keluar, bertanya", role: "pictograph" },
  { symbol: "辶", nameId: "Jalan", meaningHint: "Perjalanan, jarak, berpindah tempat", role: "semantic" },
  { symbol: "雨", nameId: "Hujan", meaningHint: "Cuaca, awan, listrik/petir", role: "pictograph" },
  { symbol: "女", nameId: "Perempuan", meaningHint: "Wanita, keluarga, ketenangan/suka", role: "pictograph" },
  { symbol: "子", nameId: "Anak", meaningHint: "Anak, belajar, huruf", role: "pictograph" },
  { symbol: "田", nameId: "Sawah", meaningHint: "Ladang, wilayah, pekerjaan fisik", role: "pictograph" },
  { symbol: "力", nameId: "Tenaga", meaningHint: "Usaha, kekuatan, kerja keras", role: "pictograph" },
  { symbol: "貝", nameId: "Kerang / Uang", meaningHint: "Harga, membeli, menjual, harta", role: "semantic" },
  { symbol: "囗", nameId: "Batas Kotak", meaningHint: "Wilayah negara, kotak tertutup", role: "semantic" },
  { symbol: "示", nameId: "Altar", meaningHint: "Kepercayaan, kuil, perayaan, sosial", role: "semantic" },
  { symbol: "广", nameId: "Atap Bangunan", meaningHint: "Gedung, toko, kantor, rumah", role: "semantic" },
  { symbol: "方", nameId: "Arah", meaningHint: "Arah tujuan, cara, perjalanan", role: "semantic" },
  { symbol: "宀", nameId: "Atap Rumah", meaningHint: "Rumah, ruangan, keamanan, kepastian", role: "semantic" },
  { symbol: "糸", nameId: "Benang", meaningHint: "Ikatan, janji, kain, hubungan", role: "semantic" },
  { symbol: "口", nameId: "Mulut / Kotak", meaningHint: "Ucapan, pintu masuk, atau ikatan", role: "semantic" },
  { symbol: "心", nameId: "Hati / Perasaan", meaningHint: "Emosi, pikiran, niat, kondisi batin", role: "semantic" },
  { symbol: "扌", nameId: "Tangan (Bentuk Samping)", meaningHint: "Aksi memakai tangan: memegang, mendorong, memungut", role: "semantic" },
  { symbol: "疒", nameId: "Sakit / Ranjang Pasien", meaningHint: "Penyakit, rasa sakit, kondisi medis", role: "semantic" },
  { symbol: "艹", nameId: "Tumbuhan / Rumput", meaningHint: "Tanaman, obat herbal, daun", role: "semantic" },
  { symbol: "金", nameId: "Logam / Emas", meaningHint: "Uang, logam, perak, jarum", role: "pictograph" },
  { symbol: "車", nameId: "Roda / Kendaraan", meaningHint: "Kendaraan, berputar, mengemudi, ringan", role: "pictograph" },
  { symbol: "走", nameId: "Berlari / Bergerak", meaningHint: "Gerakan cepat, bangun dari posisi duduk", role: "semantic" },
  { symbol: "立", nameId: "Berdiri", meaningHint: "Posisi tegak, memulai, bunyi/suara", role: "pictograph" },
  { symbol: "弓", nameId: "Busur Panah", meaningHint: "Tegang, menarik, kuat, lemah", role: "pictograph" },
  { symbol: "矢", nameId: "Anak Panah", meaningHint: "Lurus tepat sasaran, tahu, medis", role: "pictograph" },
  { symbol: "阝", nameId: "Bukit / Kota", meaningHint: "Di kiri = tangga/bukit; di kanan = wilayah kota", role: "semantic" },
  { symbol: "禾", nameId: "Padi / Tangkai", meaningHint: "Panen, musim gugur, klasifikasi bidang", role: "pictograph" },
  { symbol: "攵", nameId: "Tongkat / Aksi", meaningHint: "Mengajar, membimbing, bertindak", role: "semantic" },
  { symbol: "馬", nameId: "Kuda", meaningHint: "Hewan kuda, perjalanan jauh, menguji ketahanan", role: "pictograph" },
  { symbol: "土", nameId: "Tanah", meaningHint: "Bumi, tempat, wilayah (bunyi kuno: シャ)", role: "phonetic", phoneticReading: "シャ" },
  { symbol: "寺", nameId: "Kuil (Blok Bunyi N4)", meaningHint: "Penanda bunyi keluarga 時・持・待・特", role: "phonetic", phoneticReading: "ジ / トク" },
  { symbol: "青", nameId: "Biru (Blok Bunyi セイ)", meaningHint: "Biru/segar; penanda bunyi 晴 (cerah)", role: "phonetic", phoneticReading: "セイ" },
  { symbol: "反", nameId: "Berbalik (Blok Bunyi)", meaningHint: "Berbalik/melawan; penanda bunyi 返・飯", role: "phonetic", phoneticReading: "ヘン / ハン" },
  { symbol: "主", nameId: "Utama (Blok Bunyi チュウ)", meaningHint: "Utama/pemilik; penanda bunyi 注 (perhatian)", role: "phonetic", phoneticReading: "チュウ" },
  { symbol: "占", nameId: "Meja / Ramal", meaningHint: "Penanda bunyi Onyomi テン / セン", role: "phonetic", phoneticReading: "テン" },
  { symbol: "夬", nameId: "Bendungan", meaningHint: "Penanda bunyi Onyomi ケツ (memutuskan)", role: "phonetic", phoneticReading: "ケツ" },
  { symbol: "疋", nameId: "Langkah Mantap", meaningHint: "Penanda bunyi Onyomi テイ (pasti)", role: "phonetic", phoneticReading: "テイ" },
  { symbol: "勺", nameId: "Sendok Pengikat", meaningHint: "Penanda bunyi Onyomi ヤク (janji)", role: "phonetic", phoneticReading: "ヤク" },
  { symbol: "忄", nameId: "Hati (Samping)", meaningHint: "Perasaan batin, emosi, sifat mental (Keisei N3)", role: "semantic" },
  { symbol: "刂", nameId: "Pisau / Pemotong", meaningHint: "Memotong, membagi, aturan tegas (例: 決/判/制/別)", role: "semantic" },
  { symbol: "彳", nameId: "Langkah Jalan", meaningHint: "Perilaku, berjalan, menunggu, peran (例: 役/彼/得/御)", role: "semantic" },
  { symbol: "欠", nameId: "Kekurangan / Napas", meaningHint: "Kekurangan, menguap, bernyanyi, ingin (例: 欠/欲/欧)", role: "semantic" },
  { symbol: "酉", nameId: "Botol Fermentasi", meaningHint: "Arak, obat, kematangan, distribusi (例: 配/酒/酸)", role: "semantic" },
  { symbol: "革", nameId: "Kulit / Reformasi", meaningHint: "Bahan kulit, sepatu, pembaruan sistem", role: "semantic" },
  { symbol: "頁", nameId: "Kepala / Halaman", meaningHint: "Kepala, wajah, urutan, masalah (例: 題/顔/順/領)", role: "semantic" },
  { symbol: "竹", nameId: "Bambu", meaningHint: "Tanaman bambu, bilah catatan, alat musik/hitung", role: "pictograph" },
  { symbol: "石", nameId: "Batu", meaningHint: "Batu, keras, mineral, pondasi, meneliti (研)", role: "pictograph" },
  { symbol: "火", nameId: "Api", meaningHint: "Panas, memasak, membakar, cahaya/lampu", role: "pictograph" },
  { symbol: "米", nameId: "Beras / Butiran", meaningHint: "Pangan beras, tepung, bahan utama, kelas/peringkat", role: "pictograph" },
  { symbol: "皿", nameId: "Wadah / Piring", meaningHint: "Piring, wadah, penuh/mengisi, keuntungan", role: "pictograph" },
  { symbol: "工", nameId: "Konstruksi (Blok コウ)", meaningHint: "Tukang/struktur; penanda bunyi 功・攻・紅・空", role: "phonetic", phoneticReading: "コウ" },
  { symbol: "各", nameId: "Masing-masing (Blok カク)", meaningHint: "Penanda bunyi 格・客・略・額・落", role: "phonetic", phoneticReading: "カク / ラク" },
  { symbol: "正", nameId: "Lurus / Tepat (Blok セイ)", meaningHint: "Penanda bunyi 政・整・証・症", role: "phonetic", phoneticReading: "セイ / ショウ" },
  { symbol: "分", nameId: "Bagi (Blok フン/ブン)", meaningHint: "Penanda bunyi keluarga 粉・紛・貧・判", role: "phonetic", phoneticReading: "フン / ヒン" },
  { symbol: "包", nameId: "Bungkus (Blok ホウ)", meaningHint: "Bungkus; penanda bunyi 抱・泡・砲・飽", role: "phonetic", phoneticReading: "ホウ" },
  { symbol: "可", nameId: "Boleh (Blok カ)", meaningHint: "Penanda bunyi 河・荷・歌・何", role: "phonetic", phoneticReading: "カ" },
  { symbol: "交", nameId: "Silang / Tukar (Blok コウ)", meaningHint: "Penanda bunyi 校・効・郊・絞", role: "phonetic", phoneticReading: "コウ" },
  { symbol: "共", nameId: "Bersama (Blok キョウ)", meaningHint: "Penanda bunyi 供・恭・洪", role: "phonetic", phoneticReading: "キョウ" },
  { symbol: "令", nameId: "Perintah (Blok レイ)", meaningHint: "Penanda bunyi 冷・鈴・零・領", role: "phonetic", phoneticReading: "レイ / リョウ" },
  { symbol: "者", nameId: "Pihak / Orang (Blok シャ)", meaningHint: "Penanda bunyi 暑・署・諸・煮", role: "phonetic", phoneticReading: "シャ / ショ" },
];

export interface KanjiWithTier {
  tier: "N5" | "N4" | "N3";
  item: KanjiN5Item;
}

export function getAllKanjiAcrossTiers(): KanjiWithTier[] {
  return [
    ...KANJI_N5_DATA.map((item) => ({ tier: "N5" as const, item })),
    ...KANJI_N4_DATA.map((item) => ({ tier: "N4" as const, item })),
    ...KANJI_N3_DATA.map((item) => ({ tier: "N3" as const, item })),
  ];
}

export function getKanjiFamilyByRadical(radicalSymbol: string): KanjiWithTier[] {
  return getAllKanjiAcrossTiers().filter(({ item }) =>
    item.radicals.some((r) => r.symbol === radicalSymbol)
  );
}

export function extractTierRadicals(items: KanjiN5Item[]): RadicalBlockInfo[] {
  const seen = new Set<string>();
  const result: RadicalBlockInfo[] = [];
  for (const item of items) {
    for (const r of item.radicals) {
      if (seen.has(r.symbol)) continue;
      seen.add(r.symbol);
      const catalogMatch = RADICAL_BLOCK_CATALOG.find((c) => c.symbol === r.symbol);
      if (catalogMatch) {
        result.push(catalogMatch);
      } else {
        result.push({
          symbol: r.symbol,
          nameId: r.nameId,
          meaningHint: r.nameId,
          role: r.role ?? "semantic",
        });
      }
    }
  }
  return result;
}

export function buildLegoChoices(
  target: KanjiN5Item,
  pool: KanjiN5Item[]
): KanjiRadical[] {
  const required = target.radicals;
  const requiredSymbols = new Set(required.map((r) => r.symbol));

  const distractorPool: KanjiRadical[] = [];
  for (const item of pool) {
    for (const rad of item.radicals) {
      if (!requiredSymbols.has(rad.symbol) && !distractorPool.some((d) => d.symbol === rad.symbol)) {
        distractorPool.push(rad);
      }
    }
  }
  for (const cat of RADICAL_BLOCK_CATALOG) {
    if (!requiredSymbols.has(cat.symbol) && !distractorPool.some((d) => d.symbol === cat.symbol)) {
      distractorPool.push({ symbol: cat.symbol, nameId: cat.nameId, role: cat.role });
    }
  }

  // Deterministic spread based on target.id so SSR/CSR stays predictable and distractors vary
  const seed = target.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const rotatedDistractors =
    distractorPool.length > 0
      ? [
          ...distractorPool.slice(seed % distractorPool.length),
          ...distractorPool.slice(0, seed % distractorPool.length),
        ]
      : [];

  const targetTotal = Math.min(6, Math.max(4, required.length + 3));
  const combined = [...required, ...rotatedDistractors.slice(0, targetTotal - required.length)];

  // Deterministic shuffle
  return combined
    .map((rad, idx) => ({ rad, sortKey: ((idx + 1) * (seed + 7)) % 97 }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map((x) => x.rad);
}

export interface JukugoQuizData {
  word: string;
  meaning: string;
  correctReading: string;
  options: { id: string; label: string; isCorrect: boolean }[];
}

export function buildJukugoQuiz(target: KanjiN5Item, pool: KanjiN5Item[]): JukugoQuizData {
  const ex = target.examples[0] ?? {
    word: target.char,
    reading: target.kunyomi || target.onyomi,
    meaning: target.meaningId,
  };

  const distractorReadings: string[] = [];
  for (const other of pool) {
    if (other.id === target.id) continue;
    for (const oex of other.examples) {
      if (oex.reading !== ex.reading && !distractorReadings.includes(oex.reading)) {
        distractorReadings.push(oex.reading);
      }
    }
  }

  const fallbackPool = ["かいしゃ", "よてい", "やくそく", "りょこう", "けってい", "みせ", "みず"];
  for (const fb of fallbackPool) {
    if (fb !== ex.reading && !distractorReadings.includes(fb)) {
      distractorReadings.push(fb);
    }
  }

  const seed = target.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  const chosenDistractors = distractorReadings.slice(0, 3);
  const rawOptions = [
    { id: "correct", label: ex.reading, isCorrect: true },
    ...chosenDistractors.map((label, i) => ({
      id: `d-${i}`,
      label,
      isCorrect: false,
    })),
  ];

  const shuffled = rawOptions
    .map((opt, idx) => ({ opt, sortKey: ((idx + 3) * (seed + 11)) % 89 }))
    .sort((a, b) => a.sortKey - b.sortKey)
    .map((x) => x.opt);

  return {
    word: ex.word,
    meaning: ex.meaning,
    correctReading: ex.reading,
    options: shuffled,
  };
}

export interface KanjiDetectiveChallenge {
  id: string;
  badge: string;
  targetKanji: string;
  highlightedPart: string;
  knownPartHint: string;
  promptId: string;
  audioText: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
    explanation: string;
  }[];
}

export const KANJI_DETECTIVE_CHALLENGES: KanjiDetectiveChallenge[] = [
  {
    id: "det-1",
    badge: "Detektif Radikal Makna",
    targetKanji: "泳",
    highlightedPart: "氵 (Tiga Tetes Air)",
    knownPartHint: "Radikal di sisi kiri adalah 氵",
    promptId: "Meski belum belajar kanji 泳, kira-kira aktivitas apa yang diwakili kanji ini?",
    audioText: "およぐ",
    options: [
      {
        id: "a",
        label: "Berenang (berkaitan dengan air)",
        isCorrect: true,
        explanation: "Tepat! Karena ada radikal 氵 (air), 泳 (およぐ / oyogu) berarti berenang.",
      },
      {
        id: "b",
        label: "Membaca buku di perpustakaan",
        isCorrect: false,
        explanation: "Membaca memakai radikal 言 (kata/ucapan), bukan 氵 (air).",
      },
      {
        id: "c",
        label: "Menebang pohon di hutan",
        isCorrect: false,
        explanation: "Pohon memakai radikal 木, bukan 氵.",
      },
    ],
  },
  {
    id: "det-2",
    badge: "Detektif Pola Bunyi (Keisei)",
    targetKanji: "晴 ・ 清 ・ 静",
    highlightedPart: "青 (Blok Bunyi: セイ)",
    knownPartHint: "Semua kanji ini mengandung komponen 青 (せい)",
    promptId: "Jika muncul kata majemuk baru dengan 晴 atau 清, tebak bunyi Onyomi-nya!",
    audioText: "せい",
    options: [
      {
        id: "a",
        label: "Kemungkinan besar dibaca セイ (sei)",
        isCorrect: true,
        explanation: "Benar! Ini trik Keisei-moji: 晴 (cerah), 清 (jernih), 静 (tenang) semuanya punya Onyomi セイ!",
      },
      {
        id: "b",
        label: "Pasti dibaca モク (moku)",
        isCorrect: false,
        explanation: "モク adalah Onyomi untuk 木 (pohon).",
      },
      {
        id: "c",
        label: "Tidak bisa ditebak sama sekali",
        isCorrect: false,
        explanation: "Sekitar 80% kanji N4–N3 mewarisi bunyi Onyomi dari komponen fonetiknya.",
      },
    ],
  },
  {
    id: "det-3",
    badge: "Detektif Rakitan Logika (Kaii)",
    targetKanji: "休",
    highlightedPart: "亻 (Orang) + 木 (Pohon)",
    knownPartHint: "Bayangkan seseorang bersandar di batang pohon",
    promptId: "Apa makna logis dari gabungan blok 人 (orang) dan 木 (pohon)?",
    audioText: "やすむ",
    options: [
      {
        id: "a",
        label: "Beristirahat (やすむ)",
        isCorrect: true,
        explanation: "Tepat sekali! Orang bersandar di bawah pohon = 休 (istirahat).",
      },
      {
        id: "b",
        label: "Membeli mobil",
        isCorrect: false,
        explanation: "Mobil memakai kanji 車, bukan orang dan pohon.",
      },
      {
        id: "c",
        label: "Menulis surat",
        isCorrect: false,
        explanation: "Menulis adalah 書, tidak memakai 人 + 木.",
      },
    ],
  },
  {
    id: "det-4",
    badge: "Detektif Radikal Makna",
    targetKanji: "語 ・ 話 ・ 説",
    highlightedPart: "言 (Kata / Ucapan)",
    knownPartHint: "Perhatikan blok kiri ketiga kanji ini: 言",
    promptId: "Tema apakah yang menghubungkan ketiga kanji N5–N3 di atas?",
    audioText: "はなす",
    options: [
      {
        id: "a",
        label: "Bahasa, berbicara, dan menjelaskan",
        isCorrect: true,
        explanation: "Betul! Radikal 言 selalu berhubungan dengan ucapan/bahasa: 語 (bahasa), 話 (bicara), 説 (penjelasan).",
      },
      {
        id: "b",
        label: "Makanan dan minuman",
        isCorrect: false,
        explanation: "Makanan biasanya memakai radikal 食 (seperti 飯, 飲).",
      },
      {
        id: "c",
        label: "Cuaca dan musim",
        isCorrect: false,
        explanation: "Cuaca sering memakai 雨 (hujan) atau 日 (matahari).",
      },
    ],
  },
  {
    id: "det-5",
    badge: "Detektif Pola Bunyi (Keisei)",
    targetKanji: "訪 ・ 放 ・ 防",
    highlightedPart: "方 (Blok Bunyi: ホウ / ボウ)",
    knownPartHint: "Komponen 方 (ほう) muncul di ketiga kanji N4–N3 ini",
    promptId: "Apa bunyi Onyomi yang diwariskan oleh blok 方 pada kata majemuknya?",
    audioText: "ほう",
    options: [
      {
        id: "a",
        label: "ホウ / ボウ (hou / bou)",
        isCorrect: true,
        explanation: "Benar! 訪問 (ほうもん - berkunjung), 放送 (ほうそう - siaran), 予防 (よぼう - pencegahan) semua memakai bunyi ホウ/ボウ!",
      },
      {
        id: "b",
        label: "セン / ゼン (sen / zen)",
        isCorrect: false,
        explanation: "方 tidak berbunyi セン; bunyi dasarnya adalah ホウ.",
      },
      {
        id: "c",
        label: "イチ / ニチ (ichi / nichi)",
        isCorrect: false,
        explanation: "イチ dan ニチ berasal dari 一 dan 日.",
      },
    ],
  },
];
