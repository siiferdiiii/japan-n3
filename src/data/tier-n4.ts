import { GrammarN5Lesson, JlptQuestion, JlptSectionId, KanjiN5Item } from "@/types/learning";

export const KANJI_N4_DATA: KanjiN5Item[] = [
  {
    id: "n4-kai",
    char: "会",
    meaningId: "Bertemu / Perkumpulan",
    onyomi: "カイ",
    kunyomi: "あ(う)",
    group: "Aktivitas & Kota",
    radicals: [
      { symbol: "人", nameId: "Atap / Orang berkumpul" },
      { symbol: "云", nameId: "Berbicara / awan" },
    ],
    mnemonic: "Orang-orang berkumpul di bawah satu atap untuk bertemu dan berbincang.",
    examples: [
      { word: "会社", reading: "かいしゃ", meaning: "Perusahaan" },
      { word: "会う", reading: "あう", meaning: "Bertemu" },
    ],
    strokes: [
      { d: "M 50 14 C 38 32 24 44 14 52", points: [{ x: 50, y: 14 }, { x: 32, y: 34 }, { x: 14, y: 52 }] },
      { d: "M 50 16 C 62 32 76 44 86 52", points: [{ x: 50, y: 16 }, { x: 68, y: 34 }, { x: 86, y: 52 }] },
      { d: "M 32 48 L 68 48", points: [{ x: 32, y: 48 }, { x: 50, y: 48 }, { x: 68, y: 48 }] },
      { d: "M 22 62 L 78 62", points: [{ x: 22, y: 62 }, { x: 50, y: 62 }, { x: 78, y: 62 }] },
      { d: "M 46 62 L 26 82 L 72 78", points: [{ x: 46, y: 62 }, { x: 26, y: 82 }, { x: 72, y: 78 }] },
      { d: "M 64 70 L 78 84", points: [{ x: 64, y: 70 }, { x: 71, y: 77 }, { x: 78, y: 84 }] },
    ],
  },
  {
    id: "n4-sha",
    char: "社",
    meaningId: "Perusahaan / Kuil",
    onyomi: "シャ",
    kunyomi: "やしろ",
    group: "Aktivitas & Kota",
    radicals: [
      { symbol: "示", nameId: "Altar / spiritual" },
      { symbol: "土", nameId: "Tanah" },
    ],
    mnemonic: "Altar di atas tanah (土) yang menjadi pusat komunitas/perusahaan.",
    examples: [
      { word: "会社", reading: "かいしゃ", meaning: "Perusahaan" },
      { word: "社会", reading: "しゃかい", meaning: "Masyarakat" },
    ],
    strokes: [
      { d: "M 28 18 L 36 28", points: [{ x: 28, y: 18 }, { x: 32, y: 23 }, { x: 36, y: 28 }] },
      { d: "M 16 38 L 40 38 L 16 66", points: [{ x: 16, y: 38 }, { x: 40, y: 38 }, { x: 16, y: 66 }] },
      { d: "M 32 52 L 32 86", points: [{ x: 32, y: 52 }, { x: 32, y: 69 }, { x: 32, y: 86 }] },
      { d: "M 34 54 L 44 62", points: [{ x: 34, y: 54 }, { x: 39, y: 58 }, { x: 44, y: 62 }] },
      { d: "M 48 48 L 82 48", points: [{ x: 48, y: 48 }, { x: 65, y: 48 }, { x: 82, y: 48 }] },
      { d: "M 65 20 L 65 80", points: [{ x: 65, y: 20 }, { x: 65, y: 50 }, { x: 65, y: 80 }] },
      { d: "M 44 80 L 86 80", points: [{ x: 44, y: 80 }, { x: 65, y: 80 }, { x: 86, y: 80 }] },
    ],
  },
  {
    id: "n4-mise",
    char: "店",
    meaningId: "Toko / Kedai",
    onyomi: "テン",
    kunyomi: "みせ",
    group: "Aktivitas & Kota",
    radicals: [
      { symbol: "广", nameId: "Atap bangunan" },
      { symbol: "占", nameId: "Meja kasir / ramalan" },
    ],
    mnemonic: "Bangunan beratap (广) dengan meja penjaga di dalamnya adalah toko.",
    examples: [
      { word: "店", reading: "みせ", meaning: "Toko" },
      { word: "店員", reading: "てんいん", meaning: "Pegawai toko" },
    ],
    strokes: [
      { d: "M 54 14 L 54 24", points: [{ x: 54, y: 14 }, { x: 54, y: 19 }, { x: 54, y: 24 }] },
      { d: "M 24 26 L 84 26", points: [{ x: 24, y: 26 }, { x: 54, y: 26 }, { x: 84, y: 26 }] },
      { d: "M 26 26 C 26 52 24 70 16 84", points: [{ x: 26, y: 26 }, { x: 24, y: 56 }, { x: 16, y: 84 }] },
      { d: "M 56 32 L 56 58", points: [{ x: 56, y: 32 }, { x: 56, y: 45 }, { x: 56, y: 58 }] },
      { d: "M 56 44 L 80 44", points: [{ x: 56, y: 44 }, { x: 68, y: 44 }, { x: 80, y: 44 }] },
      { d: "M 40 58 L 40 84", points: [{ x: 40, y: 58 }, { x: 40, y: 71 }, { x: 40, y: 84 }] },
      { d: "M 40 58 L 76 58 L 76 82", points: [{ x: 40, y: 58 }, { x: 76, y: 58 }, { x: 76, y: 82 }] },
      { d: "M 40 82 L 76 82", points: [{ x: 40, y: 82 }, { x: 58, y: 82 }, { x: 76, y: 82 }] },
    ],
  },
  {
    id: "n4-tabi",
    char: "旅",
    meaningId: "Perjalanan / Wisata",
    onyomi: "リョ",
    kunyomi: "たび",
    group: "Aktivitas & Kota",
    radicals: [
      { symbol: "方", nameId: "Arah" },
      { symbol: "氏", nameId: "Klan / bendera" },
    ],
    mnemonic: "Orang berjalan mengikuti arah (方) bendera rombongan wisata.",
    examples: [
      { word: "旅行", reading: "りょこう", meaning: "Perjalanan / Wisata" },
      { word: "旅", reading: "たび", meaning: "Perjalanan" },
    ],
    strokes: [
      { d: "M 30 16 L 30 28", points: [{ x: 30, y: 16 }, { x: 30, y: 22 }, { x: 30, y: 28 }] },
      { d: "M 16 32 L 46 32", points: [{ x: 16, y: 32 }, { x: 31, y: 32 }, { x: 46, y: 32 }] },
      { d: "M 32 44 L 44 44 L 38 82 L 28 76", points: [{ x: 32, y: 44 }, { x: 44, y: 44 }, { x: 38, y: 82 }, { x: 28, y: 76 }] },
      { d: "M 32 32 C 30 52 24 68 14 82", points: [{ x: 32, y: 32 }, { x: 26, y: 58 }, { x: 14, y: 82 }] },
      { d: "M 62 16 L 52 40", points: [{ x: 62, y: 16 }, { x: 57, y: 28 }, { x: 52, y: 40 }] },
      { d: "M 58 28 L 84 28", points: [{ x: 58, y: 28 }, { x: 71, y: 28 }, { x: 84, y: 28 }] },
      { d: "M 78 36 L 56 48", points: [{ x: 78, y: 36 }, { x: 67, y: 42 }, { x: 56, y: 48 }] },
      { d: "M 56 48 L 56 84 L 70 76", points: [{ x: 56, y: 48 }, { x: 56, y: 84 }, { x: 70, y: 76 }] },
      { d: "M 82 48 L 68 62", points: [{ x: 82, y: 48 }, { x: 75, y: 55 }, { x: 68, y: 62 }] },
      { d: "M 64 56 L 86 84", points: [{ x: 64, y: 56 }, { x: 75, y: 70 }, { x: 86, y: 84 }] },
    ],
  },
];

export const GRAMMAR_N4_DATA: GrammarN5Lesson[] = [
  {
    id: "n4-temiru",
    pattern: "〜てみる",
    titleId: "Mencoba Melakukan Sesuatu",
    summaryId:
      "Digunakan saat ingin mencoba suatu pengalaman atau menguji sesuatu untuk melihat hasilnya ('coba ...').",
    formula: "[Kata Kerja Bentuk-て] + みます / みる",
    examples: [
      {
        segments: [
          { text: "日本", reading: "にほん" },
          { text: "の " },
          { text: "料理", reading: "りょうり" },
          { text: "を " },
          { text: "食", reading: "た" },
          { text: "べてみます。" },
        ],
        plainJp: "にほんの りょうりを たべてみます。",
        romaji: "Nihon no ryouri o tabetemimasu.",
        indonesian: "Saya mencoba makan masakan Jepang.",
      },
      {
        segments: [
          { text: "先生", reading: "せんせい" },
          { text: "に " },
          { text: "聞", reading: "き" },
          { text: "いてみます。" },
        ],
        plainJp: "せんせいに きいてみます。",
        romaji: "Sensei ni kiitemimasu.",
        indonesian: "Saya coba bertanya kepada guru.",
      },
    ],
    quizzes: [
      {
        id: "n4q-1",
        prompt: "Ubah menjadi kalimat 'Saya coba memakainya (sepatu)':",
        beforeBlank: "この くつを ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "はいてみます",
            isCorrect: true,
            explanation: "Tepat! はきます → bentuk-て はいて + みます (coba memakai).",
          },
          {
            id: "b",
            label: "はくみます",
            isCorrect: false,
            explanation: "Sebelum みます harus memakai bentuk-て, bukan bentuk kamus.",
          },
          {
            id: "c",
            label: "はきましたみます",
            isCorrect: false,
            explanation: "Bentuk lampau tidak digabung langsung dengan みます.",
          },
        ],
      },
    ],
  },
  {
    id: "n4-nakereba",
    pattern: "〜なければならない",
    titleId: "Kewajiban ('Harus ...')",
    summaryId:
      "Menyatakan keharusan melakukan sesuatu. Dibentuk dari kata kerja bentuk-ない, ganti い menjadi ければならない (sopan: なりません).",
    formula: "[Kata Kerja Bentuk-ない tanpa い] + ければなりません",
    examples: [
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: " " },
          { text: "早", reading: "はや" },
          { text: "く " },
          { text: "起", reading: "お" },
          { text: "きなければなりません。" },
        ],
        plainJp: "あした はやく おきなければなりません。",
        romaji: "Ashita hayaku okinakereba narimasen.",
        indonesian: "Besok saya harus bangun pagi.",
      },
      {
        segments: [
          { text: "毎日", reading: "まいにち" },
          { text: " " },
          { text: "漢字", reading: "かんじ" },
          { text: "を " },
          { text: "覚", reading: "おぼ" },
          { text: "えなければなりません。" },
        ],
        plainJp: "まいにち かんじを おぼえなければなりません。",
        romaji: "Mainichi kanji o oboenakereba narimasen.",
        indonesian: "Setiap hari harus menghafal Kanji.",
      },
    ],
    quizzes: [
      {
        id: "n4q-2",
        prompt: "Lengkapi kalimat 'Saya harus pergi ke kantor':",
        beforeBlank: "かいしゃへ ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "いかなければなりません",
            isCorrect: true,
            explanation: "Benar! いかない → いかなければなりません (harus pergi).",
          },
          {
            id: "b",
            label: "いくなければなりません",
            isCorrect: false,
            explanation: "Harus memakai akar bentuk-ない (いか), bukan bentuk kamus (いく).",
          },
          {
            id: "c",
            label: "いってみます",
            isCorrect: false,
            explanation: "いってみます berarti 'coba pergi', bukan 'harus pergi'.",
          },
        ],
      },
    ],
  },
  {
    id: "n4-kotogadekiru",
    pattern: "〜ことができる",
    titleId: "Kemampuan / Bisa Melakukan",
    summaryId:
      "Menyatakan kemampuan atau izin melakukan sesuatu dengan menempelkan ことができます setelah kata kerja bentuk kamus.",
    formula: "[Kata Kerja Bentuk Kamus] + ことができます",
    examples: [
      {
        segments: [
          { text: "日本語", reading: "にほんご" },
          { text: "を " },
          { text: "話", reading: "はな" },
          { text: "すことができます。" },
        ],
        plainJp: "にほんごを はなすことができます。",
        romaji: "Nihongo o hanasu koto ga dekimasu.",
        indonesian: "Saya bisa berbicara bahasa Jepang.",
      },
      {
        segments: [
          { text: "漢字", reading: "かんじ" },
          { text: "を " },
          { text: "書", reading: "か" },
          { text: "くことができます。" },
        ],
        plainJp: "かんじを かくことができます。",
        romaji: "Kanji o kaku koto ga dekimasu.",
        indonesian: "Saya bisa menulis Kanji.",
      },
    ],
    quizzes: [
      {
        id: "n4q-3",
        prompt: "Pilih pola yang benar untuk 'Saya bisa membaca koran Jepang':",
        beforeBlank: "にほんの しんぶんを ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "よむことができます",
            isCorrect: true,
            explanation: "Tepat! Bentuk kamus よむ + ことができます = bisa membaca.",
          },
          {
            id: "b",
            label: "よみますことができます",
            isCorrect: false,
            explanation: "Sebelum ことができます harus memakai bentuk kamus (よむ), bukan bentuk ます.",
          },
          {
            id: "c",
            label: "よんでことができます",
            isCorrect: false,
            explanation: "Bentuk-て tidak dipakai sebelum ことができます.",
          },
        ],
      },
    ],
  },
];

export const JLPT_N4_SECTIONS: {
  id: JlptSectionId;
  title: string;
  subtitle: string;
  durationSeconds: number;
}[] = [
  { id: "mojigoi", title: "Sesi 1: Mojigoi N4", subtitle: "Kanji & Kosakata", durationSeconds: 5 * 60 },
  { id: "bunpou_dokkai", title: "Sesi 2: Bunpou & Dokkai N4", subtitle: "Tata Bahasa & Bacaan", durationSeconds: 8 * 60 },
  { id: "choukai", title: "Sesi 3: Choukai N4", subtitle: "Mendengar (1x putar)", durationSeconds: 5 * 60 },
];

export const JLPT_N4_QUESTIONS: JlptQuestion[] = [
  {
    id: "n4e-1",
    section: "mojigoi",
    promptId: "Apa cara baca kata '旅行'?",
    options: [
      { id: "a", label: "りょこう (ryokou)", isCorrect: true },
      { id: "b", label: "たびこう (tabikou)", isCorrect: false },
      { id: "c", label: "りょうこう (ryoukou)", isCorrect: false },
      { id: "d", label: "かいしゃ (kaisha)", isCorrect: false },
    ],
    explanation: "旅行 dibaca りょこう (ryokou) yang berarti perjalanan/wisata.",
  },
  {
    id: "n4e-2",
    section: "mojigoi",
    promptId: "Pilih Kanji untuk 'てんいん' (Pegawai toko):",
    options: [
      { id: "a", label: "会社", isCorrect: false },
      { id: "b", label: "店員", isCorrect: true },
      { id: "c", label: "病院", isCorrect: false },
      { id: "d", label: "映画", isCorrect: false },
    ],
    explanation: "店 (toko) + 員 (anggota/staf) = 店員 (pegawai toko).",
  },
  {
    id: "n4e-3",
    section: "bunpou_dokkai",
    promptId: "Lengkapi kalimat: 'テストがありますから、べんきょう____。'",
    options: [
      { id: "a", label: "しなければなりません", isCorrect: true },
      { id: "b", label: "してみてあります", isCorrect: false },
      { id: "c", label: "することがみます", isCorrect: false },
      { id: "d", label: "しませんでした", isCorrect: false },
    ],
    explanation: "Karena ada ujian, maka 'harus belajar' (べんきょうしなければなりません).",
  },
  {
    id: "n4e-4",
    section: "bunpou_dokkai",
    passageSegments: [
      { text: "来月", reading: "らいげつ" },
      { text: " " },
      { text: "友達", reading: "ともだち" },
      { text: "と " },
      { text: "京都", reading: "きょうと" },
      { text: "へ " },
      { text: "旅行", reading: "りょこう" },
      { text: "します。まだ 行ったことがありませんから、とても " },
      { text: "楽", reading: "たの" },
      { text: "しみです。" },
    ],
    promptId: "Sudah pernahkah pembicara pergi ke Kyoto sebelumnya?",
    options: [
      { id: "a", label: "Sudah sering ke Kyoto", isCorrect: false },
      { id: "b", label: "Belum pernah sama sekali", isCorrect: true },
      { id: "c", label: "Pernah pergi bulan lalu", isCorrect: false },
      { id: "d", label: "Tinggal di Kyoto", isCorrect: false },
    ],
    explanation: "'まだ行ったことがありません' berarti 'belum pernah pergi ke sana'.",
  },
  {
    id: "n4e-5",
    section: "choukai",
    audioText: "この 漢字を 読んでみても いいですか。",
    promptId: "Dengarkan audio (1x putar). Apa maksud pembicara?",
    options: [
      { id: "a", label: "Meminta izin untuk mencoba membaca Kanji ini", isCorrect: true },
      { id: "b", label: "Menolak menulis Kanji ini", isCorrect: false },
      { id: "c", label: "Menanyakan arti Kanji kemarin", isCorrect: false },
      { id: "d", label: "Memberitahu bahwa Kanjinya terlalu kecil", isCorrect: false },
    ],
    explanation: "読んでみる (mencoba membaca) + てもいいですか (bolehkah saya ...?).",
  },
  {
    id: "n4e-6",
    section: "choukai",
    audioText: "わたしの 兄は 日本語で メールを 書くことが できます。",
    promptId: "Dengarkan audio. Apa kemampuan kakak laki-laki pembicara?",
    options: [
      { id: "a", label: "Bisa memasak masakan Jepang", isCorrect: false },
      { id: "b", label: "Bisa menulis email dalam bahasa Jepang", isCorrect: true },
      { id: "c", label: "Bisa menyetir kereta listrik", isCorrect: false },
      { id: "d", label: "Bisa mengajar di perusahaan", isCorrect: false },
    ],
    explanation: "日本語でメールを書くことができます = bisa menulis email berbahasa Jepang.",
  },
];
