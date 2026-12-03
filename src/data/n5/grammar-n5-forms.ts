import { GrammarN5Lesson } from "@/types/learning";

export const GRAMMAR_N5_FORMS: GrammarN5Lesson[] = [
  {
    id: "g-hoshii",
    pattern: "〜が ほしいです",
    titleId: "Menginginkan Suatu Benda",
    summaryId:
      "Menyatakan keinginan memiliki suatu benda ('Saya ingin [benda]'). Benda yang diinginkan ditandai partikel が.",
    formula: "[Kata Benda] + が + ほしいです / ほしくないです",
    contextHook: "Dipakai saat ditanya hadiah ulang tahun apa yang kamu inginkan atau saat melihat barang di etalase.",
    compareNote: {
      otherPattern: "〜たいです",
      differenceId: "ほしいです dipakai untuk BENDA (カメラが ほしい). 〜たいです dipakai untuk AKSI/KATA KERJA (カメラを 買いたい).",
    },
    examples: [
      {
        segments: [{ text: "新", reading: "あたら", colorIdx: 0 }, { text: "しい " }, { text: "パソコン", colorIdx: 1 }, { text: "が ほしいです。" }],
        plainJp: "あたらしい パソコンが ほしいです。",
        romaji: "Atarashii pasokon ga hoshii desu.",
        indonesian: "Saya ingin komputer baru.",
      },
      {
        segments: [{ text: "今", reading: "いま", colorIdx: 0 }, { text: "は " }, { text: "何", reading: "なに", colorIdx: 1 }, { text: "も ほしくないです。" }],
        plainJp: "いまは なにも ほしくないです。",
        romaji: "Ima wa nanimo hoshikunai desu.",
        indonesian: "Sekarang saya tidak ingin apa-apa.",
      },
    ],
    quizzes: [
      {
        id: "gq-24",
        prompt: "Lengkapi kalimat 'Saya ingin jam tangan baru': 'あたらしい とけい ____ ほしいです。'",
        beforeBlank: "あたらしい とけい ",
        afterBlank: " ほしいです。",
        options: [
          { id: "a", label: "が", isCorrect: true, explanation: "Tepat! Benda yang diinginkan dengan ほしい memakai partikel が." },
          { id: "b", label: "を", isCorrect: false, explanation: "ほしい adalah kata sifat -い, objek keinginannya pakai が (boleh を hanya dalam konteks khusus, tapi N5 pakai が)." },
          { id: "c", label: "で", isCorrect: false, explanation: "で tidak dipakai dengan ほしい." },
        ],
      },
      {
        id: "gq-24b",
        prompt: "Ubah ke bentuk negatif ('Saya tidak mau mobil'): 'くるまは ____。'",
        beforeBlank: "くるまは ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ほしくないです", isCorrect: true, explanation: "Benar! ほしい adalah kata sifat -い → negatifnya ほしくないです." },
          { id: "b", label: "ほしいじゃありません", isCorrect: false, explanation: "ほしい mengikuti aturan kata sifat -い, bukan -な." },
          { id: "c", label: "ほしません", isCorrect: false, explanation: "ほしい bukan kata kerja." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saya ingin waktu libur':",
      indonesianHint: "Saya ingin hari libur.",
      tokens: ["わたしは", "やすみが", "ほしい", "です"],
      starIndex: 1,
      explanation: "わたしは + やすみが + ほしい + です.",
    },
  },
  {
    id: "g-tai",
    pattern: "〜たいです",
    titleId: "Ingin Melakukan Sesuatu",
    summaryId:
      "Menyatakan keinginan melakukan suatu tindakan dengan mengambil akar kata kerja bentuk ます lalu ditambah たいです.",
    formula: "[Akar Kata Kerja ます] + たいです / たくないです",
    contextHook: "Dipakai saat cerita cita-cita atau rencana liburan ('Ingin pergi ke Jepang', 'Ingin makan ramen').",
    compareNote: {
      otherPattern: "〜が ほしいです",
      differenceId: "食べます → 食べたいです (ingin makan). ほしい hanya untuk benda, bukan kata kerja.",
    },
    examples: [
      {
        segments: [{ text: "日本", reading: "にほん", colorIdx: 0 }, { text: "へ " }, { text: "行", reading: "い", colorIdx: 1 }, { text: "きたいです。" }],
        plainJp: "にほんへ いきたいです。",
        romaji: "Nihon e ikitai desu.",
        indonesian: "Saya ingin pergi ke Jepang.",
      },
      {
        segments: [{ text: "つめたい " }, { text: "水", reading: "みず", colorIdx: 0 }, { text: "を " }, { text: "飲", reading: "の", colorIdx: 1 }, { text: "みたいです。" }],
        plainJp: "つめたい みずを のみたいです。",
        romaji: "Tsumetai mizu o nomitai desu.",
        indonesian: "Saya ingin minum air dingin.",
      },
    ],
    quizzes: [
      {
        id: "gq-25",
        prompt: "Ubah 食べます (makan) menjadi 'Ingin makan sushi': 'おすしを ____。'",
        beforeBlank: "おすしを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "たべたいです", isCorrect: true, explanation: "Tepat! Buang ます dari たべます → たべ + たいです." },
          { id: "b", label: "たべるたいです", isCorrect: false, explanation: "Bukan bentuk kamus (たべる), melainkan akar ます (たべ)." },
          { id: "c", label: "たべてほしいです", isCorrect: false, explanation: "〜てほしい berarti 'ingin orang lain melakukan', bukan keinginan diri sendiri." },
        ],
      },
      {
        id: "gq-25b",
        prompt: "Bentuk negatif 'Hari ini tidak ingin keluar': 'きょうは そとへ ____。'",
        beforeBlank: "きょうは そとへ ",
        afterBlank: "。",
        options: [
          { id: "a", label: "でたくないです", isCorrect: true, explanation: "Benar! Akhiran たい berubah seperti kata sifat -い → たくないです." },
          { id: "b", label: "でたいじゃありません", isCorrect: false, explanation: "〜たい tidak memakai じゃありません." },
          { id: "c", label: "でないたいです", isCorrect: false, explanation: "Negatif ditempel di akhir たい (たくない), bukan di awal." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Tahun depan saya ingin pergi ke Kyoto':",
      indonesianHint: "Tahun depan saya ingin pergi ke Kyoto.",
      tokens: ["らいねん", "きょうとへ", "いきたい", "です"],
      starIndex: 2,
      explanation: "らいねん + きょうとへ + いきたい + です.",
    },
  },
  {
    id: "g-mashou",
    pattern: "〜ませんか / 〜ましょう",
    titleId: "Mengajak Seseorang ('Maukah...?' / 'Ayo...')",
    summaryId:
      "〜ませんか lebih sopan dan halus untuk mengajak orang lain ('Maukah kita...?'), sedangkan 〜ましょう lebih tegas/antusias ('Ayo kita...!').",
    formula: "[Akar Kata Kerja ます] + ませんか / ましょう",
    contextHook: "Pola ajakan paling sering keluar di soal Choukai N5 tentang janji bertemu teman!",
    compareNote: {
      otherPattern: "〜ましょうか",
      differenceId: "〜ませんか = mengajak bersama ('Ayo makan siang bareng?'). 〜ましょうか = menawarkan bantuan ('Mau saya bantu bawakan?').",
    },
    examples: [
      {
        segments: [{ text: "いっしょに " }, { text: "昼", reading: "ひる", colorIdx: 0 }, { text: "ごはんを " }, { text: "食", reading: "た", colorIdx: 1 }, { text: "べませんか。" }],
        plainJp: "いっしょに ひるごはんを たべませんか。",
        romaji: "Issho ni hirugohan o tabemasen ka.",
        indonesian: "Maukah makan siang bersama?",
      },
      {
        segments: [{ text: "ええ、" }, { text: "食", reading: "た", colorIdx: 0 }, { text: "べましょう。" }],
        plainJp: "ええ、たべましょう。",
        romaji: "Ee, tabemashou.",
        indonesian: "Ya, ayo kita makan!",
      },
    ],
    quizzes: [
      {
        id: "gq-26",
        prompt: "Mengajak teman minum kopi dengan sopan: 'いっしょに コーヒーを ____。'",
        beforeBlank: "いっしょに コーヒーを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "のみませんか", isCorrect: true, explanation: "Tepat! 〜ませんか dipakai untuk mengajak lawan bicara dengan sopan." },
          { id: "b", label: "のみましたか", isCorrect: false, explanation: "のみましたか berarti 'Apakah sudah minum?' (bertanya lampau)." },
          { id: "c", label: "のまないで", isCorrect: false, explanation: "のまないで berarti 'jangan minum'." },
        ],
      },
      {
        id: "gq-26b",
        prompt: "Menyetujui ajakan teman untuk beristirahat sejenak ('Ya, ayo istirahat!'):",
        beforeBlank: "ええ、ちょっと ",
        afterBlank: "。",
        options: [
          { id: "a", label: "やすみましょう", isCorrect: true, explanation: "Benar! Menjawab ajakan dengan antusias memakai 〜ましょう." },
          { id: "b", label: "やすみません", isCorrect: false, explanation: "やすみません berarti 'tidak istirahat'." },
          { id: "c", label: "やすみました", isCorrect: false, explanation: "Lampau, padahal baru akan istirahat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun ajakan 'Maukah nonton film hari Sabtu?':",
      indonesianHint: "Maukah menonton film pada hari Sabtu?",
      tokens: ["どようびに", "えいがを", "みませんか", "。"],
      starIndex: 1,
      explanation: "どようびに (hari Sabtu) + えいがを + みませんか.",
    },
  },
  {
    id: "g-mashouka",
    pattern: "〜ましょうか",
    titleId: "Menawarkan Bantuan ('Perlu Saya ...?')",
    summaryId:
      "Menawarkan diri untuk membantu melakukan sesuatu bagi lawan bicara ('Bolehkah saya bantu ...? / Mau saya ...?').",
    formula: "[Akar Kata Kerja ます] + ましょうか",
    contextHook: "Dipakai saat melihat teman membawa barang berat, ruangan pengap (buka jendela), atau menawarkan jemputan.",
    compareNote: {
      otherPattern: "〜ませんか",
      differenceId: "てつだいましょうか = 'Mau saya bantu?'. てつだいませんか = 'Maukah kamu membantu bersama?'.",
    },
    examples: [
      {
        segments: [{ text: "荷物", reading: "にもつ", colorIdx: 0 }, { text: "を " }, { text: "持", reading: "も", colorIdx: 1 }, { text: "ちましょうか。" }],
        plainJp: "にもつを もちましょうか。",
        romaji: "Nimotsu o mochimashou ka.",
        indonesian: "Mau saya bawakan barangnya?",
      },
      {
        segments: [{ text: "窓", reading: "まど", colorIdx: 0 }, { text: "を " }, { text: "開", reading: "あ", colorIdx: 1 }, { text: "けましょうか。" }],
        plainJp: "まどを あけましょうか。",
        romaji: "Mado o akemashou ka.",
        indonesian: "Perlu saya bukakan jendelanya?",
      },
    ],
    quizzes: [
      {
        id: "gq-27",
        prompt: "Melihat teman kesulitan mengerjakan tugas, kamu menawarkan bantuan:",
        beforeBlank: "",
        afterBlank: "",
        options: [
          { id: "a", label: "てつだいましょうか。", isCorrect: true, explanation: "Benar! 〜ましょうか menawarkan bantuan kepada orang lain." },
          { id: "b", label: "てつだってください。", isCorrect: false, explanation: "てつだってください berarti 'Tolong bantu saya'." },
          { id: "c", label: "てつだいましたか。", isCorrect: false, explanation: "Berarti 'Apakah kamu sudah membantu?'." },
        ],
      },
      {
        id: "gq-27b",
        prompt: "Menolak tawaran bantuan secara sopan ('Tidak apa-apa, terima kasih'):",
        beforeBlank: "すみません、",
        afterBlank: "。",
        options: [
          { id: "a", label: "けっこうです", isCorrect: true, explanation: "Tepat! けっこうです / だいじょうぶです dipakai menolak tawaran dengan halus." },
          { id: "b", label: "もちましょう", isCorrect: false, explanation: "Itu artinya mengajak memegang bersama." },
          { id: "c", label: "ほしいです", isCorrect: false, explanation: "Kurang tepat untuk merespons tawaran bantuan." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun tawaran 'Mau saya ambilkan payung?':",
      indonesianHint: "Mau saya pinjamkan payung?",
      tokens: ["かさを", "かしましょうか", "。", ""],
      starIndex: 1,
      explanation: "かさを + かしましょうか (mau saya pinjamkan?).",
    },
  },
  {
    id: "g-te-imasu",
    pattern: "〜ています",
    titleId: "Sedang Berlangsung & Status / Pekerjaan",
    summaryId:
      "Bentuk-て + います memiliki dua fungsi utama di N5: (1) aksi yang sedang berlangsung saat ini ('sedang makan'), dan (2) status/kebiasaan tetap ('tinggal di Tokyo', 'sudah menikah').",
    formula: "[Kata Kerja Bentuk-て] + います",
    contextHook: "Dipakai untuk menjawab 'Lagi ngapain?' sekaligus mengenalkan di mana kamu tinggal atau bekerja.",
    compareNote: {
      otherPattern: "〜ます (Kebiasaan/Akan Datang)",
      differenceId: "食べます = akan makan / biasa makan. 食べています = SEDANG makan sekarang.",
    },
    examples: [
      {
        segments: [{ text: "今", reading: "いま", colorIdx: 0 }, { text: "、" }, { text: "本", reading: "ほん", colorIdx: 1 }, { text: "を " }, { text: "読", reading: "よ", colorIdx: 2 }, { text: "んでいます。" }],
        plainJp: "いま、ほんを よんでいます。",
        romaji: "Ima, hon o yondeimasu.",
        indonesian: "Sekarang saya sedang membaca buku.",
      },
      {
        segments: [{ text: "大阪", reading: "おおさか", colorIdx: 0 }, { text: "に " }, { text: "住", reading: "す", colorIdx: 1 }, { text: "んでいます。" }],
        plainJp: "おおさかに すんでいます。",
        romaji: "Oosaka ni sundeimasu.",
        indonesian: "Saya tinggal di Osaka.",
      },
    ],
    quizzes: [
      {
        id: "gq-28",
        prompt: "Lengkapi 'Adik sedang tidur sekarang': 'おとうとは いま ____。'",
        beforeBlank: "おとうとは いま ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ねています", isCorrect: true, explanation: "Tepat! ねます → ねて + います (sedang tidur)." },
          { id: "b", label: "ねます", isCorrect: false, explanation: "ねます berarti 'akan tidur / biasa tidur', bukan 'sedang tidur'." },
          { id: "c", label: "ねました", isCorrect: false, explanation: "ねました adalah lampau." },
        ],
      },
      {
        id: "gq-28b",
        prompt: "Menyatakan status 'Saya bekerja di bank' (keadaan saat ini):",
        beforeBlank: "ぎんこうで ",
        afterBlank: "。",
        options: [
          { id: "a", label: "はたらいています", isCorrect: true, explanation: "Benar! Pekerjaan/status tetap memakai 〜ています." },
          { id: "b", label: "はたらきます", isCorrect: false, explanation: "Untuk profesi yang sedang dijalani terus-menerus pakai はたらいています." },
          { id: "c", label: "はたらいてください", isCorrect: false, explanation: "Berarti 'Tolong bekerja'." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Guru sedang menulis kanji di papan':",
      indonesianHint: "Guru sedang menulis kanji.",
      tokens: ["せんせいは", "かんじを", "かいて", "います"],
      starIndex: 2,
      explanation: "かく → かいて + います.",
    },
  },
  {
    id: "g-te-moiidesu",
    pattern: "〜てもいいですか",
    titleId: "Meminta & Memberikan Izin ('Bolehkah ...?')",
    summaryId:
      "Digunakan untuk meminta izin dengan sopan ('Bolehkah saya duduk di sini?') atau mengizinkan ('Ya, boleh').",
    formula: "[Kata Kerja Bentuk-て] + もいいです(か)",
    contextHook: "Wajib hafal saat liburan ke Jepang: boleh foto? boleh coba pakai? boleh masuk?",
    compareNote: {
      otherPattern: "〜てはいけません",
      differenceId: "てもいいです = BOLEH dilakukan. てはいけません = DILARANG dilakukan.",
    },
    examples: [
      {
        segments: [{ text: "ここで " }, { text: "写真", reading: "しゃしん", colorIdx: 0 }, { text: "を " }, { text: "撮", reading: "と", colorIdx: 1 }, { text: "ってもいいですか。" }],
        plainJp: "ここで しゃしんを とってもいいですか。",
        romaji: "Koko de shashin o tottemo ii desu ka.",
        indonesian: "Bolehkah saya mengambil foto di sini?",
      },
      {
        segments: [{ text: "はい、ここに " }, { text: "座", reading: "すわ", colorIdx: 0 }, { text: "ってもいいですよ。" }],
        plainJp: "はい、ここに すわってもいいですよ。",
        romaji: "Hai, koko ni suwattemo ii desu yo.",
        indonesian: "Ya, boleh duduk di sini.",
      },
    ],
    quizzes: [
      {
        id: "gq-29",
        prompt: "Meminta izin menyalakan AC: 'エアコンを ____ いいですか。'",
        beforeBlank: "エアコンを ",
        afterBlank: " いいですか。",
        options: [
          { id: "a", label: "つけても", isCorrect: true, explanation: "Benar! つける → つけて + もいいですか." },
          { id: "b", label: "つけるも", isCorrect: false, explanation: "Harus memakai bentuk-て (つけて), bukan bentuk kamus." },
          { id: "c", label: "つけては", isCorrect: false, explanation: "つけては dipakai untuk larangan (〜てはいけません)." },
        ],
      },
      {
        id: "gq-29b",
        prompt: "Meminta izin pulang lebih awal: 'きょうは はやく ____ いいですか。'",
        beforeBlank: "きょうは はやく ",
        afterBlank: " いいですか。",
        options: [
          { id: "a", label: "かえっても", isCorrect: true, explanation: "Tepat! かえる (Gol. 1) → かえって + もいいですか." },
          { id: "b", label: "かえりても", isCorrect: false, explanation: "Bentuk-て dari かえる adalah かえって." },
          { id: "c", label: "かえったも", isCorrect: false, explanation: "Tidak memakai bentuk lampau た sebelum もいい." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun izin 'Bolehkah saya menggunakan pulpen ini?':",
      indonesianHint: "Bolehkah saya memakai pulpen ini?",
      tokens: ["このペンを", "つかっても", "いい", "ですか"],
      starIndex: 1,
      explanation: "つかう → つかって + もいいですか.",
    },
  },
  {
    id: "g-te-wa-ikemasen",
    pattern: "〜てはいけません",
    titleId: "Larangan Sopan ('Dilarang / Tidak Boleh ...')",
    summaryId:
      "Menyatakan larangan atau aturan yang tidak boleh dilanggar di tempat umum, sekolah, maupun kantor.",
    formula: "[Kata Kerja Bentuk-て] + はいけません",
    contextHook: "Sering muncul di rambu peringatan dan pengumuman museum/perpustakaan di soal Dokkai.",
    compareNote: {
      otherPattern: "〜ないでください",
      differenceId: "てはいけません = larangan tegas/aturan ('Dilarang merokok'). ないでください = permintaan halus agar tidak melakukan ('Tolong jangan merokok').",
    },
    examples: [
      {
        segments: [{ text: "ここで タバコを " }, { text: "吸", reading: "す", colorIdx: 0 }, { text: "ってはいけません。" }],
        plainJp: "ここで タバコを すってはいけません。",
        romaji: "Koko de tabako o suttewa ikemasen.",
        indonesian: "Dilarang merokok di sini.",
      },
      {
        segments: [{ text: "図書館", reading: "としょかん", colorIdx: 0 }, { text: "で " }, { text: "大", reading: "おお", colorIdx: 1 }, { text: "きい " }, { text: "声", reading: "こえ", colorIdx: 1 }, { text: "で " }, { text: "話", reading: "はな", colorIdx: 2 }, { text: "してはいけません。" }],
        plainJp: "としょかんで おおきい こえで はなしてはいけません。",
        romaji: "Toshokan de ookii koe de hanashitewa ikemasen.",
        indonesian: "Tidak boleh berbicara dengan suara keras di perpustakaan.",
      },
    ],
    quizzes: [
      {
        id: "gq-30",
        prompt: "Lengkapi aturan ujian 'Dilarang melihat kamus': 'テストの とき じしょを ____。'",
        beforeBlank: "テストの とき じしょを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "みてはいけません", isCorrect: true, explanation: "Benar! みます → みて + はいけません = dilarang melihat." },
          { id: "b", label: "みてもいいです", isCorrect: false, explanation: "Berarti 'boleh melihat', bertentangan dengan maksud larangan." },
          { id: "c", label: "みるはいけません", isCorrect: false, explanation: "Sebelum はいけません wajib bentuk-て." },
        ],
      },
      {
        id: "gq-30b",
        prompt: "Dilarang masuk ke ruangan ini ('この へやに ____'):",
        beforeBlank: "この へやに ",
        afterBlank: "。",
        options: [
          { id: "a", label: "はいってはいけません", isCorrect: true, explanation: "Tepat! はいる → はいって + はいけません." },
          { id: "b", label: "はいりてはいけません", isCorrect: false, explanation: "はいる (Gol. 1) bentuk-て nya adalah はいって." },
          { id: "c", label: "はいってはいいです", isCorrect: false, explanation: "Kombinasi salah; izin memakai てもいい." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun larangan 'Tidak boleh makan di dalam kelas':",
      indonesianHint: "Tidak boleh makan di ruang kelas.",
      tokens: ["きょうしつで", "たべては", "いけません", "。"],
      starIndex: 1,
      explanation: "きょうしつで + たべては + いけません.",
    },
  },
  {
    id: "g-te-chain",
    pattern: "〜て、〜 (Rangkaian Aksi & Sifat)",
    titleId: "Menyambung Dua Aksi Berurutan atau Sifat",
    summaryId:
      "Bentuk-て dipakai sebagai kata sambung 'lalu / dan': (1) dua aksi berurutan (bangun lalu makan), (2) dua kata sifat -い (〜くて) atau -な (〜で).",
    formula: "[KK Bentuk-て]、[KK2] · [Sifat-い → くて]、[Sifat2] · [Sifat-な + で]、[Sifat2]",
    contextHook: "Kunci untuk berhenti bicara pakai kalimat terputus-putus dan mulai menyusun kalimat panjang natural!",
    compareNote: {
      otherPattern: "〜と (Untuk Kata Benda)",
      differenceId: "と menyambung kata benda; bentuk-て menyambung kata kerja dan kata sifat!",
    },
    examples: [
      {
        segments: [{ text: "朝", reading: "あさ", colorIdx: 0 }, { text: " " }, { text: "起", reading: "お", colorIdx: 1 }, { text: "きて、顔を " }, { text: "洗", reading: "あら", colorIdx: 2 }, { text: "います。" }],
        plainJp: "あさ おきて、かおを あらいます。",
        romaji: "Asa okite, kao o araimasu.",
        indonesian: "Pagi bangun lalu mencuci muka.",
      },
      {
        segments: [{ text: "この 店は " }, { text: "安", reading: "やす", colorIdx: 0 }, { text: "くて、" }, { text: "おい", colorIdx: 1 }, { text: "しいです。" }],
        plainJp: "この みせは やすくて、おいしいです。",
        romaji: "Kono mise wa yasukute, oishii desu.",
        indonesian: "Toko ini murah dan enak.",
      },
    ],
    quizzes: [
      {
        id: "gq-31",
        prompt: "Sambung dua sifat: 'Kamar ini luas dan bersih': 'この へやは ____ きれいです。'",
        beforeBlank: "この へやは ",
        afterBlank: " きれいです。",
        options: [
          { id: "a", label: "ひろくて、", isCorrect: true, explanation: "Tepat! ひろい (kata sifat -い) berubah menjadi ひろくて saat disambung." },
          { id: "b", label: "ひろいで、", isCorrect: false, explanation: "Kata sifat -い tidak memakai で, melainkan くて." },
          { id: "c", label: "ひろいと", isCorrect: false, explanation: "と tidak dipakai menyambung kata sifat." },
        ],
      },
      {
        id: "gq-31b",
        prompt: "Sambung kata sifat -な: 'Dia baik hati dan terkenal': 'あの 人は しんせつ ____ 有名です。'",
        beforeBlank: "あの 人は しんせつ ",
        afterBlank: " 有名です。",
        options: [
          { id: "a", label: "で、", isCorrect: true, explanation: "Benar! Kata sifat -な disambung memakai で (しんせつで)." },
          { id: "b", label: "くて、", isCorrect: false, explanation: "くて hanya untuk kata sifat -い." },
          { id: "c", label: "なて、", isCorrect: false, explanation: "Tidak ada bentuk なて." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saya pergi ke stasiun lalu naik kereta':",
      indonesianHint: "Pergi ke stasiun lalu naik kereta.",
      tokens: ["えきへ", "いって、", "でんしゃに", "のります"],
      starIndex: 1,
      explanation: "えきへ いって (pergi ke stasiun lalu) + でんしゃに のります (naik kereta).",
    },
  },
  {
    id: "g-te-kara",
    pattern: "〜てから",
    titleId: "Setelah Melakukan Aksi Pertama",
    summaryId:
      "Menekankan bahwa aksi kedua baru dilakukan SETELAH aksi pertama benar-benar selesai ('Setelah ..., barulah ...').",
    formula: "[Kata Kerja Bentuk-て] + から、[Kalimat Aksi Kedua]",
    contextHook: "Dipakai dalam instruksi: 'Setelah selesai bekerja, ayo makan bersama', 'Setelah cuci tangan, silakan makan'.",
    compareNote: {
      otherPattern: "〜まえに (Sebelum)",
      differenceId: "〜てから = SETELAH aksi 1 selesai. 〜まえに = SEBELUM aksi 1 dilakukan.",
    },
    examples: [
      {
        segments: [{ text: "仕事", reading: "しごと", colorIdx: 0 }, { text: "が " }, { text: "終", reading: "お", colorIdx: 1 }, { text: "わってから、" }, { text: "帰", reading: "かえ", colorIdx: 2 }, { text: "ります。" }],
        plainJp: "しごとが おわってから、かえります。",
        romaji: "Shigoto ga owatte kara, kaerimasu.",
        indonesian: "Setelah pekerjaan selesai, saya pulang.",
      },
      {
        segments: [{ text: "手", reading: "て", colorIdx: 0 }, { text: "を " }, { text: "洗", reading: "あら", colorIdx: 1 }, { text: "ってから、" }, { text: "食", reading: "た", colorIdx: 2 }, { text: "べます。" }],
        plainJp: "てを あらってから、たべます。",
        romaji: "Te o aratte kara, tabemasu.",
        indonesian: "Setelah mencuci tangan, saya makan.",
      },
    ],
    quizzes: [
      {
        id: "gq-32",
        prompt: "Lengkapi 'Setelah makan malam, saya belajar': 'ばんごはんを ____、べんきょうします。'",
        beforeBlank: "ばんごはんを ",
        afterBlank: "、べんきょうします。",
        options: [
          { id: "a", label: "たべてから", isCorrect: true, explanation: "Benar! Bentuk-て (たべて) + から = setelah makan." },
          { id: "b", label: "たべるから", isCorrect: false, explanation: "Bentuk kamus + から bermakna 'karena akan makan', bukan 'setelah'." },
          { id: "c", label: "たべたから", isCorrect: false, explanation: "Bentuk-た + から bermakna 'karena sudah makan'." },
        ],
      },
      {
        id: "gq-32b",
        prompt: "Setelah datang ke Jepang, saya mulai belajar kanji ('日本へ ____、かんじを ならいました'):",
        beforeBlank: "日本へ ",
        afterBlank: "、かんじを ならいました。",
        options: [
          { id: "a", label: "きてから", isCorrect: true, explanation: "Tepat! 来ます → きて + から = setelah datang." },
          { id: "b", label: "くるから", isCorrect: false, explanation: "Artinya menjadi 'karena datang'." },
          { id: "c", label: "きたまえに", isCorrect: false, explanation: "Kombinasi salah." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Setelah pulang ke rumah, saya minum teh':",
      indonesianHint: "Setelah pulang ke rumah, minum teh.",
      tokens: ["いえへ", "かえってから、", "おちゃを", "のみます"],
      starIndex: 1,
      explanation: "いえへ かえってから (setelah pulang) + おちゃを のみます.",
    },
  },
  {
    id: "g-naide-kudasai",
    pattern: "〜ないでください",
    titleId: "Permintaan Jangan Melakukan ('Tolong Jangan ...')",
    summaryId:
      "Kebalikan dari 〜てください: gunakan bentuk-ない (tanpa です) + でください untuk meminta orang lain agar tidak melakukan sesuatu dengan sopan.",
    formula: "[Kata Kerja Bentuk-ない] + でください",
    contextHook: "Dipakai di rumah sakit, kelas, atau museum ('Tolong jangan lupa paspor', 'Tolong jangan ambil foto').",
    compareNote: {
      otherPattern: "〜てはいけません",
      differenceId: "〜ないでください bernada permohonan halus ('Tolong jangan...'). 〜てはいけません adalah aturan larangan keras ('Dilarang...').",
    },
    examples: [
      {
        segments: [{ text: "ここへ " }, { text: "車", reading: "くるま", colorIdx: 0 }, { text: "を " }, { text: "止", reading: "と", colorIdx: 1 }, { text: "めないでください。" }],
        plainJp: "ここへ くるまを とめないでください。",
        romaji: "Koko e kuruma o tomenaide kudasai.",
        indonesian: "Tolong jangan parkir mobil di sini.",
      },
      {
        segments: [{ text: "明日", reading: "あした", colorIdx: 0 }, { text: "の " }, { text: "テストを " }, { text: "忘", reading: "わす", colorIdx: 1 }, { text: "れないでください。" }],
        plainJp: "あしたの テストを わすれないでください。",
        romaji: "Ashita no tesuto o wasurenaide kudasai.",
        indonesian: "Tolong jangan lupakan ujian besok.",
      },
    ],
    quizzes: [
      {
        id: "gq-33",
        prompt: "Ubah 忘れます (lupa) menjadi 'Tolong jangan lupa':",
        beforeBlank: "かさ を ",
        afterBlank: "。",
        options: [
          { id: "a", label: "わすれないでください", isCorrect: true, explanation: "Benar! Bentuk-ない (わすれない) + でください." },
          { id: "b", label: "わすれませんでください", isCorrect: false, explanation: "Tidak boleh memakai bentuk sopan ません sebelum でください." },
          { id: "c", label: "わすれてください", isCorrect: false, explanation: "Artinya malah menjadi 'Tolong lupakan!'." },
        ],
      },
      {
        id: "gq-33b",
        prompt: "Ubah 書きます (menulis) menjadi 'Tolong jangan menulis dengan pensil merah':",
        beforeBlank: "あかい ペンで ",
        afterBlank: "。",
        options: [
          { id: "a", label: "かかないでください", isCorrect: true, explanation: "Tepat! 書く → かかない (bentuk-ない) + でください." },
          { id: "b", label: "かきないでください", isCorrect: false, explanation: "Gol. 1 pakai vokal -a (かかない), bukan -i (かきない)." },
          { id: "c", label: "かいてください", isCorrect: false, explanation: "Artinya 'Tolong tulis', kebalikan dari soal." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Tolong jangan khawatir':",
      indonesianHint: "Tolong jangan khawatir.",
      tokens: ["どうぞ", "しんぱい", "しないで", "ください"],
      starIndex: 2,
      explanation: "しんぱいする → しんぱいしない + でください.",
    },
  },
  {
    id: "g-jisho-koto",
    pattern: "[Kamus] + のが 好き・上手",
    titleId: "Membendakan Kata Kerja (Hobi / Kemampuan)",
    summaryId:
      "Menambahkan の (atau こと) setelah kata kerja bentuk kamus mengubahnya menjadi kata benda ('hal membaca', 'kegiatan berenang') agar bisa dipasangkan dengan 好き atau 上手.",
    formula: "[Kata Kerja Kamus] + のが + 好き / 上手 / 下手 + です",
    contextHook: "Dipakai saat menceritakan hobi ('Saya suka menonton film', 'Saya pandai memasak').",
    compareNote: {
      otherPattern: "Kata Benda + が 好き",
      differenceId: "Kalau langsung kata benda pakai が好き (えいがが すき). Kalau kata kerja, wajib diubah dulu dengan の (えいがを みるのが すき).",
    },
    examples: [
      {
        segments: [{ text: "私", reading: "わたし", colorIdx: 0 }, { text: "は " }, { text: "絵", reading: "え", colorIdx: 1 }, { text: "を " }, { text: "描", reading: "か", colorIdx: 1 }, { text: "くのが " }, { text: "好", reading: "す", colorIdx: 2 }, { text: "きです。" }],
        plainJp: "わたしは えを かくのが すきです。",
        romaji: "Watashi wa e o kaku no ga suki desu.",
        indonesian: "Saya suka menggambar.",
      },
      {
        segments: [{ text: "田中", reading: "たなか", colorIdx: 0 }, { text: "さんは " }, { text: "歌", reading: "うた", colorIdx: 1 }, { text: "うのが " }, { text: "上手", reading: "じょうず", colorIdx: 2 }, { text: "です。" }],
        plainJp: "たなかさんは うたうのが じょうずです。",
        romaji: "Tanaka-san wa utau no ga jouzu desu.",
        indonesian: "Saudara Tanaka pandai bernyanyi.",
      },
    ],
    quizzes: [
      {
        id: "gq-34",
        prompt: "Lengkapi 'Saya suka membaca buku': 'わたしは 本を ____ すきです。'",
        beforeBlank: "わたしは 本を ",
        afterBlank: " すきです。",
        options: [
          { id: "a", label: "よむのが", isCorrect: true, explanation: "Benar! Bentuk kamus (よむ) + のが + すきです." },
          { id: "b", label: "よみますのが", isCorrect: false, explanation: "Sebelum のが harus memakai bentuk kamus (よむ), bukan ます." },
          { id: "c", label: "よむを", isCorrect: false, explanation: "Untuk membendakan kata kerja sebelum すき harus memakai のが." },
        ],
      },
      {
        id: "gq-34b",
        prompt: "Lengkapi 'Saya kurang pandai berbicara bahasa Inggris': 'えいごを ____ へたです。'",
        beforeBlank: "えいごを ",
        afterBlank: " へたです。",
        options: [
          { id: "a", label: "はなすのが", isCorrect: true, explanation: "Tepat! はなす (kamus) + のが + へたです." },
          { id: "b", label: "はなしてのが", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum のが." },
          { id: "c", label: "はなすは", isCorrect: false, explanation: "Subjek sifat へた memakai が setelah の." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saya suka mendengarkan musik':",
      indonesianHint: "Saya suka mendengarkan musik.",
      tokens: ["おんがくを", "きくのが", "すき", "です"],
      starIndex: 1,
      explanation: "おんがくを + きくのが + すき + です.",
    },
  },
  {
    id: "g-maeni",
    pattern: "〜まえに",
    titleId: "Sebelum Melakukan Sesuatu ('Sebelum ...')",
    summaryId:
      "Menyatakan suatu tindakan dilakukan sebelum tindakan atau peristiwa lain terjadi. Selalu memakai kata kerja bentuk kamus, bahkan untuk kejadian lampau!",
    formula: "[Kata Kerja Kamus / Kata Benda の] + まえに、[Aksi Utama]",
    contextHook: "Contoh sehari-hari: 'Sebelum tidur saya gosok gigi', 'Sebelum makan berkata itadakimasu'.",
    compareNote: {
      otherPattern: "〜てから (Setelah)",
      differenceId: "まえに pakai bentuk KAMUS (ねる まえに = sebelum tidur). てから pakai bentuk-て (ねてから = setelah tidur).",
    },
    examples: [
      {
        segments: [{ text: "寝", reading: "ね", colorIdx: 0 }, { text: "る まえに、" }, { text: "歯", reading: "は", colorIdx: 1 }, { text: "を みがきます。" }],
        plainJp: "ねる まえに、はを みがきます。",
        romaji: "Neru mae ni, ha o migakimasu.",
        indonesian: "Sebelum tidur, saya menggosok gigi.",
      },
      {
        segments: [{ text: "授業", reading: "じゅぎょう", colorIdx: 0 }, { text: "の まえに、予習します。" }],
        plainJp: "じゅぎょうの まえに、よしゅうします。",
        romaji: "Jugyou no mae ni, yoshuu shimasu.",
        indonesian: "Sebelum pelajaran dimulai, saya belajar persiapan.",
      },
    ],
    quizzes: [
      {
        id: "gq-35",
        prompt: "Lengkapi 'Sebelum makan, saya mencuci tangan': 'ごはんを ____、てを あらいます。'",
        beforeBlank: "ごはんを ",
        afterBlank: "、てを あらいます。",
        options: [
          { id: "a", label: "たべる まえに", isCorrect: true, explanation: "Tepat! Sebelum まえに wajib bentuk kamus (たべる)." },
          { id: "b", label: "たべた まえに", isCorrect: false, explanation: "Sebelum まえに tidak memakai bentuk lampau た." },
          { id: "c", label: "たべて まえに", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum まえに." },
        ],
      },
      {
        id: "gq-35b",
        prompt: "Sebelum rapat (kata benda かいぎ): '____、しりょうを コピーします。'",
        beforeBlank: "",
        afterBlank: "、しりょうを コピーします。",
        options: [
          { id: "a", label: "かいぎの まえに", isCorrect: true, explanation: "Benar! Setelah kata benda wajib menyisipkan の sebelum まえに." },
          { id: "b", label: "かいぎ まえに", isCorrect: false, explanation: "Harus ada の di antara kata benda dan まえに." },
          { id: "c", label: "かいぎを まえに", isCorrect: false, explanation: "Tidak memakai を sebelum まえに." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Sebelum pergi ke Jepang, saya belajar hiragana':",
      indonesianHint: "Sebelum pergi ke Jepang, belajar hiragana.",
      tokens: ["にほんへ", "いくまえに、", "ひらがなを", "べんきょうします"],
      starIndex: 1,
      explanation: "にほんへ + いくまえに + ひらがなを + べんきょうします.",
    },
  },
  {
    id: "g-ta-kotogaaru",
    pattern: "〜たことがあります",
    titleId: "Pengalaman Hidup ('Pernah ...')",
    summaryId:
      "Menyatakan pengalaman yang pernah atau belum pernah dialami sepanjang hidup menggunakan kata kerja bentuk-た (lampau kasual) + ことがあります.",
    formula: "[Kata Kerja Bentuk-た] + ことがあります / ありません",
    contextHook: "Dipakai saat mengobrol: 'Pernah naik Shinkansen?', 'Belum pernah lihat salju'.",
    compareNote: {
      otherPattern: "〜ました (Lampau Biasa)",
      differenceId: "きのう すしを 食べました = Kemarin saya makan sushi. すしを 食べたことがあります = Saya PERNAH makan sushi (pengalaman hidup).",
    },
    examples: [
      {
        segments: [{ text: "富士山", reading: "ふじさん", colorIdx: 0 }, { text: "に " }, { text: "登", reading: "のぼ", colorIdx: 1 }, { text: "ったことが あります。" }],
        plainJp: "ふじさんに のぼったことが あります。",
        romaji: "Fujisan ni nobotta koto ga arimasu.",
        indonesian: "Saya pernah mendaki Gunung Fuji.",
      },
      {
        segments: [{ text: "雪", reading: "ゆき", colorIdx: 0 }, { text: "を " }, { text: "見", reading: "み", colorIdx: 1 }, { text: "たことが ありません。" }],
        plainJp: "ゆきを みたことが ありません。",
        romaji: "Yuki o mita koto ga arimasen.",
        indonesian: "Saya belum pernah melihat salju.",
      },
    ],
    quizzes: [
      {
        id: "gq-36",
        prompt: "Lengkapi 'Saya pernah pergi ke Kyoto': 'わたしは きょうとへ ____ あります。'",
        beforeBlank: "わたしは きょうとへ ",
        afterBlank: " あります。",
        options: [
          { id: "a", label: "いったことが", isCorrect: true, explanation: "Benar! 行く → bentuk-た いった + ことが あります." },
          { id: "b", label: "いくことが", isCorrect: false, explanation: "いくことが あります berarti 'kadang-kadang pergi', bukan 'pernah pergi'." },
          { id: "c", label: "いってことが", isCorrect: false, explanation: "Harus memakai bentuk-た (いった), bukan bentuk-て." },
        ],
      },
      {
        id: "gq-36b",
        prompt: "Menjawab 'Belum pernah sekali pun' ('いいえ、いちども ____'):",
        beforeBlank: "いいえ、いちども ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ありません", isCorrect: true, explanation: "Tepat! Bentuk negatif pengalaman adalah 〜たことが ありません." },
          { id: "b", label: "いません", isCorrect: false, explanation: "Pengalaman memakai あります/ありません, bukan います." },
          { id: "c", label: "ないですした", isCorrect: false, explanation: "Bentuk salah." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Apakah kamu pernah makan natto?':",
      indonesianHint: "Apakah kamu pernah makan natto?",
      tokens: ["なっとうを", "たべた", "ことが", "ありますか"],
      starIndex: 1,
      explanation: "なっとうを + たべた + ことが + ありますか.",
    },
  },
  {
    id: "g-tari-tari",
    pattern: "〜たり 〜たりします",
    titleId: "Menyebutkan Contoh Aktivitas ('... dan ... dsb.')",
    summaryId:
      "Menyebutkan beberapa aktivitas contoh di antara banyak hal lainnya ('Di akhir pekan saya menonton film, belanja, dsb.'). Memakai bentuk-た + り.",
    formula: "[KK Bentuk-た] + り、[KK Bentuk-た] + り + します",
    contextHook: "Beda dengan bentuk-て! Bentuk-て urut waktunya (A lalu B); 〜たり hanya menyebut contoh aktivitas acak.",
    compareNote: {
      otherPattern: "〜て、〜 (Berurutan)",
      differenceId: "〜て、〜 = berurutan kronologis. 〜たり 〜たりします = menyebut beberapa contoh kegiatan tanpa harus berurutan.",
    },
    examples: [
      {
        segments: [{ text: "日曜日", reading: "にちようび", colorIdx: 0 }, { text: "は " }, { text: "本", reading: "ほん", colorIdx: 1 }, { text: "を " }, { text: "読", reading: "よ", colorIdx: 1 }, { text: "んだり、" }, { text: "音楽", reading: "おんがく", colorIdx: 2 }, { text: "を " }, { text: "聞", reading: "き", colorIdx: 2 }, { text: "いたりします。" }],
        plainJp: "にちようびは ほんを よんだり、おんがくを きいたりします。",
        romaji: "Nichiyoubi wa hon o yondari, ongaku o kiitari shimasu.",
        indonesian: "Pada hari Minggu saya antara lain membaca buku, mendengarkan musik, dan sebagainya.",
      },
    ],
    quizzes: [
      {
        id: "gq-37",
        prompt: "Lengkapi 'Kemarin saya membersihkan kamar, mencuci baju, dll.': 'きのうは そうじ ____、せんたくしたり しました。'",
        beforeBlank: "きのうは そうじ ",
        afterBlank: "、せんたくしたり しました。",
        options: [
          { id: "a", label: "したり", isCorrect: true, explanation: "Tepat! Bentuk-た (した) + り → そうじしたり." },
          { id: "b", label: "してり", isCorrect: false, explanation: "Bukan bentuk-て, melainkan bentuk-た (した) + り." },
          { id: "c", label: "するり", isCorrect: false, explanation: "Tidak memakai bentuk kamus." },
        ],
      },
      {
        id: "gq-37b",
        prompt: "Perhatikan akhiran kalimat 〜たり 〜たり ____ saat menceritakan kegiatan kemarin:",
        beforeBlank: "きのう ともだちと あそんだり、えいがを みたり ",
        afterBlank: "。",
        options: [
          { id: "a", label: "しました", isCorrect: true, explanation: "Benar! Penentu waktu lampau (きのう) ada di しました paling akhir." },
          { id: "b", label: "します", isCorrect: false, explanation: "Karena ada きのう (kemarin), akhirannya wajib lampau (しました)." },
          { id: "c", label: "です", isCorrect: false, explanation: "〜たり selalu ditutup kata kerja します/しました." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saat libur saya berbelanja, menonton TV, dsb.':",
      indonesianHint: "Saat libur berbelanja dan menonton TV dsb.",
      tokens: ["やすみのひは", "かいものしたり、", "テレビを", "みたりします"],
      starIndex: 1,
      explanation: "やすみのひは + かいものしたり + テレビを + みたりします.",
    },
  },
  {
    id: "g-kara-reason",
    pattern: "〜から (Alasan)",
    titleId: "Menyatakan Sebab & Alasan ('Karena ...')",
    summaryId:
      "Diletakkan di akhir klausa sebab untuk menjelaskan alasan ('Karena hujan, saya naik taksi'). Bisa dipakai dengan ます/です maupun bentuk biasa.",
    formula: "[Alasan] + から、[Akibat / Tindakan]",
    contextHook: "Dipakai saat memberi alasan terlambat, menolak ajakan dengan sopan, atau menjelaskan pilihan.",
    compareNote: {
      otherPattern: "〜から 〜まで",
      differenceId: "Jika menempel pada kata benda/jam (九時から), artinya 'dari'. Jika menempel pada predikat kalimat (あついから), artinya 'karena'.",
    },
    examples: [
      {
        segments: [{ text: "時間", reading: "じかん", colorIdx: 0 }, { text: "が ありませんから、" }, { text: "急", reading: "いそ", colorIdx: 1 }, { text: "ぎます。" }],
        plainJp: "じかんが ありませんから、いそぎます。",
        romaji: "Jikan ga arimasen kara, isogimasu.",
        indonesian: "Karena tidak ada waktu, saya buru-buru.",
      },
      {
        segments: [{ text: "今日", reading: "きょう", colorIdx: 0 }, { text: "は " }, { text: "寒", reading: "さむ", colorIdx: 1 }, { text: "いですから、コートを " }, { text: "着", reading: "き", colorIdx: 2 }, { text: "ます。" }],
        plainJp: "きょうは さむいですから、コートを きます。",
        romaji: "Kyou wa samui desu kara, kooto o kimasu.",
        indonesian: "Karena hari ini dingin, saya memakai mantel.",
      },
    ],
    quizzes: [
      {
        id: "gq-38",
        prompt: "Lengkapi 'Karena tidak punya uang, saya tidak beli': 'おかねが ありません ____、かいません。'",
        beforeBlank: "おかねが ありません ",
        afterBlank: "、かいません。",
        options: [
          { id: "a", label: "から", isCorrect: true, explanation: "Benar! から setelah predikat menyatakan alasan ('karena')." },
          { id: "b", label: "まで", isCorrect: false, explanation: "まで berarti 'sampai'." },
          { id: "c", label: "より", isCorrect: false, explanation: "より dipakai untuk perbandingan ('daripada')." },
        ],
      },
      {
        id: "gq-38b",
        prompt: "Urutan kalimat Jepang untuk 'Saya pulang cepat karena sakit':",
        beforeBlank: "びょうきですから、",
        afterBlank: "。",
        options: [
          { id: "a", label: "はやく かえります", isCorrect: true, explanation: "Tepat! Alasan ditaruh di depan dengan から, baru diikuti akibatnya." },
          { id: "b", label: "はやく かえりますから", isCorrect: false, explanation: "から sudah ada di klausa sebab (びょうきですから)." },
          { id: "c", label: "はやく かえりから", isCorrect: false, explanation: "Bentuk gramatikal salah." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Karena hari ini hujan, saya tinggal di rumah':",
      indonesianHint: "Karena hujan, saya ada di rumah.",
      tokens: ["あめですから、", "きょうは", "いえに", "います"],
      starIndex: 1,
      explanation: "あめですから (karena hujan) + きょうは + いえに + います.",
    },
  },
  {
    id: "g-comparison",
    pattern: "〜より / どちらが / 一番",
    titleId: "Perbandingan & Paling (Superlatif)",
    summaryId:
      "Membandingkan dua hal memakai 〜は 〜より (A lebih ... daripada B), bertanya di antara dua pilihan memakai どちらが, dan menyatakan paling memakai 一番 (いちばん).",
    formula: "A は B より [Sifat] / A と B と どちらが [Sifat] か / [Kategori] で 一番",
    contextHook: "Sering muncul di soal membandingkan harga tiket, waktu tempuh pesawat vs kereta, atau musim favorit.",
    compareNote: {
      otherPattern: "どちら vs どれ",
      differenceId: "どちら dipakai untuk memilih di antara 2 hal. どれ dipakai untuk memilih dari 3 hal atau lebih!",
    },
    examples: [
      {
        segments: [{ text: "電車", reading: "でんしゃ", colorIdx: 0 }, { text: "は バスより " }, { text: "速", reading: "はや", colorIdx: 1 }, { text: "いです。" }],
        plainJp: "でんしゃは バスより はやいです。",
        romaji: "Densha wa basu yori hayai desu.",
        indonesian: "Kereta lebih cepat daripada bus.",
      },
      {
        segments: [{ text: "果物", reading: "くだもの", colorIdx: 0 }, { text: "の 中で りんごが " }, { text: "一番", reading: "いちばん", colorIdx: 1 }, { text: " " }, { text: "好", reading: "す", colorIdx: 2 }, { text: "きです。" }],
        plainJp: "くだものの なかで りんごが いちばん すきです。",
        romaji: "Kudamono no naka de ringo ga ichiban suki desu.",
        indonesian: "Di antara buah-buahan, saya paling suka apel.",
      },
    ],
    quizzes: [
      {
        id: "gq-39",
        prompt: "Lengkapi 'Pesawat lebih cepat daripada kereta': 'ひこうきは でんしゃ ____ はやいです。'",
        beforeBlank: "ひこうきは でんしゃ ",
        afterBlank: " はやいです。",
        options: [
          { id: "a", label: "より", isCorrect: true, explanation: "Benar! より berarti 'daripada'." },
          { id: "b", label: "から", isCorrect: false, explanation: "から berarti 'dari' atau 'karena'." },
          { id: "c", label: "ほど", isCorrect: false, explanation: "ほど dipakai di perbandingan negatif di N4 (tidak se-...)." },
        ],
      },
      {
        id: "gq-39b",
        prompt: "Memilih antara kopi dan teh ('コーヒーと おちゃと ____ すきですか'):",
        beforeBlank: "コーヒーと おちゃと ",
        afterBlank: " すきですか。",
        options: [
          { id: "a", label: "どちらが", isCorrect: true, explanation: "Tepat! Memilih antara 2 pilihan memakai どちらが." },
          { id: "b", label: "どれが", isCorrect: false, explanation: "どれ dipakai untuk 3 pilihan atau lebih." },
          { id: "c", label: "だれが", isCorrect: false, explanation: "だれ menanyakan orang, bukan minuman." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Dalam setahun, musim gugur paling sejuk':",
      indonesianHint: "Dalam 1 tahun, musim gugur paling sejuk.",
      tokens: ["いちねんで", "あきが", "いちばん", "すずしいです"],
      starIndex: 2,
      explanation: "いちねんで + あきが + いちばん + すずしいです.",
    },
  },
  {
    id: "g-ni-iku",
    pattern: "[Akar ます / Benda] + に 行きます",
    titleId: "Pergi / Datang Untuk Tujuan Tertentu",
    summaryId:
      "Menyatakan tujuan dari pergerakan ('pergi untuk makan', 'datang untuk belajar') dengan menempelkan に ke akar kata kerja bentuk-ます atau kata benda aksi.",
    formula: "[Akar KK ます / Kata Benda Aksi] + に + 行きます / 来ます / 帰ります",
    contextHook: "Dipakai saat bilang 'Saya pergi ke Jepang untuk belajar' atau 'Pergi ke restoran untuk makan siang'.",
    compareNote: {
      otherPattern: "〜へ 行きます",
      differenceId: "Tempat tujuan memakai へ/に (えきへ), sedangkan AKTIVITAS tujuan juga memakai に (たべに いきます = pergi untuk makan).",
    },
    examples: [
      {
        segments: [{ text: "デパートへ " }, { text: "靴", reading: "くつ", colorIdx: 0 }, { text: "を " }, { text: "買", reading: "か", colorIdx: 1 }, { text: "いに " }, { text: "行", reading: "い", colorIdx: 2 }, { text: "きます。" }],
        plainJp: "デパートへ くつを かいに いきます。",
        romaji: "Depaato e kutsu o kai ni ikimasu.",
        indonesian: "Saya pergi ke department store untuk membeli sepatu.",
      },
      {
        segments: [{ text: "友達", reading: "ともだち", colorIdx: 0 }, { text: "に " }, { text: "会", reading: "あ", colorIdx: 1 }, { text: "いに " }, { text: "来", reading: "き", colorIdx: 2 }, { text: "ました。" }],
        plainJp: "ともだちに あいに きました。",
        romaji: "Tomodachi ni ai ni kimashita.",
        indonesian: "Saya datang untuk menemui teman.",
      },
    ],
    quizzes: [
      {
        id: "gq-40",
        prompt: "Lengkapi 'Pergi ke perpustakaan untuk meminjam buku': 'としょかんへ 本を ____ 行きます。'",
        beforeBlank: "としょかんへ 本を ",
        afterBlank: " 行きます。",
        options: [
          { id: "a", label: "かりに", isCorrect: true, explanation: "Tepat! かります → buang ます jadi かり + に (untuk meminjam)." },
          { id: "b", label: "かりるに", isCorrect: false, explanation: "Bentuk kamus tidak langsung ditempel に." },
          { id: "c", label: "かりてに", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum に tujuan." },
        ],
      },
      {
        id: "gq-40b",
        prompt: "Memakai kata benda kegiatan ('Pergi berbelanja ke mal'): 'モールへ ____ に 行きます。'",
        beforeBlank: "モールへ ",
        afterBlank: " に 行きます。",
        options: [
          { id: "a", label: "かいもの", isCorrect: true, explanation: "Benar! Kata benda aksi (かいもの / さんぽ / べんきょう) langsung diikuti に + 行きます." },
          { id: "b", label: "かいものです", isCorrect: false, explanation: "Tidak memakai です di tengah kalimat." },
          { id: "c", label: "かいものを", isCorrect: false, explanation: "Untuk tujuan aksi memakai に, bukan をに." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saya pergi ke restoran untuk makan ramen':",
      indonesianHint: "Pergi ke toko untuk makan ramen.",
      tokens: ["みせへ", "ラーメンを", "たべに", "いきます"],
      starIndex: 2,
      explanation: "みせへ + ラーメンを + たべに (untuk makan) + いきます.",
    },
  },
];
