import { GrammarN5Lesson } from "@/types/learning";
import { GRAMMAR_N5_PARTICLES } from "@/data/n5/grammar-n5-particles";
import { GRAMMAR_N5_FORMS } from "@/data/n5/grammar-n5-forms";

const GRAMMAR_N5_CORE: GrammarN5Lesson[] = [
  {
    id: "g-wa-desu",
    pattern: "〜は 〜です",
    titleId: "Topik Kalimat & Pernyataan Sopan",
    summaryId:
      "Digunakan untuk menyatakan identitas, sifat, atau status suatu topik secara sopan. Partikel は ditulis 'ha' tetapi selalu dibaca 'wa'.",
    formula: "[Subjek/Topik] + は + [Kata Benda/Sifat] + です",
    contextHook: "Dipakai setiap kali memperkenalkan diri, menjelaskan benda, atau menyatakan fakta secara sopan.",
    compareNote: {
      otherPattern: "〜が (ga)",
      differenceId: "は menandai topik umum kalimat ('Soal saya...'), sedangkan が menyorot subjek baru atau penekanan spesifik ('SIAPA yang datang?').",
    },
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
      {
        id: "gq-1b",
        prompt: "Ubah ke bentuk negatif sopan: 'Dia bukan guru' → 'たなかさんは せんせい ____。'",
        beforeBlank: "たなかさんは せんせい ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "ではありません",
            isCorrect: true,
            explanation: "Tepat! Bentuk negatif sopan dari です adalah ではありません / じゃありません.",
          },
          {
            id: "b",
            label: "ですか",
            isCorrect: false,
            explanation: "ですか digunakan untuk bertanya, bukan menyangkal.",
          },
          {
            id: "c",
            label: "をです",
            isCorrect: false,
            explanation: "を tidak bisa digabung langsung dengan です.",
          },
        ],
      },
      {
        id: "gq-1c",
        prompt: "Lengkapi kalimat tanya tentang harga: 'この りんごは いくら ____。'",
        beforeBlank: "この りんごは いくら ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "ですか",
            isCorrect: true,
            explanation: "Benar! Menambahkan か di akhir です mengubah kalimat menjadi pertanyaan.",
          },
          {
            id: "b",
            label: "です",
            isCorrect: false,
            explanation: "Tanpa か, kalimat berakhir sebagai pernyataan biasa.",
          },
          {
            id: "c",
            label: "ますか",
            isCorrect: false,
            explanation: "ますか dipakai untuk kata kerja, bukan kata benda/tanya いくら.",
          },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kata acak berikut menjadi kalimat sopan yang tepat:",
      indonesianHint: "Guru Tanaka adalah orang Jepang.",
      tokens: ["たなかさんは", "にほんじんです", "。"],
      starIndex: 1,
      explanation: "Urutan kalimat sopan: [Topik + は] → [Predikat + です].",
    },
  },
  {
    id: "g-wo-verb",
    pattern: "〜を 〜ます",
    titleId: "Menandai Objek Langsung",
    summaryId:
      "Partikel を (dibaca 'o') diletakkan setelah kata benda yang dikenai tindakan langsung oleh kata kerja bentuk sopan (〜ます).",
    formula: "[Objek] + を + [Kata Kerja ます]",
    contextHook: "Dipakai saat melakukan aksi langsung ke suatu benda (makan roti, minum air, baca buku).",
    compareNote: {
      otherPattern: "〜が (ga)",
      differenceId: "を dipakai bersama kata kerja aktif yang butuh objek (makan, minum, beli), sedangkan が dipakai untuk keberadaan (ある/いる) atau kesukaan (すき).",
    },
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
      {
        id: "gq-2b",
        prompt: "Pilih kata kerja dan partikel tepat untuk 'Menonton film': 'えいが ____。'",
        beforeBlank: "えいが ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "を みます",
            isCorrect: true,
            explanation: "Betul! えいが (film) adalah objek langsung → を + みます (menonton).",
          },
          {
            id: "b",
            label: "に ききます",
            isCorrect: false,
            explanation: "ききます berarti mendengar, bukan menonton film.",
          },
          {
            id: "c",
            label: "で のみます",
            isCorrect: false,
            explanation: "のみます berarti minum.",
          },
        ],
      },
    ],
    scramble: {
      promptId: "Susun potongan kata menjadi kalimat 'Setiap pagi saya minum kopi':",
      indonesianHint: "Setiap pagi saya minum kopi.",
      tokens: ["まいあさ", "コーヒーを", "のみます", "。"],
      starIndex: 1,
      explanation: "Keterangan waktu (まいあさ) di depan, lalu objek (コーヒーを), dan kata kerja selalu di akhir kalimat.",
    },
  },
  {
    id: "g-he-ni-go",
    pattern: "〜へ / 〜に 行きます",
    titleId: "Arah Tujuan Pergi & Datang",
    summaryId:
      "Partikel へ (dibaca 'e') atau に digunakan setelah nama tempat untuk menunjukkan tujuan pergerakan seperti 行きます (pergi) atau 来ます (datang).",
    formula: "[Nama Tempat] + へ / に + 行きます / 来ます",
    contextHook: "Dipakai saat menceritakan ke mana kamu pergi, datang, atau pulang ke rumah/negara asal.",
    compareNote: {
      otherPattern: "〜で (de)",
      differenceId: "へ/に menunjuk arah tujuan perpindahan ('pergi KE stasiun'), sedangkan で menunjuk lokasi aktivitas ('makan DI stasiun').",
    },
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
      {
        id: "gq-3b",
        prompt: "Lengkapi kalimat: '来週、友達 ____ 国へ 帰ります。' (Pulang bersama teman)",
        beforeBlank: "友達 ",
        afterBlank: " 国へ 帰ります。",
        options: [
          {
            id: "a",
            label: "と",
            isCorrect: true,
            explanation: "Benar! Partikel と menandai 'bersama (teman)'.",
          },
          {
            id: "b",
            label: "を",
            isCorrect: false,
            explanation: "を menandai objek langsung kata kerja transitif.",
          },
          {
            id: "c",
            label: "に",
            isCorrect: false,
            explanation: "Tujuan '国へ' sudah memakai へ; pendamping aksi memakai と.",
          },
        ],
      },
    ],
    scramble: {
      promptId: "Susun menjadi kalimat 'Saya pergi ke sekolah bersama teman':",
      indonesianHint: "Pergi ke sekolah bersama teman.",
      tokens: ["ともだちと", "がっこうへ", "いきます", "。"],
      starIndex: 1,
      explanation: "Pendamping (ともだちと) + tujuan (がっこうへ) + kata kerja gerak di akhir (いきます).",
    },
  },
  {
    id: "g-de-place-tool",
    pattern: "〜で 〜ます",
    titleId: "Tempat Aktivitas & Alat/Transportasi",
    summaryId:
      "Partikel で punya dua fungsi utama di N5: (1) tempat terjadinya suatu aksi/kegiatan, dan (2) alat atau kendaraan yang dipakai.",
    formula: "[Tempat Aksi / Kendaraan] + で + [Kata Kerja]",
    contextHook: "Dipakai untuk menyebut lokasi tempat suatu kegiatan terjadi atau alat/transportasi yang dipakai.",
    compareNote: {
      otherPattern: "〜に (ni) untuk tempat",
      differenceId: "Pakai で jika di tempat itu ada aksi aktif (belajar, makan, bekerja). Pakai に hanya jika menyatakan keberadaan pasif (ada di kelas: います/あります).",
    },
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
      {
        id: "gq-4b",
        prompt: "Pilih partikel tempat aksi: 'perpustakaan ____ benkyou shimasu' (Belajar di perpustakaan)",
        beforeBlank: "としょかん ",
        afterBlank: " べんきょうします。",
        options: [
          {
            id: "a",
            label: "で",
            isCorrect: true,
            explanation: "Tepat! で menandai lokasi terjadinya aktivitas aktif (belajar, makan, bekerja).",
          },
          {
            id: "b",
            label: "へ",
            isCorrect: false,
            explanation: "へ menandai arah tujuan pergi, bukan tempat berlangsungnya aktivitas.",
          },
          {
            id: "c",
            label: "を",
            isCorrect: false,
            explanation: "を menandai objek langsung.",
          },
        ],
      },
    ],
    scramble: {
      promptId: "Susun menjadi 'Membaca koran di kafe naik kereta':",
      indonesianHint: "Saya membaca koran di kafe.",
      tokens: ["カフェで", "しんぶんを", "よみます", "。"],
      starIndex: 1,
      explanation: "Tempat aktivitas (カフェで) diikuti objek (しんぶんを) dan aksi (よみます).",
    },
  },
  {
    id: "g-te-kudasai",
    pattern: "〜てください",
    titleId: "Bentuk-て & Permintaan Sopan",
    summaryId:
      "Mengubah kata kerja ke bentuk-て lalu ditambah ください digunakan untuk meminta seseorang melakukan sesuatu dengan sopan ('Tolong ...').",
    formula: "[Kata Kerja Bentuk-て] + ください",
    contextHook: "Sangat berguna saat meminta tolong teman, guru, atau petugas dengan sopan.",
    compareNote: {
      otherPattern: "〜を ください",
      differenceId: "Setelah kata benda pakai をください ('Tolong berikan kopi'). Setelah kata kerja wajib bentuk-て + ください ('Tolong tunggu').",
    },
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
      {
        id: "gq-5b",
        prompt: "Ubah 書きます (menulis) menjadi 'Tolong tulis nama di sini':",
        beforeBlank: "ここに なまえを ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "かいてください",
            isCorrect: true,
            explanation: "Betul! 書きます (akhiran -き) berubah menjadi いて → かいてください.",
          },
          {
            id: "b",
            label: "かきてください",
            isCorrect: false,
            explanation: "Akhiran -き grup I berubah jadi -いて, bukan -きて.",
          },
          {
            id: "c",
            label: "かんでください",
            isCorrect: false,
            explanation: "Akhiran -んで berasal dari -び/-み/-に, bukan -き.",
          },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat permintaan sopan berikut:",
      indonesianHint: "Tolong tulis nama Anda di sini.",
      tokens: ["ここに", "なまえを", "かいて", "ください"],
      starIndex: 2,
      explanation: "Lokasi (ここに) + objek (なまえを) + bentuk-て (かいて) + ください.",
    },
  },
  {
    id: "g-mashita-masen",
    pattern: "〜ません / 〜ました",
    titleId: "Bentuk Negatif & Lampau Sopan",
    summaryId:
      "Akhiran kata kerja sopan berubah menjadi 〜ません untuk menyangkal (tidak), dan 〜ました untuk menyatakan kejadian yang sudah selesai (lampau).",
    formula: "[Akar Kata Kerja] + ません (tidak) / ました (sudah)",
    contextHook: "Dipakai untuk membedakan rencana/kebiasaan masa kini, penolakan, dan kegiatan yang sudah lewat.",
    compareNote: {
      otherPattern: "〜ませんでした",
      differenceId: "ません = tidak (sekarang/akan datang). ませんでした = kemarin tidak melakukan (negatif lampau).",
    },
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
      {
        id: "gq-6b",
        prompt: "Ubah ke bentuk lampau negatif ('Kemarin tidak makan'): 'きのう ごはんを ____。'",
        beforeBlank: "きのう ごはんを ",
        afterBlank: "。",
        options: [
          {
            id: "a",
            label: "たべませんでした",
            isCorrect: true,
            explanation: "Benar! Lampau negatif sopan adalah 〜ませんでした (tidak/belum makan kemarin).",
          },
          {
            id: "b",
            label: "たべません",
            isCorrect: false,
            explanation: "たべません adalah negatif present/akan datang, belum menandai lampau.",
          },
          {
            id: "c",
            label: "たべました",
            isCorrect: false,
            explanation: "たべました berarti sudah makan (positif lampau).",
          },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat lampau negatif berikut:",
      indonesianHint: "Kemarin saya tidak menonton televisi.",
      tokens: ["きのう", "テレビを", "みませんでした", "。"],
      starIndex: 1,
      explanation: "Waktu lampau (きのう) + objek (テレビを) + bentuk lampau negatif (みませんでした).",
    },
  },
];

export const GRAMMAR_N5_DATA: GrammarN5Lesson[] = [
  ...GRAMMAR_N5_CORE,
  ...GRAMMAR_N5_PARTICLES,
  ...GRAMMAR_N5_FORMS,
];
