import { GrammarN5Lesson } from "@/types/learning";

export const GRAMMAR_N5_DATA: GrammarN5Lesson[] = [
  {
    id: "g-wa-desu",
    pattern: "〜は 〜です",
    titleId: "Topik Kalimat & Pernyataan Sopan",
    summaryId:
      "Digunakan untuk menyatakan identitas, sifat, atau status suatu topik secara sopan. Partikel は ditulis 'ha' tetapi selalu dibaca 'wa'.",
    formula: "[Subjek/Topik] + は + [Kata Benda/Sifat] + です",
    examples: [
      {
        segments: [
          { text: "私", reading: "わたし" },
          { text: "は " },
          { text: "日本人", reading: "にほんじん" },
          { text: "です。" },
        ],
        plainJp: "わたしは にほんじんです。",
        romaji: "Watashi wa nihonjin desu.",
        indonesian: "Saya adalah orang Jepang.",
      },
      {
        segments: [
          { text: "この " },
          { text: "山", reading: "やま" },
          { text: "は " },
          { text: "高", reading: "たか" },
          { text: "いです。" },
        ],
        plainJp: "この やまは たかいです。",
        romaji: "Kono yama wa takai desu.",
        indonesian: "Gunung ini tinggi.",
      },
    ],
    quizzes: [
      {
        id: "gq-1",
        prompt: "Lengkapi kalimat perkenalan diri berikut:",
        beforeBlank: "わたし ",
        afterBlank: " がくせいです。",
        options: [
          {
            id: "a",
            label: "は (wa)",
            isCorrect: true,
            explanation: "Tepat! は (dibaca wa) menandai topik kalimat.",
          },
          {
            id: "b",
            label: "を (o)",
            isCorrect: false,
            explanation: "を dipakai untuk objek kata kerja, bukan topik sebelum です.",
          },
          {
            id: "c",
            label: "で (de)",
            isCorrect: false,
            explanation: "で dipakai untuk tempat aktivitas atau alat.",
          },
        ],
      },
    ],
  },
  {
    id: "g-wo-verb",
    pattern: "〜を 〜ます",
    titleId: "Menandai Objek Langsung",
    summaryId:
      "Partikel を (dibaca 'o') diletakkan setelah kata benda yang dikenai tindakan langsung oleh kata kerja bentuk sopan (〜ます).",
    formula: "[Objek] + を + [Kata Kerja ます]",
    examples: [
      {
        segments: [
          { text: "水", reading: "みず" },
          { text: "を " },
          { text: "飲", reading: "の" },
          { text: "みます。" },
        ],
        plainJp: "みずを のみます。",
        romaji: "Mizu o nomimasu.",
        indonesian: "Saya minum air.",
      },
      {
        segments: [
          { text: "本", reading: "ほん" },
          { text: "を " },
          { text: "買", reading: "か" },
          { text: "います。" },
        ],
        plainJp: "ほんを かいます。",
        romaji: "Hon o kaimasu.",
        indonesian: "Saya membeli buku.",
      },
    ],
    quizzes: [
      {
        id: "gq-2",
        prompt: "Pilih partikel yang benar untuk kalimat 'Saya makan roti':",
        beforeBlank: "パン ",
        afterBlank: " たべます。",
        options: [
          {
            id: "a",
            label: "が",
            isCorrect: false,
            explanation: "が menandai subjek, sedangkan roti adalah objek yang dimakan.",
          },
          {
            id: "b",
            label: "を",
            isCorrect: true,
            explanation: "Benar! パンを食べます = makan roti.",
          },
          {
            id: "c",
            label: "へ",
            isCorrect: false,
            explanation: "へ dipakai untuk arah tujuan pergi.",
          },
        ],
      },
    ],
  },
  {
    id: "g-he-ni-go",
    pattern: "〜へ / 〜に 行きます",
    titleId: "Arah Tujuan Pergi & Datang",
    summaryId:
      "Partikel へ (dibaca 'e') atau に digunakan setelah nama tempat untuk menunjukkan tujuan pergerakan seperti 行きます (pergi) atau 来ます (datang).",
    formula: "[Nama Tempat] + へ / に + 行きます / 来ます",
    examples: [
      {
        segments: [
          { text: "東京駅", reading: "とうきょうえき" },
          { text: "へ " },
          { text: "行", reading: "い" },
          { text: "きます。" },
        ],
        plainJp: "とうきょうえきへ いきます。",
        romaji: "Toukyou-eki e ikimasu.",
        indonesian: "Saya pergi ke Stasiun Tokyo.",
      },
      {
        segments: [
          { text: "日本", reading: "にほん" },
          { text: "に " },
          { text: "来", reading: "き" },
          { text: "ました。" },
        ],
        plainJp: "にほんに きました。",
        romaji: "Nihon ni kimashita.",
        indonesian: "Saya datang ke Jepang.",
      },
    ],
    quizzes: [
      {
        id: "gq-3",
        prompt: "Bagaimana cara membaca partikel へ dalam '駅へ行きます'?",
        beforeBlank: "えき ",
        afterBlank: " いきます。",
        options: [
          {
            id: "a",
            label: "Dibaca 'he'",
            isCorrect: false,
            explanation: "Huruf へ sebagai partikel arah tidak dibaca 'he'.",
          },
          {
            id: "b",
            label: "Dibaca 'e'",
            isCorrect: true,
            explanation: "Tepat! Partikel arah へ selalu dibaca 'e'.",
          },
          {
            id: "c",
            label: "Dibaca 'o'",
            isCorrect: false,
            explanation: "Yang dibaca 'o' adalah partikel objek を.",
          },
        ],
      },
    ],
  },
  {
    id: "g-de-place-tool",
    pattern: "〜で 〜ます",
    titleId: "Tempat Aktivitas & Alat/Transportasi",
    summaryId:
      "Partikel で punya dua fungsi utama di N5: (1) tempat terjadinya suatu aksi/kegiatan, dan (2) alat atau kendaraan yang dipakai.",
    formula: "[Tempat Aksi / Kendaraan] + で + [Kata Kerja]",
    examples: [
      {
        segments: [
          { text: "電車", reading: "でんしゃ" },
          { text: "で " },
          { text: "行", reading: "い" },
          { text: "きます。" },
        ],
        plainJp: "でんしゃで いきます。",
        romaji: "Densha de ikimasu.",
        indonesian: "Saya pergi naik kereta.",
      },
      {
        segments: [
          { text: "大学", reading: "だいがく" },
          { text: "で " },
          { text: "本", reading: "ほん" },
          { text: "を " },
          { text: "読", reading: "よ" },
          { text: "みます。" },
        ],
        plainJp: "だいがくで ほんを よみます。",
        romaji: "Daigaku de hon o yomimasu.",
        indonesian: "Saya membaca buku di universitas.",
      },
    ],
    quizzes: [
      {
        id: "gq-4",
        prompt: "Pilih partikel untuk 'Pergi ke sekolah naik bus':",
        beforeBlank: "バス ",
        afterBlank: " がっこうへ いきます。",
        options: [
          {
            id: "a",
            label: "で",
            isCorrect: true,
            explanation: "Benar! で menandai sarana transportasi (バスで = naik bus).",
          },
          {
            id: "b",
            label: "を",
            isCorrect: false,
            explanation: "を menandai objek langsung, bukan kendaraan.",
          },
          {
            id: "c",
            label: "は",
            isCorrect: false,
            explanation: "は menandai topik, bukan sarana transportasi.",
          },
        ],
      },
    ],
  },
  {
    id: "g-te-kudasai",
    pattern: "〜てください",
    titleId: "Bentuk-て & Permintaan Sopan",
    summaryId:
      "Mengubah kata kerja ke bentuk-て lalu ditambah ください digunakan untuk meminta seseorang melakukan sesuatu dengan sopan ('Tolong ...').",
    formula: "[Kata Kerja Bentuk-て] + ください",
    examples: [
      {
        segments: [
          { text: "ここを " },
          { text: "見", reading: "み" },
          { text: "てください。" },
        ],
        plainJp: "ここを みてください。",
        romaji: "Koko o mite kudasai.",
        indonesian: "Tolong lihat sebelah sini.",
      },
      {
        segments: [
          { text: "ゆっくり " },
          { text: "話", reading: "はな" },
          { text: "してください。" },
        ],
        plainJp: "ゆっくり はなしてください。",
        romaji: "Yukkuri hanashite kudasai.",
        indonesian: "Tolong bicara perlahan.",
      },
    ],
    quizzes: [
      {
        id: "gq-5",
        prompt: "Ubah kata 飲みます (minum) menjadi permintaan sopan 'Tolong minum':",
        beforeBlank: "みずを ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "のんでください",
            isCorrect: true,
            explanation: "Tepat! のみます → bentuk-て nya adalah のんで + ください.",
          },
          {
            id: "b",
            label: "のみてください",
            isCorrect: false,
            explanation: "Kata kerja akhiran -み berubah menjadi -んで (のんで), bukan -みて.",
          },
          {
            id: "c",
            label: "のむください",
            isCorrect: false,
            explanation: "Sebelum ください harus memakai bentuk-て, bukan bentuk kamus.",
          },
        ],
      },
    ],
  },
  {
    id: "g-mashita-masen",
    pattern: "〜ません / 〜ました",
    titleId: "Bentuk Negatif & Lampau Sopan",
    summaryId:
      "Akhiran kata kerja sopan berubah menjadi 〜ません untuk menyangkal (tidak), dan 〜ました untuk menyatakan kejadian yang sudah selesai (lampau).",
    formula: "[Akar Kata Kerja] + ません (tidak) / ました (sudah)",
    examples: [
      {
        segments: [
          { text: "今日", reading: "きょう" },
          { text: "は " },
          { text: "行", reading: "い" },
          { text: "きません。" },
        ],
        plainJp: "きょうは いきません。",
        romaji: "Kyou wa ikimasen.",
        indonesian: "Hari ini saya tidak pergi.",
      },
      {
        segments: [
          { text: "朝", reading: "あさ" },
          { text: "ごはんを " },
          { text: "食", reading: "た" },
          { text: "べました。" },
        ],
        plainJp: "あさごはんを たべました。",
        romaji: "Asagohan o tabemashita.",
        indonesian: "Saya sudah makan sarapan.",
      },
    ],
    quizzes: [
      {
        id: "gq-6",
        prompt: "Pilih bentuk lampau dari 'Saya membeli tiket kemarin':",
        beforeBlank: "きのう きっぷを ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "かいます",
            isCorrect: false,
            explanation: "かいます adalah bentuk sekarang/akan datang, padahal ada kata きのう (kemarin).",
          },
          {
            id: "b",
            label: "かいました",
            isCorrect: true,
            explanation: "Benar! かいました menandakan aksi membeli sudah dilakukan kemarin.",
          },
          {
            id: "c",
            label: "かいません",
            isCorrect: false,
            explanation: "かいません berarti 'tidak membeli' (present), bukan bentuk lampau.",
          },
        ],
      },
    ],
  },
];
