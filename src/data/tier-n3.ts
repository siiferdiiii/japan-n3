import { GrammarN5Lesson, JlptQuestion, JlptSectionId, KanjiN5Item } from "@/types/learning";

export const KANJI_N3_DATA: KanjiN5Item[] = [
  {
    id: "n3-ketsu",
    char: "決",
    meaningId: "Memutuskan / Menentukan",
    onyomi: "ケツ",
    kunyomi: "き(める) / き(まる)",
    group: "Keputusan & Ekonomi",
    radicals: [
      { symbol: "氵", nameId: "Air mengalir" },
      { symbol: "夬", nameId: "Membuka bendungan" },
    ],
    mnemonic: "Membuka aliran air bendungan—sekali diputuskan, air langsung mengalir tegas.",
    examples: [
      { word: "決定", reading: "けってい", meaning: "Keputusan" },
      { word: "決める", reading: "きめる", meaning: "Memutuskan" },
    ],
    strokes: [
      { d: "M 20 24 L 30 32", points: [{ x: 20, y: 24 }, { x: 25, y: 28 }, { x: 30, y: 32 }] },
      { d: "M 16 46 L 28 54", points: [{ x: 16, y: 46 }, { x: 22, y: 50 }, { x: 28, y: 54 }] },
      { d: "M 18 82 L 30 62", points: [{ x: 18, y: 82 }, { x: 24, y: 72 }, { x: 30, y: 62 }] },
      { d: "M 42 32 L 78 32 L 74 52", points: [{ x: 42, y: 32 }, { x: 78, y: 32 }, { x: 74, y: 52 }] },
      { d: "M 36 52 L 86 52", points: [{ x: 36, y: 52 }, { x: 61, y: 52 }, { x: 86, y: 52 }] },
      { d: "M 58 16 C 58 50 50 70 34 84", points: [{ x: 58, y: 16 }, { x: 54, y: 54 }, { x: 34, y: 84 }] },
      { d: "M 58 52 C 68 68 76 78 86 84", points: [{ x: 58, y: 52 }, { x: 72, y: 70 }, { x: 86, y: 84 }] },
    ],
  },
  {
    id: "n3-tei",
    char: "定",
    meaningId: "Tetap / Pasti",
    onyomi: "テイ / ジョウ",
    kunyomi: "さだ(める)",
    group: "Keputusan & Ekonomi",
    radicals: [
      { symbol: "宀", nameId: "Atap rumah" },
      { symbol: "疋", nameId: "Kaki berdiri mantap" },
    ],
    mnemonic: "Berdiri mantap di dalam atap rumah—posisi yang sudah pasti dan tetap.",
    examples: [
      { word: "予定", reading: "よてい", meaning: "Rencana / Jadwal" },
      { word: "決定", reading: "けってい", meaning: "Keputusan" },
    ],
    strokes: [
      { d: "M 50 14 L 50 24", points: [{ x: 50, y: 14 }, { x: 50, y: 19 }, { x: 50, y: 24 }] },
      { d: "M 22 26 L 22 40", points: [{ x: 22, y: 26 }, { x: 22, y: 33 }, { x: 22, y: 40 }] },
      { d: "M 22 26 L 80 26 L 76 38", points: [{ x: 22, y: 26 }, { x: 80, y: 26 }, { x: 76, y: 38 }] },
      { d: "M 28 42 L 72 42", points: [{ x: 28, y: 42 }, { x: 50, y: 42 }, { x: 72, y: 42 }] },
      { d: "M 50 42 L 50 76", points: [{ x: 50, y: 42 }, { x: 50, y: 59 }, { x: 50, y: 76 }] },
      { d: "M 50 58 L 74 58", points: [{ x: 50, y: 58 }, { x: 62, y: 58 }, { x: 74, y: 58 }] },
      { d: "M 34 52 C 32 68 26 78 18 86", points: [{ x: 34, y: 52 }, { x: 28, y: 70 }, { x: 18, y: 86 }] },
      { d: "M 30 68 L 84 84", points: [{ x: 30, y: 68 }, { x: 57, y: 76 }, { x: 84, y: 84 }] },
    ],
  },
  {
    id: "n3-yaku",
    char: "約",
    meaningId: "Janji / Kira-kira",
    onyomi: "ヤク",
    kunyomi: "つづ(める)",
    group: "Keputusan & Ekonomi",
    radicals: [
      { symbol: "糸", nameId: "Benang ikatan" },
      { symbol: "勺", nameId: "Sendok pengikat" },
    ],
    mnemonic: "Benang (糸) yang mengikat dua orang menjadi sebuah janji.",
    examples: [
      { word: "約束", reading: "やくそく", meaning: "Janji" },
      { word: "予約", reading: "よやく", meaning: "Reservasi" },
    ],
    strokes: [
      { d: "M 32 16 L 20 34 L 34 36", points: [{ x: 32, y: 16 }, { x: 20, y: 34 }, { x: 34, y: 36 }] },
      { d: "M 38 26 L 20 52 L 38 50", points: [{ x: 38, y: 26 }, { x: 20, y: 52 }, { x: 38, y: 50 }] },
      { d: "M 36 44 L 42 54", points: [{ x: 36, y: 44 }, { x: 39, y: 49 }, { x: 42, y: 54 }] },
      { d: "M 30 52 L 30 86", points: [{ x: 30, y: 52 }, { x: 30, y: 69 }, { x: 30, y: 86 }] },
      { d: "M 20 64 L 16 80", points: [{ x: 20, y: 64 }, { x: 18, y: 72 }, { x: 16, y: 80 }] },
      { d: "M 38 62 L 42 74", points: [{ x: 38, y: 62 }, { x: 40, y: 68 }, { x: 42, y: 74 }] },
      { d: "M 60 16 C 56 32 50 44 44 52", points: [{ x: 60, y: 16 }, { x: 52, y: 36 }, { x: 44, y: 52 }] },
      { d: "M 54 34 L 82 34 C 82 64 78 80 66 84 L 56 78", points: [{ x: 54, y: 34 }, { x: 82, y: 34 }, { x: 76, y: 76 }, { x: 56, y: 78 }] },
      { d: "M 54 54 L 64 64", points: [{ x: 54, y: 54 }, { x: 59, y: 59 }, { x: 64, y: 64 }] },
    ],
  },
  {
    id: "n3-soku",
    char: "束",
    meaningId: "Ikatan / Bundel",
    onyomi: "ソク",
    kunyomi: "たば",
    group: "Keputusan & Ekonomi",
    radicals: [
      { symbol: "木", nameId: "Kayu" },
      { symbol: "口", nameId: "Tali pengikat" },
    ],
    mnemonic: "Batang kayu (木) yang diikat melingkar di bagian tengahnya (口).",
    examples: [
      { word: "約束", reading: "やくそく", meaning: "Janji" },
      { word: "花束", reading: "はなたば", meaning: "Buket bunga" },
    ],
    strokes: [
      { d: "M 22 28 L 78 28", points: [{ x: 22, y: 28 }, { x: 50, y: 28 }, { x: 78, y: 28 }] },
      { d: "M 26 40 L 26 58", points: [{ x: 26, y: 40 }, { x: 26, y: 49 }, { x: 26, y: 58 }] },
      { d: "M 26 40 L 74 40 L 74 58", points: [{ x: 26, y: 40 }, { x: 74, y: 40 }, { x: 74, y: 58 }] },
      { d: "M 26 58 L 74 58", points: [{ x: 26, y: 58 }, { x: 50, y: 58 }, { x: 74, y: 58 }] },
      { d: "M 50 14 L 50 86", points: [{ x: 50, y: 14 }, { x: 50, y: 50 }, { x: 50, y: 86 }] },
      { d: "M 50 58 L 18 82", points: [{ x: 50, y: 58 }, { x: 34, y: 70 }, { x: 18, y: 82 }] },
      { d: "M 50 58 L 82 82", points: [{ x: 50, y: 58 }, { x: 66, y: 70 }, { x: 82, y: 82 }] },
    ],
  },
];

export const GRAMMAR_N3_DATA: GrammarN5Lesson[] = [
  {
    id: "n3-younisuru",
    pattern: "〜ようにする",
    titleId: "Berusaha Membiasakan Diri",
    summaryId:
      "Menyatakan usaha sadar dan berkelanjutan untuk melakukan atau menghindari suatu kebiasaan ('berusaha agar ...').",
    formula: "[Kata Kerja Kamus / Bentuk-ない] + ようにしています",
    examples: [
      {
        segments: [
          { text: "毎日", reading: "まいにち" },
          { text: " " },
          { text: "日本語", reading: "にほんご" },
          { text: "を " },
          { text: "聞", reading: "き" },
          { text: "くようにしています。" },
        ],
        plainJp: "まいにち にほんごを きくようにしています。",
        romaji: "Mainichi nihongo o kiku you ni shiteimasu.",
        indonesian: "Saya berusaha mendengarkan bahasa Jepang setiap hari.",
      },
      {
        segments: [
          { text: "夜", reading: "よる" },
          { text: " " },
          { text: "遅", reading: "おそ" },
          { text: "く " },
          { text: "食", reading: "た" },
          { text: "べないようにしています。" },
        ],
        plainJp: "よる おそく たべないようにしています。",
        romaji: "Yoru osoku tabenai you ni shiteimasu.",
        indonesian: "Saya berusaha untuk tidak makan larut malam.",
      },
    ],
    quizzes: [
      {
        id: "n3q-1",
        prompt: "Lengkapi kalimat 'Saya berusaha olahraga setiap pagi':",
        beforeBlank: "まいあさ うんどうを ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "するようにしています",
            isCorrect: true,
            explanation: "Tepat! Bentuk kamus する + ようにしています = berusaha membiasakan.",
          },
          {
            id: "b",
            label: "してようにしています",
            isCorrect: false,
            explanation: "Bentuk-て tidak dipakai sebelum ようにする.",
          },
          {
            id: "c",
            label: "したようにしています",
            isCorrect: false,
            explanation: "Untuk kebiasaan yang diusahakan, gunakan bentuk kamus/ない, bukan lampau.",
          },
        ],
      },
    ],
  },
  {
    id: "n3-kotoninaru",
    pattern: "〜ことになる",
    titleId: "Diputuskan / Ditetapkan Bahwa",
    summaryId:
      "Menyatakan keputusan yang datang dari luar diri pembicara (aturan perusahaan, sekolah, atau kesepakatan bersama), bukan keputusan pribadi.",
    formula: "[Kata Kerja Kamus / Bentuk-ない] + ことになりました",
    examples: [
      {
        segments: [
          { text: "来月", reading: "らいげつ" },
          { text: " " },
          { text: "東京", reading: "とうきょう" },
          { text: "で " },
          { text: "働", reading: "はたら" },
          { text: "くことになりました。" },
        ],
        plainJp: "らいげつ とうきょうで はたらくことになりました。",
        romaji: "Raigetsu Toukyou de hataraku koto ni narimashita.",
        indonesian: "Sudah diputuskan bahwa bulan depan saya bekerja di Tokyo.",
      },
      {
        segments: [
          { text: "会議", reading: "かいぎ" },
          { text: "は " },
          { text: "中止", reading: "ちゅうし" },
          { text: "になることになりました。" },
        ],
        plainJp: "かいぎは ちゅうしに なることになりました。",
        romaji: "Kaigi wa chuushi ni naru koto ni narimashita.",
        indonesian: "Diputuskan bahwa rapat dibatalkan.",
      },
    ],
    quizzes: [
      {
        id: "n3q-2",
        prompt: "Pilih ungkapan saat perusahaan memutuskan kamu pindah ke Osaka:",
        beforeBlank: "おおさかへ いく ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "ことになりました",
            isCorrect: true,
            explanation: "Benar! ことになりました menunjukkan keputusan dari pihak luar/organisasi.",
          },
          {
            id: "b",
            label: "ことができます",
            isCorrect: false,
            explanation: "ことができます menyatakan kemampuan, bukan keputusan.",
          },
          {
            id: "c",
            label: "てみます",
            isCorrect: false,
            explanation: "てみます berarti mencoba.",
          },
        ],
      },
    ],
  },
  {
    id: "n3-teshimau",
    pattern: "〜てしまう",
    titleId: "Terlanjur / Selesai Tuntas",
    summaryId:
      "Memiliki dua nuansa penting di N3: (1) melakukan sesuatu secara tuntas sampai habis, dan (2) penyesalan karena tidak sengaja/terlanjur terjadi.",
    formula: "[Kata Kerja Bentuk-て] + しまいました",
    examples: [
      {
        segments: [
          { text: "約束", reading: "やくそく" },
          { text: "の " },
          { text: "時間", reading: "じかん" },
          { text: "を " },
          { text: "忘", reading: "わす" },
          { text: "れてしまいました。" },
        ],
        plainJp: "やくそくの じかんを わすれてしまいました。",
        romaji: "Yakusoku no jikan o wasurete shimaimashita.",
        indonesian: "Saya terlanjur lupa waktu janji (menyesal).",
      },
      {
        segments: [
          { text: "この " },
          { text: "本", reading: "ほん" },
          { text: "を " },
          { text: "全部", reading: "ぜんぶ" },
          { text: " " },
          { text: "読", reading: "よ" },
          { text: "んでしまいました。" },
        ],
        plainJp: "この ほんを ぜんぶ よんでしまいました。",
        romaji: "Kono hon o zenbu yonde shimaimashita.",
        indonesian: "Saya sudah membaca habis seluruh buku ini.",
      },
    ],
    quizzes: [
      {
        id: "n3q-3",
        prompt: "Ubah menjadi 'Dompet saya terlanjur hilang (menyesal)':",
        beforeBlank: "さいふを ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "なくしてしまいました",
            isCorrect: true,
            explanation: "Tepat! なくす → なくして + しまいました menunjukkan penyesalan.",
          },
          {
            id: "b",
            label: "なくすしまいました",
            isCorrect: false,
            explanation: "Sebelum しまう wajib bentuk-て (なくして).",
          },
          {
            id: "c",
            label: "なくしてみる",
            isCorrect: false,
            explanation: "てみる berarti mencoba menghilangkan, kurang masuk akal.",
          },
        ],
      },
    ],
  },
];

export const JLPT_N3_SECTIONS: {
  id: JlptSectionId;
  title: string;
  subtitle: string;
  durationSeconds: number;
}[] = [
  { id: "mojigoi", title: "Sesi 1: Mojigoi N3", subtitle: "Kanji & Kosakata", durationSeconds: 6 * 60 },
  { id: "bunpou_dokkai", title: "Sesi 2: Bunpou & Dokkai N3", subtitle: "Tata Bahasa & Artikel", durationSeconds: 9 * 60 },
  { id: "choukai", title: "Sesi 3: Choukai N3", subtitle: "Mendengar Natural (1x)", durationSeconds: 6 * 60 },
];

export const JLPT_N3_QUESTIONS: JlptQuestion[] = [
  {
    id: "n3e-1",
    section: "mojigoi",
    promptId: "Bagaimana cara baca kata '決定'?",
    options: [
      { id: "a", label: "けってい (kettei)", isCorrect: true },
      { id: "b", label: "きめてい (kimetei)", isCorrect: false },
      { id: "c", label: "けつじょう (ketsujou)", isCorrect: false },
      { id: "d", label: "よてい (yotei)", isCorrect: false },
    ],
    explanation: "決定 dibaca けってい (kettei) yang berarti keputusan.",
  },
  {
    id: "n3e-2",
    section: "mojigoi",
    promptId: "Pilih Kanji yang tepat untuk 'やくそく' (Janji):",
    options: [
      { id: "a", label: "予定", isCorrect: false },
      { id: "b", label: "決定", isCorrect: false },
      { id: "c", label: "約束", isCorrect: true },
      { id: "d", label: "予約", isCorrect: false },
    ],
    explanation: "約 (mengikat) + 束 (ikatan) = 約束 (janji).",
  },
  {
    id: "n3e-3",
    section: "bunpou_dokkai",
    promptId: "Lengkapi kalimat: 'けんこうのために、まいにち あるく____。'",
    options: [
      { id: "a", label: "ようにしています", isCorrect: true },
      { id: "b", label: "てしまいました", isCorrect: false },
      { id: "c", label: "ことになりました", isCorrect: false },
      { id: "d", label: "ばかりでした", isCorrect: false },
    ],
    explanation: "Demi kesehatan, saya 'berusaha membiasakan' berjalan kaki setiap hari (ようにしています).",
  },
  {
    id: "n3e-4",
    section: "bunpou_dokkai",
    passageSegments: [
      { text: "会社", reading: "かいしゃ" },
      { text: "の " },
      { text: "決定", reading: "けってい" },
      { text: "で、" },
      { text: "来月", reading: "らいげつ" },
      { text: "から " },
      { text: "大阪", reading: "おおさか" },
      { text: "へ 行くことになりました。少し 不安ですが、毎日 " },
      { text: "頑張", reading: "がんば" },
      { text: "ろうと思います。" },
    ],
    promptId: "Mengapa penulis akan pergi ke Osaka bulan depan?",
    options: [
      { id: "a", label: "Keinginan berlibur sendiri", isCorrect: false },
      { id: "b", label: "Keputusan dari perusahaan", isCorrect: true },
      { id: "c", label: "Mengikuti ajakan teman kuliah", isCorrect: false },
      { id: "d", label: "Lupa jadwal rapat", isCorrect: false },
    ],
    explanation: "Tertulis '会社の決定で...行くことになりました' (Atas keputusan perusahaan...).",
  },
  {
    id: "n3e-5",
    section: "choukai",
    audioText: "あ、すみません。大事な 資料を 家に 忘れてきてしまいました。",
    promptId: "Dengarkan audio (1x putar). Masalah apa yang dialami pembicara?",
    options: [
      { id: "a", label: "Terlanjur lupa membawa dokumen penting dari rumah", isCorrect: true },
      { id: "b", label: "Sudah menyelesaikan seluruh dokumen lebih awal", isCorrect: false },
      { id: "c", label: "Membeli dokumen baru di stasiun", isCorrect: false },
      { id: "d", label: "Menolak menghadiri rapat hari ini", isCorrect: false },
    ],
    explanation: "大事な資料を家に忘れてきてしまいました = terlanjur lupa membawa dokumen penting dari rumah.",
  },
  {
    id: "n3e-6",
    section: "choukai",
    audioText: "健康のために、なるべく 甘い 飲み物を 飲まないようにしています。",
    promptId: "Dengarkan audio. Kebiasaan apa yang sedang diusahakan pembicara?",
    options: [
      { id: "a", label: "Minum kopi manis setiap pagi", isCorrect: false },
      { id: "b", label: "Berusaha tidak minum minuman manis demi kesehatan", isCorrect: true },
      { id: "c", label: "Berhenti makan siang di perusahaan", isCorrect: false },
      { id: "d", label: "Selalu membeli minuman dingin di konbini", isCorrect: false },
    ],
    explanation: "飲まないようにしています = berusaha untuk tidak meminum (minuman manis).",
  },
];
