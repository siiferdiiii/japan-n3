import { GrammarN5Lesson } from "@/types/learning";

export const GRAMMAR_N5_PARTICLES: GrammarN5Lesson[] = [
  {
    id: "g-kore-sore-are",
    pattern: "これ・それ・あれ",
    titleId: "Kata Tunjuk Benda (Ini / Itu)",
    summaryId:
      "Dipakai berdiri sendiri menggantikan kata benda: これ (dekat pembicara), それ (dekat lawan bicara), あれ (jauh dari keduanya).",
    formula: "これ / それ / あれ + は + [Kata Benda] + です",
    contextHook: "Dipakai saat menunjuk barang di toko atau menanyakan nama benda yang belum diketahui.",
    compareNote: {
      otherPattern: "この・その・あの",
      differenceId: "これ/それ/あれ berdiri sendiri tanpa kata benda di belakangnya; この/その/あの wajib diikuti kata benda (この本).",
    },
    examples: [
      {
        segments: [{ text: "これ", colorIdx: 0 }, { text: "は " }, { text: "日本語", reading: "にほんご", colorIdx: 1 }, { text: "の " }, { text: "本", reading: "ほん", colorIdx: 2 }, { text: "です。" }],
        plainJp: "これは にほんごの ほんです。",
        romaji: "Kore wa nihongo no hon desu.",
        indonesian: "Ini adalah buku bahasa Jepang.",
      },
      {
        segments: [{ text: "あれ", colorIdx: 0 }, { text: "は " }, { text: "東京駅", reading: "とうきょうえき", colorIdx: 1 }, { text: "ですか。" }],
        plainJp: "あれは とうきょうえきですか。",
        romaji: "Are wa Toukyou-eki desu ka.",
        indonesian: "Apakah yang jauh di sana itu Stasiun Tokyo?",
      },
    ],
    quizzes: [
      {
        id: "gq-7",
        prompt: "Kamu menunjuk tas yang sedang dipegang oleh temanmu di depanmu:",
        beforeBlank: "",
        afterBlank: " は だれの かばんですか。",
        options: [
          { id: "a", label: "それ", isCorrect: true, explanation: "Tepat! Benda dekat lawan bicara memakai それ." },
          { id: "b", label: "これ", isCorrect: false, explanation: "これ hanya untuk benda yang dekat dengan pembicara." },
          { id: "c", label: "その", isCorrect: false, explanation: "その harus langsung diikuti kata benda (そのかばん), tidak bisa diikuti は." },
        ],
      },
      {
        id: "gq-7b",
        prompt: "Menunjuk gedung jauh yang sama-sama terlihat olehmu dan temanmu:",
        beforeBlank: "",
        afterBlank: " は びょういんです。",
        options: [
          { id: "a", label: "あれ", isCorrect: true, explanation: "Benar! Jauh dari pembicara dan lawan bicara memakai あれ." },
          { id: "b", label: "これ", isCorrect: false, explanation: "これ untuk benda di dekat pembicara." },
          { id: "c", label: "あの", isCorrect: false, explanation: "あの wajib diikuti kata benda (あのたてもの)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat tanya 'Apakah itu kamus?':",
      indonesianHint: "Apakah itu kamus?",
      tokens: ["それは", "じしょ", "ですか", "。"],
      starIndex: 1,
      explanation: "Subjek tunjuk (それは) + kata benda (じしょ) + tanya (ですか).",
    },
  },
  {
    id: "g-kono-sono-ano",
    pattern: "この・その・あの + Benda",
    titleId: "Kata Tunjuk Penjelas Benda",
    summaryId:
      "Dipakai langsung sebelum kata benda untuk menunjuk benda spesifik ('buku ini', 'toko itu'). Tidak pernah berdiri sendiri.",
    formula: "この / その / あの + [Kata Benda]",
    contextHook: "Dipakai saat membandingkan barang di toko ('Saya mau kopi yang ini').",
    compareNote: {
      otherPattern: "これ・それ・あれ",
      differenceId: "この本 = buku ini (wajib ada kata benda). これ = ini (berdiri sendiri).",
    },
    examples: [
      {
        segments: [{ text: "この ", colorIdx: 0 }, { text: "車", reading: "くるま", colorIdx: 1 }, { text: "は " }, { text: "高", reading: "たか", colorIdx: 2 }, { text: "いです。" }],
        plainJp: "この くるまは たかいです。",
        romaji: "Kono kuruma wa takai desu.",
        indonesian: "Mobil ini mahal.",
      },
      {
        segments: [{ text: "あの ", colorIdx: 0 }, { text: "人", reading: "ひと", colorIdx: 1 }, { text: "は " }, { text: "田中", reading: "たなか", colorIdx: 2 }, { text: "さんです。" }],
        plainJp: "あの ひとは たなかさんです。",
        romaji: "Ano hito wa Tanaka-san desu.",
        indonesian: "Orang di sana itu adalah Bapak/Ibu Tanaka.",
      },
    ],
    quizzes: [
      {
        id: "gq-8",
        prompt: "Lengkapi 'Kopi ini enak': '____ コーヒーは おいしいです。'",
        beforeBlank: "",
        afterBlank: " コーヒーは おいしいです。",
        options: [
          { id: "a", label: "この", isCorrect: true, explanation: "Tepat! Sebelum kata benda コーヒー, gunakan この." },
          { id: "b", label: "これ", isCorrect: false, explanation: "これ tidak bisa ditempel langsung ke kata benda tanpa の." },
          { id: "c", label: "ここ", isCorrect: false, explanation: "ここ berarti 'di sini' (tempat)." },
        ],
      },
      {
        id: "gq-8b",
        prompt: "Lengkapi 'Siapakah orang yang berdiri jauh di sana itu?':",
        beforeBlank: "",
        afterBlank: " ひとは だれですか。",
        options: [
          { id: "a", label: "あの", isCorrect: true, explanation: "Betul! Orang yang jauh ditunjuk dengan あの + 人." },
          { id: "b", label: "あれ", isCorrect: false, explanation: "あれ berdiri sendiri, tidak diikuti 人." },
          { id: "c", label: "あそこ", isCorrect: false, explanation: "あそこ untuk tempat ('di sana'), bukan kata benda orang." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Payung ini milik saya':",
      indonesianHint: "Payung ini milik saya.",
      tokens: ["このかさは", "わたしの", "です", "。"],
      starIndex: 1,
      explanation: "この + かさ (payung ini) + は + わたしの + です.",
    },
  },
  {
    id: "g-koko-soko-asoko",
    pattern: "ここ・そこ・あそこ",
    titleId: "Kata Tunjuk Tempat (Di Sini / Di Sana)",
    summaryId:
      "Menunjukkan lokasi tempat: ここ (di sini), そこ (di situ dekat lawan bicara), あそこ (di sana jauh), dan どこ (di mana?).",
    formula: "ここ / そこ / あそこ + は + [Nama Tempat] + です",
    contextHook: "Dipakai saat menanyakan lokasi toilet, stasiun, atau mengenalkan ruangan.",
    compareNote: {
      otherPattern: "こちら・そちら・あちら",
      differenceId: "こちら/そちら/あちら adalah bentuk yang lebih sopan untuk tempat dan arah.",
    },
    examples: [
      {
        segments: [{ text: "ここ", colorIdx: 0 }, { text: "は " }, { text: "大学", reading: "だいがく", colorIdx: 1 }, { text: "の " }, { text: "食堂", reading: "しょくどう", colorIdx: 2 }, { text: "です。" }],
        plainJp: "ここは だいがくの しょくどうです。",
        romaji: "Koko wa daigaku no shokudou desu.",
        indonesian: "Di sini adalah kantin universitas.",
      },
      {
        segments: [{ text: "トイレは " }, { text: "あそこ", colorIdx: 0 }, { text: "です。" }],
        plainJp: "トイレは あそこです。",
        romaji: "Toire wa asoko desu.",
        indonesian: "Toilet ada di sebelah sana.",
      },
    ],
    quizzes: [
      {
        id: "gq-9",
        prompt: "Menanyakan lokasi stasiun: 'すみません、えきは ____ ですか。'",
        beforeBlank: "すみません、えきは ",
        afterBlank: " ですか。",
        options: [
          { id: "a", label: "どこ", isCorrect: true, explanation: "Tepat! どこ menanyakan tempat ('di mana?')." },
          { id: "b", label: "だれ", isCorrect: false, explanation: "だれ menanyakan orang ('siapa?')." },
          { id: "c", label: "どれ", isCorrect: false, explanation: "どれ menanyakan pilihan benda ('yang mana?')." },
        ],
      },
      {
        id: "gq-9b",
        prompt: "Menunjuk ruang kelas yang sedang kamu pijak sekarang:",
        beforeBlank: "",
        afterBlank: " は にほんごの きょうしつです。",
        options: [
          { id: "a", label: "ここ", isCorrect: true, explanation: "Benar! Lokasi tempat pembicara berada adalah ここ (di sini)." },
          { id: "b", label: "これ", isCorrect: false, explanation: "これ untuk benda, bukan tempat." },
          { id: "c", label: "この", isCorrect: false, explanation: "この harus diikuti kata benda." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun pertanyaan 'Di manakah pintu keluar utara?':",
      indonesianHint: "Di manakah pintu keluar utara?",
      tokens: ["きたぐちは", "どこ", "ですか", "。"],
      starIndex: 1,
      explanation: "Topik (きたぐちは) + kata tanya tempat (どこ) + ですか.",
    },
  },
  {
    id: "g-no-possessive",
    pattern: "〜の 〜",
    titleId: "Partikel の (Kepemilikan & Keterangan)",
    summaryId:
      "Menghubungkan dua kata benda: menyatakan kepemilikan ('buku saya'), asal/afiliasi ('mahasiswa Tokyo'), atau jenis ('buku bahasa Jepang').",
    formula: "[Kata Benda Pemilik/Penjelas] + の + [Kata Benda Inti]",
    contextHook: "Salah satu partikel paling sering dipakai! Perhatikan urutannya terbalik dari bahasa Indonesia.",
    compareNote: {
      otherPattern: "Urutan Bahasa Indonesia",
      differenceId: "Indonesia: 'Buku saya' (Inti dulu). Jepang: 'わたしの 本' (Pemilik dulu baru inti!).",
    },
    examples: [
      {
        segments: [{ text: "私", reading: "わたし", colorIdx: 0 }, { text: "の " }, { text: "車", reading: "くるま", colorIdx: 1 }, { text: "は " }, { text: "白", reading: "しろ", colorIdx: 2 }, { text: "いです。" }],
        plainJp: "わたしの くるまは しろいです。",
        romaji: "Watashi no kuruma wa shiroi desu.",
        indonesian: "Mobil saya berwarna putih.",
      },
      {
        segments: [{ text: "さくら", colorIdx: 0 }, { text: "大学", reading: "だいがく", colorIdx: 0 }, { text: "の " }, { text: "学生", reading: "がくせい", colorIdx: 1 }, { text: "です。" }],
        plainJp: "さくらだいがくの がくせいです。",
        romaji: "Sakura-daigaku no gakusei desu.",
        indonesian: "Saya mahasiswa Universitas Sakura.",
      },
    ],
    quizzes: [
      {
        id: "gq-10",
        prompt: "Terjemahkan 'Kunci kamar' ke dalam pola yang benar:",
        beforeBlank: "",
        afterBlank: "",
        options: [
          { id: "a", label: "へやの かぎ", isCorrect: true, explanation: "Benar! Penjelas (へや = kamar) + の + inti (かぎ = kunci)." },
          { id: "b", label: "かぎの へや", isCorrect: false, explanation: "かぎのへや berarti 'kamar milik kunci', urutannya terbalik." },
          { id: "c", label: "へやを かぎ", isCorrect: false, explanation: "Hubungan dua kata benda memakai の, bukan を." },
        ],
      },
      {
        id: "gq-10b",
        prompt: "Lengkapi 'Bapak Suzuki adalah karyawan perusahaan ABC': 'スズキさんは ABC会社 ____ しゃいんです。'",
        beforeBlank: "スズキさんは ABC会社 ",
        afterBlank: " しゃいんです。",
        options: [
          { id: "a", label: "の", isCorrect: true, explanation: "Tepat! Menunjukkan afiliasi perusahaan memakai の." },
          { id: "b", label: "に", isCorrect: false, explanation: "Untuk menghubungkan dua kata benda gunakan の." },
          { id: "c", label: "で", isCorrect: false, explanation: "で menandai tempat aksi atau alat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Ini adalah foto teman saya':",
      indonesianHint: "Ini adalah foto teman saya.",
      tokens: ["これは", "ともだちの", "しゃしん", "です"],
      starIndex: 1,
      explanation: "Ini (これは) + milik teman (ともだちの) + foto (しゃしん) + です.",
    },
  },
  {
    id: "g-ga-subject",
    pattern: "〜が 〜",
    titleId: "Partikel が (Subjek Spesifik & Kata Tanya)",
    summaryId:
      "Menandai subjek kalimat terutama saat: (1) kata tanya menjadi subjek ('Siapa yang...'), (2) memperkenalkan informasi baru, atau (3) bersama kata sifat perasaan/kemampuan.",
    formula: "[Subjek] + が + [Kata Kerja / Kata Sifat]",
    contextHook: "Wajib pakai が setelah kata tanya seperti だれ (siapa), なに (apa), どれ (yang mana)!",
    compareNote: {
      otherPattern: "〜は (wa)",
      differenceId: "Setelah kata tanya (だれ, なに, どこ) TIDAK boleh pakai は — wajib pakai が! (だれが 来ますか ⭕ / だれは ❌).",
    },
    examples: [
      {
        segments: [{ text: "だれ", colorIdx: 0 }, { text: "が " }, { text: "駅", reading: "えき", colorIdx: 1 }, { text: "へ " }, { text: "行", reading: "い", colorIdx: 2 }, { text: "きますか。" }],
        plainJp: "だれが えきへ いきますか。",
        romaji: "Dare ga eki e ikimasu ka.",
        indonesian: "Siapakah yang pergi ke stasiun?",
      },
      {
        segments: [{ text: "雨", reading: "あめ", colorIdx: 0 }, { text: "が " }, { text: "降", reading: "ふ", colorIdx: 1 }, { text: "っています。" }],
        plainJp: "あめが ふっています。",
        romaji: "Ame ga futteimasu.",
        indonesian: "Hujan sedang turun.",
      },
    ],
    quizzes: [
      {
        id: "gq-11",
        prompt: "Lengkapi pertanyaan 'Siapa yang datang hari ini?': 'きょう ____ きますか。'",
        beforeBlank: "きょう ",
        afterBlank: " きますか。",
        options: [
          { id: "a", label: "だれが", isCorrect: true, explanation: "Benar! Kata tanya subjek wajib memakai partikel が." },
          { id: "b", label: "だれは", isCorrect: false, explanation: "Kata tanya tidak boleh digabung langsung dengan は." },
          { id: "c", label: "だれを", isCorrect: false, explanation: "を untuk objek, bukan pelaku yang datang." },
        ],
      },
      {
        id: "gq-11b",
        prompt: "Menjawab pertanyaan di atas ('Saudara Kenji yang datang'): 'ケンジさん ____ きます。'",
        beforeBlank: "ケンジさん ",
        afterBlank: " きます。",
        options: [
          { id: "a", label: "が", isCorrect: true, explanation: "Tepat! Jawaban langsung untuk pertanyaan yang memakai が juga memakai が." },
          { id: "b", label: "を", isCorrect: false, explanation: "を menandai objek, bukan subjek pelaku." },
          { id: "c", label: "で", isCorrect: false, explanation: "で menandai tempat aksi/alat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Dari kemarin hujan turun':",
      indonesianHint: "Hari ini angin bertiup / hujan turun.",
      tokens: ["きょうは", "あめが", "ふって", "います"],
      starIndex: 1,
      explanation: "Topik waktu (きょうは) + subjek kejadian alam (あめが) + ふっています.",
    },
  },
  {
    id: "g-arimasu-imasu",
    pattern: "〜が あります / います",
    titleId: "Keberadaan (Ada Benda vs Makhluk Hidup)",
    summaryId:
      "Menyatakan keberadaan: あります untuk benda mati/tanaman/acara, sedangkan います khusus untuk manusia dan hewan.",
    formula: "[Benda] + が あります / [Orang/Hewan] + が います",
    contextHook: "Jangan tertukar! Memakai あります untuk orang atau kucing adalah kesalahan klasik pemula.",
    compareNote: {
      otherPattern: "あります vs います",
      differenceId: "あります = benda mati, tanaman, waktu, acara (本, 車, テスト). います = manusia & hewan yang bisa bergerak sendiri (犬, 先生, 妹).",
    },
    examples: [
      {
        segments: [{ text: "あそこに " }, { text: "銀行", reading: "ぎんこう", colorIdx: 0 }, { text: "が あります。" }],
        plainJp: "あそこに ぎんこうが あります。",
        romaji: "Asoko ni ginkou ga arimasu.",
        indonesian: "Di sana ada bank.",
      },
      {
        segments: [{ text: "部屋", reading: "へや", colorIdx: 0 }, { text: "に " }, { text: "猫", reading: "ねこ", colorIdx: 1 }, { text: "が います。" }],
        plainJp: "へやに ねこが います。",
        romaji: "Heya ni neko ga imasu.",
        indonesian: "Di kamar ada kucing.",
      },
    ],
    quizzes: [
      {
        id: "gq-12",
        prompt: "Lengkapi 'Di taman ada banyak anak-anak': 'こうえんに こどもが ____。'",
        beforeBlank: "こうえんに こどもが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "います", isCorrect: true, explanation: "Benar! Anak-anak adalah manusia/makhluk hidup → います." },
          { id: "b", label: "あります", isCorrect: false, explanation: "あります hanya untuk benda mati atau tanaman." },
          { id: "c", label: "です", isCorrect: false, explanation: "Keberadaan di suatu lokasi memakai います/あります." },
        ],
      },
      {
        id: "gq-12b",
        prompt: "Lengkapi 'Besok ada ujian bahasa Jepang': 'あした にほんごの テストが ____。'",
        beforeBlank: "あした にほんごの テストが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "あります", isCorrect: true, explanation: "Tepat! Acara atau ujian menggunakan あります." },
          { id: "b", label: "います", isCorrect: false, explanation: "Ujian bukan makhluk hidup." },
          { id: "c", label: "しません", isCorrect: false, explanation: "Jika ada partikel が sebelumnya, kata kerjanya adalah あります." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Di depan stasiun ada toko':",
      indonesianHint: "Di depan stasiun ada toko.",
      tokens: ["えきのまえに", "みせが", "あります", "。"],
      starIndex: 1,
      explanation: "Lokasi (えきのまえに) + benda (みせが) + あります.",
    },
  },
  {
    id: "g-ni-position",
    pattern: "〜の 上・下・中 に",
    titleId: "Posisi Benda (Atas, Bawah, Dalam, Samping)",
    summaryId:
      "Menyebutkan letak detail suatu benda/orang dengan menggabungkan kata benda acuan + の + kata posisi (上 atas, 下 bawah, 中 dalam, 前 depan, 後ろ belakang) + に.",
    formula: "[Benda Acuan] + の + [上/下/中/前/後ろ] + に + [Objek] + が あります/います",
    contextHook: "Dipakai saat mencari kunci yang hilang, menanyakan letak meja, atau menjelaskan posisi gedung.",
    compareNote: {
      otherPattern: "Tempat + で",
      differenceId: "Untuk menyatakan lokasi KEBERADAAN (あります/います) wajib pakai に, bukan で!",
    },
    examples: [
      {
        segments: [{ text: "机", reading: "つくえ", colorIdx: 0 }, { text: "の " }, { text: "上", reading: "うえ", colorIdx: 1 }, { text: "に " }, { text: "本", reading: "ほん", colorIdx: 2 }, { text: "が あります。" }],
        plainJp: "つくえの うえに ほんが あります。",
        romaji: "Tsukue no ue ni hon ga arimasu.",
        indonesian: "Di atas meja ada buku.",
      },
      {
        segments: [{ text: "かばんの " }, { text: "中", reading: "なか", colorIdx: 0 }, { text: "に " }, { text: "財布", reading: "さいふ", colorIdx: 1 }, { text: "が あります。" }],
        plainJp: "かばんの なかに さいふが あります。",
        romaji: "Kaban no naka ni saifu ga arimasu.",
        indonesian: "Di dalam tas ada dompet.",
      },
    ],
    quizzes: [
      {
        id: "gq-13",
        prompt: "Lengkapi 'Anjing ada di bawah meja': 'つくえの ____ に いぬが います。'",
        beforeBlank: "つくえの ",
        afterBlank: " に いぬが います。",
        options: [
          { id: "a", label: "した (bawah)", isCorrect: true, explanation: "Benar! した berarti di bawah." },
          { id: "b", label: "なか (dalam)", isCorrect: false, explanation: "なか berarti di dalam." },
          { id: "c", label: "うえ (atas)", isCorrect: false, explanation: "うえ berarti di atas." },
        ],
      },
      {
        id: "gq-13b",
        prompt: "Pilih partikel lokasi untuk keberadaan benda di dalam kotak:",
        beforeBlank: "はこの なか ",
        afterBlank: " りんごが あります。",
        options: [
          { id: "a", label: "に", isCorrect: true, explanation: "Tepat! Keberadaan dengan あります/います selalu memakai に." },
          { id: "b", label: "で", isCorrect: false, explanation: "で dipakai jika ada aksi aktif, bukan keberadaan pasif." },
          { id: "c", label: "を", isCorrect: false, explanation: "を menandai objek kata kerja transitif." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Di sebelah bank ada kantor pos':",
      indonesianHint: "Di sebelah bank ada kantor pos.",
      tokens: ["ぎんこうの", "となりに", "ゆうびんきょくが", "あります"],
      starIndex: 1,
      explanation: "Acuan (ぎんこうの) + posisi (となりに) + subjek (ゆうびんきょくが) + あります.",
    },
  },
  {
    id: "g-ni-time",
    pattern: "[Waktu] + に 〜ます",
    titleId: "Partikel に Penanda Waktu Spesifik",
    summaryId:
      "Diletakkan setelah waktu yang spesifik berangka (jam, tanggal, bulan, hari) untuk menyatakan kapan aksi terjadi.",
    formula: "[Jam / Tanggal / Hari] + に + [Kata Kerja]",
    contextHook: "Ingat aturan emas N5: waktu yang punya angka/hari pakai に, sedangkan waktu relatif (hari ini, besok, setiap hari) TIDAK pakai に!",
    compareNote: {
      otherPattern: "Waktu Tanpa に",
      differenceId: "きょう (hari ini), あした (besok), まいにち (setiap hari), こんしゅう (minggu ini) TIDAK memakai に! Tapi 七時に (jam 7) dan 日曜日に (hari Minggu) pakai に.",
    },
    examples: [
      {
        segments: [{ text: "毎朝", reading: "まいあさ", colorIdx: 0 }, { text: " " }, { text: "六時", reading: "ろくじ", colorIdx: 1 }, { text: "に " }, { text: "起", reading: "お", colorIdx: 2 }, { text: "きます。" }],
        plainJp: "まいあさ ろくじに おきます。",
        romaji: "Maiasa rokuji ni okimasu.",
        indonesian: "Setiap pagi saya bangun pukul 6.",
      },
      {
        segments: [{ text: "日曜日", reading: "にちようび", colorIdx: 0 }, { text: "に " }, { text: "買", reading: "か", colorIdx: 1 }, { text: "い" }, { text: "物", reading: "もの", colorIdx: 1 }, { text: "します。" }],
        plainJp: "にちようびに かいものします。",
        romaji: "Nichiyoubi ni kaimono shimasu.",
        indonesian: "Pada hari Minggu saya berbelanja.",
      },
    ],
    quizzes: [
      {
        id: "gq-14",
        prompt: "Kalimat manakah yang BENAR penggunaan partikel に-nya?",
        beforeBlank: "",
        afterBlank: "",
        options: [
          { id: "a", label: "あした 七時に おきます。", isCorrect: true, explanation: "Tepat! あした tidak pakai に, sedangkan 七時 (pukul 7) wajib pakai に." },
          { id: "b", label: "あしたに 七時に おきます。", isCorrect: false, explanation: "あした (besok) tidak boleh diikuti に." },
          { id: "c", label: "まいにちに べんきょうします。", isCorrect: false, explanation: "まいにち (setiap hari) tidak memakai partikel に." },
        ],
      },
      {
        id: "gq-14b",
        prompt: "Lengkapi 'Ujian diadakan tanggal 15 Juli': 'しちがつ じゅうごにち ____ テストが あります。'",
        beforeBlank: "しちがつ じゅうごにち ",
        afterBlank: " テストが あります。",
        options: [
          { id: "a", label: "に", isCorrect: true, explanation: "Benar! Tanggal spesifik menggunakan partikel に." },
          { id: "b", label: "を", isCorrect: false, explanation: "を untuk objek langsung, bukan waktu." },
          { id: "c", label: "へ", isCorrect: false, explanation: "へ hanya untuk arah tujuan tempat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saya tidur pukul 11 malam':",
      indonesianHint: "Malam hari saya tidur pukul 11.",
      tokens: ["よる", "じゅういちじに", "ねます", "。"],
      starIndex: 1,
      explanation: "よる (malam, relatif) + じゅういちじに (pukul 11, spesifik) + ねます.",
    },
  },
  {
    id: "g-mo-also",
    pattern: "〜も",
    titleId: "Partikel も ('Juga / Sama')",
    summaryId:
      "Menggantikan partikel は, が, atau を untuk menyatakan bahwa hal yang sama berlaku juga bagi benda/orang lain ('juga').",
    formula: "[Kata Benda] + も + [Predikat yang Sama]",
    contextHook: "Dipakai saat merespons obrolan: 'Saya suka kopi' → 'Saya JUGA suka kopi!'.",
    compareNote: {
      otherPattern: "〜は / 〜を + も",
      differenceId: "は, が, dan を hilang saat diganti も (わたしは ❌ → わたしも ⭕). Sedangkan に/で/へ tetap boleh berdampingan (日本にも).",
    },
    examples: [
      {
        segments: [{ text: "私", reading: "わたし", colorIdx: 0 }, { text: "も " }, { text: "学生", reading: "がくせい", colorIdx: 1 }, { text: "です。" }],
        plainJp: "わたしも がくせいです。",
        romaji: "Watashi mo gakusei desu.",
        indonesian: "Saya juga pelajar.",
      },
      {
        segments: [{ text: "パンも " }, { text: "買", reading: "か", colorIdx: 0 }, { text: "います。" }],
        plainJp: "パンも かいます。",
        romaji: "Pan mo kaimasu.",
        indonesian: "Saya juga membeli roti.",
      },
    ],
    quizzes: [
      {
        id: "gq-15",
        prompt: "Temanmu berkata 'わたしは かれが すきです'. Kamu juga mau bilang 'Saya juga mahasiswa':",
        beforeBlank: "わたし ",
        afterBlank: " だいがくせいです。",
        options: [
          { id: "a", label: "も", isCorrect: true, explanation: "Benar! も menggantikan は dan bermakna 'juga'." },
          { id: "b", label: "はも", isCorrect: false, explanation: "は tidak boleh ditulis sebelum も; langsung ganti menjadi も." },
          { id: "c", label: "と", isCorrect: false, explanation: "と berarti 'dan/bersama', bukan 'juga'." },
        ],
      },
      {
        id: "gq-15b",
        prompt: "Saya minum teh, dan saya JUGA minum air ('みず ____ のみます'):",
        beforeBlank: "みず ",
        afterBlank: " のみます。",
        options: [
          { id: "a", label: "も", isCorrect: true, explanation: "Tepat! も menggantikan partikel objek を untuk arti 'juga'." },
          { id: "b", label: "をも", isCorrect: false, explanation: "Partikel を harus dilepas ketika memakai も." },
          { id: "c", label: "で", isCorrect: false, explanation: "で berarti alat atau lokasi, bukan 'juga'." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Besok juga turun hujan':",
      indonesianHint: "Besok juga akan hujan.",
      tokens: ["あしたも", "あめが", "ふります", "。"],
      starIndex: 1,
      explanation: "あしたも (besok juga) + あめが + ふります.",
    },
  },
  {
    id: "g-to-ya",
    pattern: "〜と / 〜や 〜など",
    titleId: "Penghubung Kata Benda ('Dan' Lengkap vs Contoh)",
    summaryId:
      "と menghubungkan semua kata benda secara lengkap ('A dan B saja'), sedangkan や 〜など menyebutkan beberapa contoh saja ('A, B, dan lain-lain').",
    formula: "[Benda A] + と + [Benda B] / [Benda A] + や + [Benda B] + など",
    contextHook: "Jangan pakai と untuk menyambung dua kalimat/kata kerja! と hanya untuk kata benda.",
    compareNote: {
      otherPattern: "〜と vs 〜て",
      differenceId: "と menyambung KATA BENDA (パンとコーヒー). Untuk menyambung kata kerja atau kata sifat, gunakan bentuk-て!",
    },
    examples: [
      {
        segments: [{ text: "机", reading: "つくえ", colorIdx: 0 }, { text: "の 上に " }, { text: "本", reading: "ほん", colorIdx: 1 }, { text: "と ペンが あります。" }],
        plainJp: "つくえの うえに ほんと ペンが あります。",
        romaji: "Tsukue no ue ni hon to pen ga arimasu.",
        indonesian: "Di atas meja ada buku dan pulpen (hanya dua itu).",
      },
      {
        segments: [{ text: "スーパーで " }, { text: "魚", reading: "さかな", colorIdx: 0 }, { text: "や " }, { text: "肉", reading: "にく", colorIdx: 1 }, { text: "などを " }, { text: "買", reading: "か", colorIdx: 2 }, { text: "いました。" }],
        plainJp: "スーパーで さかなや にくなどを かいました。",
        romaji: "Suupaa de sakana ya niku nado o kaimashita.",
        indonesian: "Di supermarket saya membeli ikan, daging, dan lain-lain.",
      },
    ],
    quizzes: [
      {
        id: "gq-16",
        prompt: "Di dalam tas ada kunci, dompet, ponsel, dll. (sebut 2 contoh saja):",
        beforeBlank: "かばんの なかに かぎ ",
        afterBlank: " さいふなどが あります。",
        options: [
          { id: "a", label: "や", isCorrect: true, explanation: "Tepat! や berpasangan dengan など untuk menyebut sebagian contoh." },
          { id: "b", label: "を", isCorrect: false, explanation: "を menandai objek, bukan penghubung daftar contoh." },
          { id: "c", label: "も", isCorrect: false, explanation: "Jika ada など di belakang, pasangannya adalah や." },
        ],
      },
      {
        id: "gq-16b",
        prompt: "Saya makan roti dan telur (keduanya saja): 'パン ____ たまごを たべます。'",
        beforeBlank: "パン ",
        afterBlank: " たまごを たべます。",
        options: [
          { id: "a", label: "と", isCorrect: true, explanation: "Benar! と menggabungkan dua kata benda secara lengkap." },
          { id: "b", label: "で", isCorrect: false, explanation: "で berarti alat atau tempat." },
          { id: "c", label: "に", isCorrect: false, explanation: "に menandai waktu atau tujuan." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saya membeli apel dan jeruk':",
      indonesianHint: "Saya membeli apel, jeruk, dan lain-lain.",
      tokens: ["りんごや", "みかんなどを", "かいました", "。"],
      starIndex: 1,
      explanation: "りんごや + みかんなどを + かいました.",
    },
  },
  {
    id: "g-kara-made",
    pattern: "〜から 〜まで",
    titleId: "Rentang Awal & Akhir ('Dari ... Sampai ...')",
    summaryId:
      "Menunjukkan titik awal (から = dari) dan titik akhir (まで = sampai) baik untuk waktu maupun tempat.",
    formula: "[Waktu/Tempat Awal] + から + [Waktu/Tempat Akhir] + まで",
    contextHook: "Sangat penting untuk membaca jam buka toko, jadwal kerja, dan rute kereta di soal JLPT.",
    compareNote: {
      otherPattern: "〜から (Alasan)",
      differenceId: "Setelah kata benda/jam, から berarti 'dari'. Setelah kalimat predikat (〜ますから), から berarti 'karena'.",
    },
    examples: [
      {
        segments: [{ text: "仕事", reading: "しごと", colorIdx: 0 }, { text: "は " }, { text: "九時", reading: "くじ", colorIdx: 1 }, { text: "から " }, { text: "五時", reading: "ごじ", colorIdx: 2 }, { text: "までです。" }],
        plainJp: "しごとは くじから ごじまでです。",
        romaji: "Shigoto wa kuji kara goji made desu.",
        indonesian: "Jam kerja dari pukul 9 sampai pukul 5.",
      },
      {
        segments: [{ text: "家", reading: "いえ", colorIdx: 0 }, { text: "から " }, { text: "駅", reading: "えき", colorIdx: 1 }, { text: "まで " }, { text: "歩", reading: "ある", colorIdx: 2 }, { text: "きます。" }],
        plainJp: "いえから えきまで あるきます。",
        romaji: "Ie kara eki made arukimasu.",
        indonesian: "Saya berjalan kaki dari rumah sampai stasiun.",
      },
    ],
    quizzes: [
      {
        id: "gq-17",
        prompt: "Lengkapi 'Perpustakaan buka dari Senin sampai Jumat': 'げつようび ____ きんようび ____ です。'",
        beforeBlank: "げつようび から きんようび ",
        afterBlank: " です。",
        options: [
          { id: "a", label: "まで", isCorrect: true, explanation: "Tepat! から (dari) berpasangan dengan まで (sampai)." },
          { id: "b", label: "へ", isCorrect: false, explanation: "へ untuk arah tujuan pergi, bukan batas akhir rentang." },
          { id: "c", label: "で", isCorrect: false, explanation: "Untuk rentang waktu pakai まで." },
        ],
      },
      {
        id: "gq-17b",
        prompt: "Berapa lama dari Tokyo ke Osaka? 'とうきょう ____ おおさかまで どのぐらいですか。'",
        beforeBlank: "とうきょう ",
        afterBlank: " おおさかまで どのぐらいですか。",
        options: [
          { id: "a", label: "から", isCorrect: true, explanation: "Benar! Titik awal perjalanan memakai から (dari Tokyo)." },
          { id: "b", label: "に", isCorrect: false, explanation: "Titik awal bukan に melainkan から." },
          { id: "c", label: "を", isCorrect: false, explanation: "を bukan penanda titik asal." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Istirahat makan siang dari jam 12 sampai jam 1':",
      indonesianHint: "Istirahat siang dari pukul 12 sampai pukul 1.",
      tokens: ["ひるやすみは", "じゅうにじから", "いちじまで", "です"],
      starIndex: 2,
      explanation: "Topik (ひるやすみは) + awal (じゅうにじから) + akhir (いちじまで) + です.",
    },
  },
  {
    id: "g-yo-ne",
    pattern: "〜よ / 〜ね",
    titleId: "Partikel Akhir Kalimat (Penegas & Konfirmasi)",
    summaryId:
      "Diletakkan di paling akhir kalimat: よ menyampaikan informasi baru yang belum diketahui lawan bicara ('lho!'), sedangkan ね meminta persetujuan ('kan? / ya!').",
    formula: "[Kalimat] + よ / ね",
    contextHook: "Bikin bahasa Jepang kamu langsung terdengar alami dan hangat saat ngobrol!",
    compareNote: {
      otherPattern: "〜か (Tanya)",
      differenceId: "か = bertanya karena tidak tahu. ね = mengajak setuju karena sama-sama tahu ('Hari ini panas ya!'). よ = memberitahu hal baru ('Besok libur lho!').",
    },
    examples: [
      {
        segments: [{ text: "今日", reading: "きょう", colorIdx: 0 }, { text: "は " }, { text: "暑", reading: "あつ", colorIdx: 1 }, { text: "いです" }, { text: "ね", colorIdx: 2 }, { text: "。" }],
        plainJp: "きょうは あついですね。",
        romaji: "Kyou wa atsui desu ne.",
        indonesian: "Hari ini panas ya!",
      },
      {
        segments: [{ text: "この " }, { text: "電車", reading: "でんしゃ", colorIdx: 0 }, { text: "は " }, { text: "新宿", reading: "しんじゅく", colorIdx: 1 }, { text: "へ " }, { text: "行", reading: "い", colorIdx: 2 }, { text: "きます" }, { text: "よ", colorIdx: 2 }, { text: "。" }],
        plainJp: "この でんしゃは しんじゅくへ いきますよ。",
        romaji: "Kono densha wa Shinjuku e ikimasu yo.",
        indonesian: "Kereta ini pergi ke Shinjuku lho.",
      },
    ],
    quizzes: [
      {
        id: "gq-18",
        prompt: "Kamu memberi tahu teman bahwa makanan di toko ini enak (dia belum pernah coba):",
        beforeBlank: "ここの ラーメンは おいしいです ",
        afterBlank: "。",
        options: [
          { id: "a", label: "よ", isCorrect: true, explanation: "Benar! よ dipakai untuk memberi tahu info baru kepada lawan bicara." },
          { id: "b", label: "か", isCorrect: false, explanation: "か mengubahnya menjadi pertanyaan ('Apakah enak?')." },
          { id: "c", label: "を", isCorrect: false, explanation: "を tidak pernah diletakkan di akhir kalimat." },
        ],
      },
      {
        id: "gq-18b",
        prompt: "Kamu dan teman sama-sama sedang melihat bunga sakura yang indah:",
        beforeBlank: "きれいな さくらです ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ね", isCorrect: true, explanation: "Tepat! ね menyatakan perasaan bersama / meminta persetujuan ('Indah ya!')." },
          { id: "b", label: "に", isCorrect: false, explanation: "に bukan partikel akhir kalimat." },
          { id: "c", label: "で", isCorrect: false, explanation: "で bukan partikel akhir kalimat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Bahasa Jepang itu menarik ya!':",
      indonesianHint: "Bahasa Jepang menarik ya.",
      tokens: ["にほんごは", "おもしろい", "ですね", "。"],
      starIndex: 1,
      explanation: "Topik (にほんごは) + kata sifat (おもしろい) + ですね.",
    },
  },
  {
    id: "g-iadj-present",
    pattern: "Kata Sifat -い (〜いです / 〜くないです)",
    titleId: "Kata Sifat -い (Positif & Negatif Kini)",
    summaryId:
      "Kata sifat berakhiran bunyi 'i' (高い, 安い, おいしい). Untuk negatif sopan, ganti い terakhir menjadi くないです (atau くありません).",
    formula: "[Akar Kata Sifat -い] + いです (positif) / くないです (negatif)",
    contextHook: "Pengecualian wajib hafal: いい (bagus) berubah menjadi よくないです (BUKAN いくないです!).",
    compareNote: {
      otherPattern: "Kata Sifat -な",
      differenceId: "Kata sifat -い berubah jadi 〜くないです. Kata sifat -な (seperti きれい, 静か) memakai 〜じゃありません!",
    },
    examples: [
      {
        segments: [{ text: "この " }, { text: "部屋", reading: "へや", colorIdx: 0 }, { text: "は " }, { text: "広", reading: "ひろ", colorIdx: 1 }, { text: "いです。" }],
        plainJp: "この へやは ひろいです。",
        romaji: "Kono heya wa hiroi desu.",
        indonesian: "Kamar ini luas.",
      },
      {
        segments: [{ text: "今日", reading: "きょう", colorIdx: 0 }, { text: "は " }, { text: "寒", reading: "さむ", colorIdx: 1 }, { text: "くないです。" }],
        plainJp: "きょうは さむくないです。",
        romaji: "Kyou wa samukunai desu.",
        indonesian: "Hari ini tidak dingin.",
      },
    ],
    quizzes: [
      {
        id: "gq-19",
        prompt: "Ubah '高い' (mahal) ke bentuk negatif ('tidak mahal'):",
        beforeBlank: "この かばんは ",
        afterBlank: "。",
        options: [
          { id: "a", label: "たかくないです", isCorrect: true, explanation: "Benar! Ganti い menjadi くないです → たかくないです." },
          { id: "b", label: "たかいじゃないです", isCorrect: false, explanation: "Kata sifat -い tidak memakai じゃないです." },
          { id: "c", label: "たかじゃないです", isCorrect: false, explanation: "Harus memakai くないです." },
        ],
      },
      {
        id: "gq-19b",
        prompt: "Pilih bentuk negatif yang benar dari 'いい' (bagus):",
        beforeBlank: "きょうは てんきが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "よくないです", isCorrect: true, explanation: "Tepat! いい berasal dari よい, sehingga negatifnya よくないです." },
          { id: "b", label: "いくないです", isCorrect: false, explanation: "いい adalah pengecualian; jangan ubah jadi いくない." },
          { id: "c", label: "いいじゃないです", isCorrect: false, explanation: "いい adalah kata sifat -い, tidak memakai じゃない." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Rumah itu tidak terlalu besar':",
      indonesianHint: "Rumah itu tidak besar.",
      tokens: ["あのいえは", "おおきく", "ないです", "。"],
      starIndex: 1,
      explanation: "おおきい → おおきく + ないです.",
    },
  },
  {
    id: "g-naadj-present",
    pattern: "Kata Sifat -な (〜です / 〜ではありません)",
    titleId: "Kata Sifat -な (Positif & Negatif Kini)",
    summaryId:
      "Kata sifat seperti 静か (tenang), きれい (indah/bersih), 有名 (terkenal), 元気 (sehat). Cara perubahannya sama persis seperti kata benda!",
    formula: "[Kata Sifat -な tanpa な] + です / ではありません (じゃありません)",
    contextHook: "Hati-hati! きれい (cantik/bersih) dan きらい (benci) berakhiran bunyi 'i' tetapi termasuk Kata Sifat -な!",
    compareNote: {
      otherPattern: "きれい vs 高い",
      differenceId: "きれい adalah kata sifat -な → negatifnya きれいじゃありません (BUKAN きれくない ❌)!",
    },
    examples: [
      {
        segments: [{ text: "京都", reading: "きょうと", colorIdx: 0 }, { text: "は " }, { text: "静", reading: "しず", colorIdx: 1 }, { text: "かです。" }],
        plainJp: "きょうとは しずかです。",
        romaji: "Kyouto wa shizuka desu.",
        indonesian: "Kyoto tenang.",
      },
      {
        segments: [{ text: "ここは あまり " }, { text: "にぎやか", colorIdx: 0 }, { text: "ではありません。" }],
        plainJp: "ここは あまり にぎやかではありません。",
        romaji: "Koko wa amari nigiyaka dewa arimasen.",
        indonesian: "Di sini tidak begitu ramai.",
      },
    ],
    quizzes: [
      {
        id: "gq-20",
        prompt: "Ubah 'きれい' (bersih) menjadi negatif sopan ('tidak bersih'):",
        beforeBlank: "この へやは ",
        afterBlank: "。",
        options: [
          { id: "a", label: "きれいではありません", isCorrect: true, explanation: "Tepat! きれい adalah kata sifat -な, sehingga negatifnya memakai ではありません / じゃありません." },
          { id: "b", label: "きれくないです", isCorrect: false, explanation: "きれい bukan kata sifat -い." },
          { id: "c", label: "きれいなじゃないです", isCorrect: false, explanation: "Sebelum です/じゃありません, kata sifat -な tidak memakai な." },
        ],
      },
      {
        id: "gq-20b",
        prompt: "Lengkapi 'Bapak Tanaka orang yang sehat/bugar': 'たなかさんは ____ です。'",
        beforeBlank: "たなかさんは ",
        afterBlank: " です。",
        options: [
          { id: "a", label: "げんき", isCorrect: true, explanation: "Benar! Sebelum です langsung pakai げんき tanpa な." },
          { id: "b", label: "げんきな", isCorrect: false, explanation: "な hanya muncul saat menempel langsung ke kata benda (げんきな ひと)." },
          { id: "c", label: "げんきく", isCorrect: false, explanation: "Akiran -く hanya untuk kata sifat -い." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Kota ini tidak sepi':",
      indonesianHint: "Kota ini tidak tenang/sepi.",
      tokens: ["このまちは", "しずか", "じゃありません", "。"],
      starIndex: 1,
      explanation: "このまちは + しずか + じゃありません.",
    },
  },
  {
    id: "g-adj-past",
    pattern: "〜かったです / 〜でした",
    titleId: "Bentuk Lampau Kata Sifat -い & -な",
    summaryId:
      "Untuk menyatakan sifat di masa lalu (kemarin, minggu lalu): Kata sifat -い berubah menjadi 〜かったです, sedangkan Kata sifat -な menjadi 〜でした.",
    formula: "[Akar -い] + かったです / [Kata Sifat -な] + でした",
    contextHook: "Dipakai setiap kali menceritakan pengalaman kemarin ('Makanannya enak sekali!', 'Ujiannya sulit').",
    compareNote: {
      otherPattern: "Negatif Lampau",
      differenceId: "Negatif lampau -い: 〜くなかったです (むずかしくなかったです). Negatif lampau -な: 〜じゃありませんでした.",
    },
    examples: [
      {
        segments: [{ text: "昨日", reading: "きのう", colorIdx: 0 }, { text: "の " }, { text: "映画", reading: "えいが", colorIdx: 1 }, { text: "は " }, { text: "面白", reading: "おもしろ", colorIdx: 2 }, { text: "かったです。" }],
        plainJp: "きのうの えいがは おもしろかったです。",
        romaji: "Kinou no eiga wa omoshirokatta desu.",
        indonesian: "Film kemarin sangat menarik.",
      },
      {
        segments: [{ text: "先週", reading: "せんしゅう", colorIdx: 0 }, { text: "は " }, { text: "暇", reading: "ひま", colorIdx: 1 }, { text: "でした。" }],
        plainJp: "せんしゅうは ひまでした。",
        romaji: "Senshuu wa hima deshita.",
        indonesian: "Minggu lalu saya senggang.",
      },
    ],
    quizzes: [
      {
        id: "gq-21",
        prompt: "Ubah 'おいしい' (enak) menjadi 'Kemarin makanannya enak':",
        beforeBlank: "きのうの りょうりは ",
        afterBlank: "。",
        options: [
          { id: "a", label: "おいしかったです", isCorrect: true, explanation: "Benar! い diganti menjadi かったです." },
          { id: "b", label: "おいしいでした", isCorrect: false, explanation: "Kata sifat -い tidak boleh langsung ditambah でした; harus かったです." },
          { id: "c", label: "おいしくなかったです", isCorrect: false, explanation: "くなかったです berarti 'dulu tidak enak' (negatif)." },
        ],
      },
      {
        id: "gq-21b",
        prompt: "Lengkapi 'Pesta kemarin malam tidak begitu ramai': 'きのうの パーティーは あまり ____。'",
        beforeBlank: "きのうの パーティーは あまり ",
        afterBlank: "。",
        options: [
          { id: "a", label: "にぎやかじゃありませんでした", isCorrect: true, explanation: "Tepat! Lampau negatif kata sifat -な memakai じゃありませんでした." },
          { id: "b", label: "にぎやかでした", isCorrect: false, explanation: "Ada kata あまり yang membutuhkan akhiran negatif." },
          { id: "c", label: "にぎやかくなかったです", isCorrect: false, explanation: "にぎやか adalah kata sifat -な, bukan -い." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Liburan minggu lalu sangat menyenangkan':",
      indonesianHint: "Liburan minggu lalu menyenangkan.",
      tokens: ["せんしゅうの", "やすみは", "たのしかった", "です"],
      starIndex: 2,
      explanation: "たのしい → lampau たのしかった + です.",
    },
  },
  {
    id: "g-adj-noun",
    pattern: "[Sifat い/な] + [Kata Benda] & あまり",
    titleId: "Kata Sifat Menjelaskan Benda & Adverbia Tingkat",
    summaryId:
      "Saat menerangkan kata benda: Kata sifat -い langsung ditempel (高い山), sedangkan Kata sifat -な wajib menyisipkan な (静かな町). Adverbia: とても (sangat) + positif, あまり (tidak begitu) + negatif.",
    formula: "[-い] + Benda / [-な] + な + Benda · あまり 〜ない",
    contextHook: "Ini alasan mengapa tipe kedua disebut Kata Sifat -な: karena huruf な muncul tepat sebelum kata benda!",
    compareNote: {
      otherPattern: "とても vs あまり",
      differenceId: "とても selalu diikuti kalimat POSITIF ('sangat enak'). あまり selalu diikuti kalimat NEGATIF ('tidak begitu enak').",
    },
    examples: [
      {
        segments: [{ text: "日本", reading: "にほん", colorIdx: 0 }, { text: "は " }, { text: "きれい", colorIdx: 1 }, { text: "な " }, { text: "国", reading: "くに", colorIdx: 2 }, { text: "です。" }],
        plainJp: "にほんは きれいな くにです。",
        romaji: "Nihon wa kirei na kuni desu.",
        indonesian: "Jepang adalah negara yang indah/bersih.",
      },
      {
        segments: [{ text: "この " }, { text: "本", reading: "ほん", colorIdx: 0 }, { text: "は あまり " }, { text: "高", reading: "たか", colorIdx: 1 }, { text: "くないです。" }],
        plainJp: "この ほんは あまり たかくないです。",
        romaji: "Kono hon wa amari takakunai desu.",
        indonesian: "Buku ini tidak begitu mahal.",
      },
    ],
    quizzes: [
      {
        id: "gq-22",
        prompt: "Lengkapi 'Dia adalah guru yang ramah (親切 / しんせつ — sifat-な)':",
        beforeBlank: "あの方は ",
        afterBlank: " 先生です。",
        options: [
          { id: "a", label: "しんせつな", isCorrect: true, explanation: "Tepat! Kata sifat -な wajib memakai な sebelum kata benda (先生)." },
          { id: "b", label: "しんせつの", isCorrect: false, explanation: "Kata sifat -な tidak memakai の sebelum kata benda, melainkan な." },
          { id: "c", label: "しんせつ", isCorrect: false, explanation: "Tanpa な tidak bisa langsung menerangkan kata benda 先生." },
        ],
      },
      {
        id: "gq-22b",
        prompt: "Lengkapi kalimat dengan kata 'あまり': 'この テストは あまり ____。'",
        beforeBlank: "この テストは あまり ",
        afterBlank: "。",
        options: [
          { id: "a", label: "むずかしくないです", isCorrect: true, explanation: "Benar! あまり wajib berpasangan dengan bentuk negatif (tidak begitu sulit)." },
          { id: "b", label: "むずかしいです", isCorrect: false, explanation: "あまり tidak boleh dipakai dengan kalimat positif biasa." },
          { id: "c", label: "むずかしかったです", isCorrect: false, explanation: "Harus dalam bentuk negatif (むずかしくなかったです / むずかしくないです)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Tokyo adalah kota yang ramai':",
      indonesianHint: "Tokyo adalah kota yang ramai.",
      tokens: ["とうきょうは", "にぎやかな", "まち", "です"],
      starIndex: 1,
      explanation: "にぎやか (sifat -な) + な + まち (kota) + です.",
    },
  },
  {
    id: "g-suki-jouzu",
    pattern: "〜が 好き / 嫌い / 上手 / 下手",
    titleId: "Kesukaan & Kemahiran (Pakai Partikel が!)",
    summaryId:
      "Untuk menyatakan suka (好き), tidak suka (嫌い), pandai (上手), atau kurang pandai (下手) terhadap sesuatu, objeknya ditandai partikel が (BUKAN を!).",
    formula: "[Topik] + は + [Benda/Hal] + が + 好き / 嫌い / 上手 / 下手 + です",
    contextHook: "Jebakan nomor satu di N5: 'Saya suka sushi' memakai が (おすしが すきです), bukan を!",
    compareNote: {
      otherPattern: "〜を (Partikel Objek)",
      differenceId: "Kata kerja aksi (食べます) pakai を. Kata sifat kesukaan/kemampuan (好き・上手・わかります) wajib pakai が!",
    },
    examples: [
      {
        segments: [{ text: "私", reading: "わたし", colorIdx: 0 }, { text: "は " }, { text: "音楽", reading: "おんがく", colorIdx: 1 }, { text: "が " }, { text: "好", reading: "す", colorIdx: 2 }, { text: "きです。" }],
        plainJp: "わたしは おんがくが すきです。",
        romaji: "Watashi wa ongaku ga suki desu.",
        indonesian: "Saya suka musik.",
      },
      {
        segments: [{ text: "妹", reading: "いもうと", colorIdx: 0 }, { text: "は " }, { text: "料理", reading: "りょうり", colorIdx: 1 }, { text: "が " }, { text: "上手", reading: "じょうず", colorIdx: 2 }, { text: "です。" }],
        plainJp: "いもうとは りょうりが じょうずです。",
        romaji: "Imouto wa ryouri ga jouzu desu.",
        indonesian: "Adik perempuan saya pandai memasak.",
      },
    ],
    quizzes: [
      {
        id: "gq-23",
        prompt: "Pilih partikel yang tepat: 'わたしは 日本の アニメ ____ だいすきです。'",
        beforeBlank: "わたしは 日本の アニメ ",
        afterBlank: " だいすきです。",
        options: [
          { id: "a", label: "が", isCorrect: true, explanation: "Tepat! 好き/大好き selalu memakai partikel が untuk hal yang disukai." },
          { id: "b", label: "を", isCorrect: false, explanation: "好き adalah kata sifat -な, tidak memakai partikel を." },
          { id: "c", label: "で", isCorrect: false, explanation: "で tidak dipakai dengan 好き." },
        ],
      },
      {
        id: "gq-23b",
        prompt: "Merendah saat ditanya apakah pandai menyanyi ('Tidak, saya kurang pandai'):",
        beforeBlank: "いいえ、あまり ",
        afterBlank: "。",
        options: [
          { id: "a", label: "じょうずじゃありません", isCorrect: true, explanation: "Benar! 上手 adalah kata sifat -な → negatifnya じょうずじゃありません." },
          { id: "b", label: "じょうずくないです", isCorrect: false, explanation: "上手 bukan kata sifat -い." },
          { id: "c", label: "じょうずません", isCorrect: false, explanation: "ません hanya untuk kata kerja." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saudara Kenji pandai bermain tenis':",
      indonesianHint: "Kenji pandai bermain tenis.",
      tokens: ["けんじさんは", "テニスが", "じょうず", "です"],
      starIndex: 1,
      explanation: "けんじさんは + テニスが + じょうず + です.",
    },
  },
];
