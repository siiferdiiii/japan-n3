import { GrammarN5Lesson } from "@/types/learning";

export const GRAMMAR_N4_PART_2: GrammarN5Lesson[] = [
  {
    id: "n4-ukemi",
    pattern: "受身形 (Bentuk Pasif: 〜られる)",
    titleId: "Kalimat Pasif ('Di-...')",
    summaryId:
      "Mengubah kata kerja menjadi bentuk pasif untuk menyatakan subjek dikenai tindakan (atau merasa terganggu oleh suatu kejadian, e.g. kehujanan 雨に降られた).",
    formula: "Gol.1: -u → -areru (叱る→叱られる) | Gol.2: -る → -られる | する→される | 来る→こられる",
    contextHook: "Dipakai saat dimarahi atasan (上司に怒られた), terinjak kakinya di kereta, atau kehujanan di jalan.",
    compareNote: {
      otherPattern: "Partikel Pelaku di Pasif",
      differenceId: "Pelaku tindakan ditandai oleh partikel に (kadang から / によって untuk benda/pencipta). Korban/penerima aksi menjadi subjek は/が.",
    },
    examples: [
      {
        segments: [
          { text: "先生", reading: "せんせい" },
          { text: "に " },
          { text: "褒", reading: "ほ" },
          { text: "められました。" },
        ],
        plainJp: "せんせいに ほめられました。",
        romaji: "Sensei ni homeraremashita.",
        indonesian: "Saya dipuji oleh guru.",
      },
      {
        segments: [
          { text: "昨日", reading: "きのう" },
          { text: " " },
          { text: "雨", reading: "あめ" },
          { text: "に " },
          { text: "降", reading: "ふ" },
          { text: "られました。" },
        ],
        plainJp: "きのう あめに ふられました。",
        romaji: "Kinou ame ni furaremashita.",
        indonesian: "Kemarin saya kehujanan (dan merasa terganggu).",
      },
    ],
    quizzes: [
      {
        id: "n4q-ukemi",
        prompt: "Lengkapi 'Kaki saya terinjak oleh orang di kereta': 'でんしゃで ひとに あしを ____。'",
        beforeBlank: "でんしゃで ひとに あしを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ふまれました", isCorrect: true, explanation: "Benar! ふむ (menginjak, Gol. 1) → ふまれる → ふまれました (diinjak)." },
          { id: "b", label: "ふめました", isCorrect: false, explanation: "ふめます adalah bentuk potensial ('bisa menginjak'), bukan pasif." },
          { id: "c", label: "ふませました", isCorrect: false, explanation: "ふませます adalah bentuk kausatif ('menyuruh menginjak')." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat pasif 'Saya dimarahi ibu karena lupa PR':",
      indonesianHint: "Saya dimarahi oleh ibu.",
      tokens: ["しゅくだいを", "わすれて", "ははに", "しかられました"],
      starIndex: 2,
      explanation: "Pelaku pasif ditandai partikel に (ははに) + しかられました.",
    },
  },
  {
    id: "n4-shieki",
    pattern: "使役形 (Bentuk Kausatif: 〜させる)",
    titleId: "Menyuruh / Mengizinkan ('Membuat / Membiarkan ...')",
    summaryId:
      "Menyatakan atasan/orang tua menyuruh atau mengizinkan bawahan/anak melakukan sesuatu. Jika diakhiri 〜させてください berarti 'Izinkan saya...'.",
    formula: "Gol.1: -u → -aseru (行く→行かせる) | Gol.2: -る → -させる | する→させる | 来る→こさせる",
    contextHook: "Dipakai saat mengizinkan anak bermain, menyuruh murid berlatih, atau meminta izin sopan 'ちょっと休ませてください'.",
    compareNote: {
      otherPattern: "Partikel に vs を pada Kausatif",
      differenceId: "Jika kata kerja punya objek langsung を (本を読む), pelakunya pakai に (子供に本を読ませる). Jika intransitif (走る/行く), pakai を atau に.",
    },
    examples: [
      {
        segments: [
          { text: "部長", reading: "ぶちょう" },
          { text: "は 山田さんを " },
          { text: "大阪", reading: "おおさか" },
          { text: "へ " },
          { text: "行", reading: "い" },
          { text: "かせました。" },
        ],
        plainJp: "ぶちょうは やまださんを おおさかへ いかせました。",
        romaji: "Buchou wa Yamada-san o Oosaka e ikasemashita.",
        indonesian: "Kepala Bagian menyuruh/mengutus Yamada pergi ke Osaka.",
      },
      {
        segments: [
          { text: "すみません、少し " },
          { text: "休", reading: "やす" },
          { text: "ませてください。" },
        ],
        plainJp: "すみません、すこし やすませてください。",
        romaji: "Sumimasen, sukoshi yasumasete kudasai.",
        indonesian: "Permisi, izinkan saya beristirahat sebentar.",
      },
    ],
    quizzes: [
      {
        id: "n4q-shieki",
        prompt: "Ubah '食べる (たべる)' ke kausatif sopan ('Membiarkan/menyuruh anak makan'):",
        beforeBlank: "こどもに やさいを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "たべさせます", isCorrect: true, explanation: "Tepat! Golongan 2: たべる → たべさせる → たべさせます." },
          { id: "b", label: "たべられます", isCorrect: false, explanation: "たべられます adalah bentuk potensial/pasif, bukan kausatif." },
          { id: "c", label: "たばせます", isCorrect: false, explanation: "Akhiran -aseru hanya untuk Golongan 1." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat meminta izin istirahat berikut:",
      indonesianHint: "Tolong izinkan saya pulang lebih cepat hari ini.",
      tokens: ["きょうは", "はやく", "かえらせて", "いただけませんか"],
      starIndex: 2,
      explanation: "かえる → かえらせて + いただけませんか = bisakah izinkan saya pulang.",
    },
  },
  {
    id: "n4-shieki-ukemi",
    pattern: "使役受身形 (Kausatif-Pasif: 〜させられる)",
    titleId: "Terpaksa / Disuruh Melakukan Sesuatu",
    summaryId:
      "Gabungan kausatif + pasif untuk mengekspresikan perasaan terpaksa melakukan sesuatu atas perintah atau tekanan pihak lain.",
    formula: "Gol.1: -u → -asareru (kecuali -su → -saserareru) | Gol.2: -る → -させられる | する→させられる",
    contextHook: "Dipakai saat mengeluh disuruh lembur oleh atasan, disuruh menghafal 100 kata oleh guru, atau dipaksa minum.",
    compareNote: {
      otherPattern: "Singkatan Golongan 1 (-あされる)",
      differenceId: "Dalam percakapan N4, Golongan 1 sering disingkat: 書かせられる → 書かされる; 待たせられる → 待たされる.",
    },
    examples: [
      {
        segments: [
          { text: "子どもの 時、毎日 ピアノを " },
          { text: "練習", reading: "れんしゅう" },
          { text: "させられました。" },
        ],
        plainJp: "こどもの とき、まいにち ピアノを れんしゅうさせられました。",
        romaji: "Kodomo no toki, mainichi piano o renshuu saseraremashita.",
        indonesian: "Saat kecil saya disuruh/dipaksa berlatih piano setiap hari.",
      },
      {
        segments: [
          { text: "病院", reading: "びょういん" },
          { text: "で 2時間も " },
          { text: "待", reading: "ま" },
          { text: "たされました。" },
        ],
        plainJp: "びょういんで にじかんも またされました。",
        romaji: "Byouin de nijikan mo matasaremashita.",
        indonesian: "Saya dibuat menunggu sampai 2 jam lamanya di rumah sakit.",
      },
    ],
    quizzes: [
      {
        id: "n4q-shiekiukemi",
        prompt: "Lengkapi 'Saya dipaksa membersihkan ruangan oleh kakak': 'あねに へやを そうじ ____。'",
        beforeBlank: "あねに へやを そうじ ",
        afterBlank: "。",
        options: [
          { id: "a", label: "させられました", isCorrect: true, explanation: "Benar! そうじする → させられる = disuruh/dipaksa membersihkan." },
          { id: "b", label: "させました", isCorrect: false, explanation: "させました berarti akulah yang menyuruh adik/orang lain." },
          { id: "c", label: "されました", isCorrect: false, explanation: "されました adalah pasif biasa." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat disuruh menulis esai berikut:",
      indonesianHint: "Saya disuruh menulis karangan oleh guru.",
      tokens: ["せんせいに", "さくぶんを", "たくさん", "かかされました"],
      starIndex: 3,
      explanation: "かく → かかされました (disuruh menulis).",
    },
  },
  {
    id: "n4-souda-hearsay",
    pattern: "〜そうだ (Kabar / Katanya)",
    titleId: "Kabar Berita ('Katanya ...')",
    summaryId:
      "Menyampaikan informasi atau kabar yang didengar dari berita, teman, atau sumber lain.",
    formula: "[Kalimat Bentuk Biasa (Kata Kerja / い / な+だ / KB+だ)] + そうです",
    contextHook: "Dipakai saat mengutip ramalan cuaca ('Katanya besok akan turun hujan') atau kabar toko baru.",
    compareNote: {
      otherPattern: "〜そうだ (Kabar) vs 〜そうだ (Kelihatannya)",
      differenceId: "Untuk 'Katanya', pakai BENTUK BIASA penuh (降るそうです / 美味しいそうです / 静かだそうです). Untuk 'Kelihatannya', akarnya dipotong (降りそうです / 美味しそうです).",
    },
    examples: [
      {
        segments: [
          { text: "天気予報", reading: "てんきよほう" },
          { text: "によると、" },
          { text: "明日", reading: "あした" },
          { text: "は 雨が " },
          { text: "降", reading: "ふ" },
          { text: "るそうです。" },
        ],
        plainJp: "てんきよほうによると、あしたは あめが ふるそうです。",
        romaji: "Tenki yohou ni yoru to, ashita wa ame ga furu sou desu.",
        indonesian: "Menurut prakiraan cuaca, katanya besok akan turun hujan.",
      },
      {
        segments: [
          { text: "あの 店は とても " },
          { text: "有名", reading: "ゆうめい" },
          { text: "だそうです。" },
        ],
        plainJp: "あの みせは とても ゆうめいだそうです。",
        romaji: "Ano mise wa totemo yuumei da sou desu.",
        indonesian: "Katanya toko itu sangat terkenal.",
      },
    ],
    quizzes: [
      {
        id: "n4q-souhearsay",
        prompt: "Lengkapi kabar 'Katanya restoran ini mahal': 'この レストランは ____。'",
        beforeBlank: "この レストランは ",
        afterBlank: "。",
        options: [
          { id: "a", label: "たかいそうです", isCorrect: true, explanation: "Tepat! Bentuk biasa たかい + そうです = katanya mahal." },
          { id: "b", label: "たかそうです", isCorrect: false, explanation: "たかそうです berarti 'tampaknya mahal' (berdasarkan penglihatan langsung), bukan kabar dari orang lain." },
          { id: "c", label: "たかいだそうです", isCorrect: false, explanation: "Kata sifat-i tidak memakai だ sebelum そうです." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat kabar cuaca berikut:",
      indonesianHint: "Katanya minggu depan mulai menjadi hangat.",
      tokens: ["らいしゅうから", "だんだん", "あたたかく", "なるそうです"],
      starIndex: 3,
      explanation: "なる (bentuk kamus/biasa) + そうです.",
    },
  },
  {
    id: "n4-souda-look",
    pattern: "〜そうだ (Kelihatannya / Tampaknya)",
    titleId: "Kesan Visual Langsung ('Kelihatannya ...')",
    summaryId:
      "Menyatakan tebakan berdasarkan apa yang langsung terlihat saat ini (makanan terlihat enak, awan mendung mau hujan, kancing hampir lepas).",
    formula: "[Akar Kata Kerja ます / Kata Sifat い(tanpa い) / な] + そうです",
    contextHook: "Dipakai saat melihat kue di etalase ('わあ、おいしそう!') atau langit mendung gelap ('雨が降りそうだ').",
    compareNote: {
      otherPattern: "Pengecualian いい & ない",
      differenceId: "いい → よさそうです (terlihat bagus); ない → なさそうです (tampaknya tidak ada).",
    },
    examples: [
      {
        segments: [
          { text: "この ケーキは とても おいしそうです。" },
        ],
        plainJp: "この ケーキは とても おいしそうです。",
        romaji: "Kono keeki wa totemo oishisou desu.",
        indonesian: "Kue ini kelihatannya sangat lezat.",
      },
      {
        segments: [
          { text: "今", reading: "いま" },
          { text: "にも " },
          { text: "雨", reading: "あめ" },
          { text: "が " },
          { text: "降", reading: "ふ" },
          { text: "りそうです。" },
        ],
        plainJp: "いまにも あめが ふりそうです。",
        romaji: "Ima ni mo ame ga furisou desu.",
        indonesian: "Kelihatannya sebentar lagi akan turun hujan.",
      },
    ],
    quizzes: [
      {
        id: "n4q-soulook",
        prompt: "Ubah '楽しい' menjadi 'Tampaknya seru/menyenangkan': 'とても ____。'",
        beforeBlank: "とても ",
        afterBlank: "。",
        options: [
          { id: "a", label: "たのしそうです", isCorrect: true, explanation: "Benar! たのしい buang い → たのし + そうです." },
          { id: "b", label: "たのしいそうです", isCorrect: false, explanation: "たのしいそうです berarti 'Katanya seru' (kabar), bukan impresi penglihatan." },
          { id: "c", label: "たのしさそうです", isCorrect: false, explanation: "さ hanya ditambahkan pada いい (よさそう) dan ない (なさそう)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kesan visual koper berat berikut:",
      indonesianHint: "Tas itu kelihatannya berat sekali.",
      tokens: ["その", "かばんは", "とても", "おもそうです"],
      starIndex: 3,
      explanation: "おもい (hilang い) + そうです.",
    },
  },
  {
    id: "n4-youda-mitaida",
    pattern: "〜ようだ / 〜みたいだ",
    titleId: "Dugaan Berdasarkan Petunjuk ('Sepertinya ...')",
    summaryId:
      "Menyatakan dugaan pembicara setelah mengamati bukti atau situasi di sekitar. みたいだ lebih kasual daripada ようだ.",
    formula: "[Bentuk Biasa] + ようです (KB + のようです / みたいです | な + なようです)",
    contextHook: "Dipakai saat melihat lampu kantor mati dan menduga semua sudah pulang ('Sepertinya tidak ada orang di dalam').",
    compareNote: {
      otherPattern: "〜ようだ vs 〜みたいだ",
      differenceId: "Untuk Kata Benda & Kata Sifat-na: KB + の + ようだ, sedangkan みたい langsung menempel (学生のようだ / 学生みたいだ).",
    },
    examples: [
      {
        segments: [
          { text: "外", reading: "そと" },
          { text: "は " },
          { text: "寒", reading: "さむ" },
          { text: "いようです。" },
        ],
        plainJp: "そとは さむいようです。",
        romaji: "Soto wa samui you desu.",
        indonesian: "Di luar sepertinya dingin (melihat orang memakai mantel tebal).",
      },
      {
        segments: [
          { text: "風邪", reading: "かぜ" },
          { text: "を " },
          { text: "引", reading: "ひ" },
          { text: "いたみたいです。" },
        ],
        plainJp: "かぜを ひいたみたいです。",
        romaji: "Kaze o hiita mitai desu.",
        indonesian: "Sepertinya saya masuk angin.",
      },
    ],
    quizzes: [
      {
        id: "n4q-youda",
        prompt: "Lengkapi dugaan: 'Di luar basah, sepertinya tadi turun hujan.' → 'あめが ____。'",
        beforeBlank: "きのうの よる、あめが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ふったようです", isCorrect: true, explanation: "Tepat! Bentuk lampau biasa ふった + ようです berdasarkan bukti tanah basah." },
          { id: "b", label: "ふりようです", isCorrect: false, explanation: "Sebelum ようだ harus bentuk biasa lengkap (ふった / ふる), bukan akar ます." },
          { id: "c", label: "ふりますようです", isCorrect: false, explanation: "Tidak memakai bentuk ます sebelum ようです." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun dugaan tidak ada orang di kamar berikut:",
      indonesianHint: "Sepertinya tidak ada siapa-siapa di dalam kamar.",
      tokens: ["へやには", "だれも", "いない", "みたいです"],
      starIndex: 2,
      explanation: "いない + みたいです (sepertinya tidak ada).",
    },
  },
  {
    id: "n4-rashii",
    pattern: "〜らしい",
    titleId: "Kabar Terdengar / Dugaan Ciri Khas",
    summaryId:
      "Menyatakan informasi yang didengar dari rumor/sumber tak langsung ('Kabarnya...') atau sifat khas seseorang ('Khas anak-anak').",
    formula: "[Kata Kerja/Sifat-i Biasa / KB / Sifat-na] + らしいです",
    contextHook: "Dipakai saat berbagi kabar rumor ('Katanya toko baru itu enak lho') atau memuji musim gugur yang sangat terasa.",
    compareNote: {
      otherPattern: "〜らしい vs 〜そうだ (kabar)",
      differenceId: "〜そうだ menyampaikan kabar berita yang lebih langsung/pasti dari sumber jelas; 〜らしい mengandung nuansa dugaan dari gosip atau tanda-tanda.",
    },
    examples: [
      {
        segments: [
          { text: "田中さんは 来月 " },
          { text: "結婚", reading: "けっこん" },
          { text: "するらしいですよ。" },
        ],
        plainJp: "たなかさんは らいげつ けっこんするらしいですよ。",
        romaji: "Tanaka-san wa raigetsu kekkon suru rashii desu yo.",
        indonesian: "Kabarnya Tanaka akan menikah bulan depan lho.",
      },
      {
        segments: [
          { text: "今日は " },
          { text: "春", reading: "はる" },
          { text: "らしい 天気ですね。" },
        ],
        plainJp: "きょうは はるらしい てんきですね。",
        romaji: "Kyou wa haru rashii tenki desu ne.",
        indonesian: "Hari ini cuacanya benar-benar khas musim semi ya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-rashii",
        prompt: "Lengkapi 'Kabarnya kereta mengalami keterlambatan': 'でんしゃが ____。'",
        beforeBlank: "でんしゃが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "おくれているらしいです", isCorrect: true, explanation: "Benar! Bentuk biasa おくれている + らしいです." },
          { id: "b", label: "おくれてらしいです", isCorrect: false, explanation: "Tidak memakai bentuk-て langsung sebelum らしい." },
          { id: "c", label: "おくれだらしいです", isCorrect: false, explanation: "Kata kerja tidak memakai だ." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat rumor toko tutup berikut:",
      indonesianHint: "Kabarnya besok toko itu tutup.",
      tokens: ["あした", "あのみせは", "やすみ", "らしいですよ"],
      starIndex: 3,
      explanation: "Kata benda やすみ langsung diikuti らしい (tanpa だ).",
    },
  },
  {
    id: "n4-kamoshirenai",
    pattern: "〜かもしれない",
    titleId: "Kemungkinan Kecil ('Mungkin / Bisa Jadi ...')",
    summaryId:
      "Menyatakan kemungkinan sekitar 50% bahwa sesuatu akan atau sedang terjadi ('mungkin saja...').",
    formula: "[Kata Kerja / Sifat-i Biasa / KB / Sifat-na (tanpa だ)] + かもしれません",
    contextHook: "Dipakai saat memperkirakan keterlambatan karena macet atau memprediksi hujan sore nanti.",
    compareNote: {
      otherPattern: "〜かもしれない vs 〜でしょう",
      differenceId: "〜かもしれない = kemungkinan ragu-ragu (~40-50%); 〜でしょう = probabilitas tinggi (~70-80%).",
    },
    examples: [
      {
        segments: [
          { text: "午後", reading: "ごご" },
          { text: "から 雪が " },
          { text: "降", reading: "ふ" },
          { text: "るかもしれません。" },
        ],
        plainJp: "ごごから ゆきが ふるかもしれません。",
        romaji: "Gogo kara yuki ga furu kamo shiremasen.",
        indonesian: "Mulai siang nanti mungkin saja turun salju.",
      },
      {
        segments: [
          { text: "約束", reading: "やくそく" },
          { text: "の 時間に " },
          { text: "間", reading: "ま" },
          { text: "に " },
          { text: "合", reading: "あ" },
          { text: "わないかもしれません。" },
        ],
        plainJp: "やくそくの じかんに まにあわないかもしれません。",
        romaji: "Yakusoku no jikan ni maniawanai kamo shiremasen.",
        indonesian: "Saya mungkin tidak sempat tepat waktu sesuai janji.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kamo",
        prompt: "Pilih ungkapan 'Mungkin besok saya libur': 'あしたは ____。'",
        beforeBlank: "あしたは ",
        afterBlank: "。",
        options: [
          { id: "a", label: "やすみかもしれません", isCorrect: true, explanation: "Benar! Kata benda langsung + かもしれません (tanpa だ)." },
          { id: "b", label: "やすみだかもしれません", isCorrect: false, explanation: "だ dihilangkan sebelum かもしれません." },
          { id: "c", label: "やすみのかもしれません", isCorrect: false, explanation: "Tidak memakai の sebelum かもしれません." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kemungkinan salah jalan berikut:",
      indonesianHint: "Mungkin kita salah jalan.",
      tokens: ["みちを", "まちがえた", "かも", "しれません"],
      starIndex: 1,
      explanation: "まちがえた (bentuk lampau biasa) + かもしれません.",
    },
  },
  {
    id: "n4-hazu",
    pattern: "〜はずだ",
    titleId: "Keyakinan Logis / Seharusnya ('Pasti / Seharusnya ...')",
    summaryId:
      "Menyatakan dugaan kuat atau ekspektasi logis berdasarkan alasan/fakta yang diketahui pembicara ('seharusnya sudah sampai karena naik shinkansen').",
    formula: "[Kata Kerja Biasa / い / な+な / KB+の] + はずです",
    contextHook: "Dipakai saat yakin seseorang pasti tahu/bisa, atau heran sesuatu tidak sesuai harapan (はずがない).",
    compareNote: {
      otherPattern: "KB + の + はず vs KB + にちがいない",
      differenceId: "〜はず butuh bukti/dasar perhitungan jelas sehingga menyimpulkan 'seharusnya'; 〜にちがいない lebih ke firasat yakin 100%.",
    },
    examples: [
      {
        segments: [
          { text: "荷物", reading: "にもつ" },
          { text: "は 明日 " },
          { text: "届", reading: "とど" },
          { text: "くはずです。" },
        ],
        plainJp: "にもつは あした とどくはずです。",
        romaji: "Nimotsu wa ashita todoku hazu desu.",
        indonesian: "Paketnya seharusnya tiba besok (karena sudah dikirim kemarin).",
      },
      {
        segments: [
          { text: "彼は 日本に 5年 住んでいるから、日本語が " },
          { text: "上手", reading: "じょうず" },
          { text: "なはずです。" },
        ],
        plainJp: "かれは にほんに ごねん すんでいるから、にほんごが じょうずなはずです。",
        romaji: "Kare wa Nihon ni gonen sunde iru kara, nihongo ga jouzu na hazu desu.",
        indonesian: "Karena dia tinggal 5 tahun di Jepang, bahasa Jepangnya pasti mahir.",
      },
    ],
    quizzes: [
      {
        id: "n4q-hazu",
        prompt: "Lengkapi 'Dia sudah belajar keras, jadi pasti lulus': 'ごうかく ____。'",
        beforeBlank: "いっしょうけんめい べんきょうしたから、ごうかく ",
        afterBlank: "。",
        options: [
          { id: "a", label: "するはずです", isCorrect: true, explanation: "Benar! Bentuk kamus する + はずです (keyakinan logis)." },
          { id: "b", label: "しはずです", isCorrect: false, explanation: "Harus memakai bentuk biasa lengkap, bukan akar ます." },
          { id: "c", label: "してはずです", isCorrect: false, explanation: "Bentuk-て tidak langsung diikuti はずです." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun keyakinan logis kehadiran guru:",
      indonesianHint: "Guru seharusnya sudah berada di ruang kelas.",
      tokens: ["せんせいは", "もう", "きょうしつに", "いるはずです"],
      starIndex: 3,
      explanation: "いる (bentuk biasa) + はずです.",
    },
  },
  {
    id: "n4-nichigainai",
    pattern: "〜にちがいない",
    titleId: "Kepastian Tinggi ('Pasti Tidak Salah Lagi')",
    summaryId:
      "Menyatakan keyakinan pribadi yang hampir 100% tanpa ragu bahwa sesuatu itu benar.",
    formula: "[Bentuk Biasa (tanpa だ untuk KB/な)] + にちがいありません",
    contextHook: "Dipakai saat yakin pelakunya adalah dia, atau yakin makanan di toko yang antreannya panjang pasti enak.",
    compareNote: {
      otherPattern: "〜にちがいない vs 〜はずだ",
      differenceId: "〜にちがいない bernada intuisi yakin ('pasti banget!'); 〜はずだ bernada perhitungan objektif ('menurut jadwal seharusnya').",
    },
    examples: [
      {
        segments: [
          { text: "あの 店は いつも 人で いっぱいだから、" },
          { text: "美味", reading: "おい" },
          { text: "しいにちがいありません。" },
        ],
        plainJp: "あの みせは いつも ひとで いっぱいだから、おいしいにちがいありません。",
        romaji: "Ano mise wa itsumo hito de ippai dakara, oishii ni chigai arimasen.",
        indonesian: "Karena toko itu selalu penuh pengunjung, rasanya pasti enak.",
      },
      {
        segments: [
          { text: "鍵", reading: "かぎ" },
          { text: "を 忘れたのは " },
          { text: "私", reading: "わたし" },
          { text: "の ミスにちがいない。" },
        ],
        plainJp: "かぎを わすれたのは わたしの ミスにちがいない。",
        romaji: "Kagi o wasureta no wa watashi no misu ni chigai nai.",
        indonesian: "Lupa kunci itu pasti kesalahan saya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-chigainai",
        prompt: "Lengkapi 'Dompet itu pasti tertinggal di kafe': 'カフェに わすれた ____。'",
        beforeBlank: "カフェに わすれた ",
        afterBlank: "。",
        options: [
          { id: "a", label: "にちがいありません", isCorrect: true, explanation: "Benar! Bentuk lampau biasa わすれた + にちがいありません." },
          { id: "b", label: "かもしれません", isCorrect: false, explanation: "かもしれません berarti ragu 50%, sedangkan soal menanyakan kepastian tinggi." },
          { id: "c", label: "ようにちがいない", isCorrect: false, explanation: "Tidak disisipi よう." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun keyakinan 100% berikut:",
      indonesianHint: "Dialah pelakunya / Dialah yang menulis surat ini.",
      tokens: ["このてがみを", "かいたのは", "かのじょに", "ちがいありません"],
      starIndex: 2,
      explanation: "かのじょ (tanpa だ) + に + ちがいありません.",
    },
  },
  {
    id: "n4-toomou",
    pattern: "〜と思う (とおもう)",
    titleId: "Pendapat Pribadi ('Menurut Saya / Saya Rasa ...')",
    summaryId:
      "Menyatakan opini atau perkiraan pembicara. Untuk pendapat orang ketiga atau yang terus dipikirkan, gunakan と思っています.",
    formula: "[Kalimat Bentuk Biasa] + と思います",
    contextHook: "Dipakai di setiap diskusi ('Menurut saya harga ini agak mahal' / 'Menurutku dia orang baik').",
    compareNote: {
      otherPattern: "思う vs 思っている",
      differenceId: "Untuk orang lain ('Tanaka mengira...'), WAJIB memakai 思っています, bukan 思います.",
    },
    examples: [
      {
        segments: [
          { text: "日本語は " },
          { text: "面白", reading: "おもしろ" },
          { text: "いと 思います。" },
        ],
        plainJp: "にほんごは おもしろいと おもいます。",
        romaji: "Nihongo wa omoshiroi to omoimasu.",
        indonesian: "Menurut saya bahasa Jepang itu menarik.",
      },
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: "は 雨が 降らないと 思います。" },
        ],
        plainJp: "あしたは あめが ふらないと おもいます。",
        romaji: "Ashita wa ame ga furanai to omoimasu.",
        indonesian: "Saya rasa besok tidak akan turun hujan.",
      },
    ],
    quizzes: [
      {
        id: "n4q-omou",
        prompt: "Pilih kalimat opini 'Saya rasa ruangan ini tenang':",
        beforeBlank: "この へやは ",
        afterBlank: "。",
        options: [
          { id: "a", label: "しずかだと おもいます", isCorrect: true, explanation: "Benar! Kata sifat-na + だ + と おもいます." },
          { id: "b", label: "しずかなと おもいます", isCorrect: false, explanation: "Sebelum と おもいます memakai bentuk biasa だ, bukan な." },
          { id: "c", label: "しずかですと おもいます", isCorrect: false, explanation: "Memakai bentuk biasa (だ), bukan です." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat pendapat tentang kota Tokyo:",
      indonesianHint: "Menurut saya Tokyo adalah kota yang praktis.",
      tokens: ["とうきょうは", "べんりな", "まちだと", "おもいます"],
      starIndex: 2,
      explanation: "まち + だ + と + おもいます.",
    },
  },
  {
    id: "n4-toitteita",
    pattern: "〜と言っていた (Kutipan Tidak Langsung)",
    titleId: "Mengutip Ucapan Orang Lain ('Dia Bilang Bahwa...')",
    summaryId:
      "Menyampaikan ulang ucapan seseorang dalam bentuk tidak langsung memakai bentuk biasa + と言っていました.",
    formula: "[Orang] は + [Isi Ucapan Bentuk Biasa] + と 言っていました",
    contextHook: "Dipakai saat meneruskan pesan teman/atasan ('Tanaka bilang besok dia agak terlambat datang').",
    compareNote: {
      otherPattern: "Kutipan Langsung 「…」vs Tidak Langsung",
      differenceId: "Kutipan langsung dalam 「…」 tetap mempertahankan です/ます aslinya; kutipan tidak langsung WAJIB diubah ke bentuk biasa (です→だ).",
    },
    examples: [
      {
        segments: [
          { text: "佐藤さんは 明日 " },
          { text: "休", reading: "やす" },
          { text: "むと 言っていました。" },
        ],
        plainJp: "さとうさんは あした やすむと いっていました。",
        romaji: "Satou-san wa ashita yasumu to itte imashita.",
        indonesian: "Sato bilang bahwa besok ia libur.",
      },
      {
        segments: [
          { text: "母", reading: "はは" },
          { text: "は もう すぐ " },
          { text: "帰", reading: "かえ" },
          { text: "ると 言っていました。" },
        ],
        plainJp: "ははは もう すぐ かえると いっていました。",
        romaji: "Haha wa mou sugu kaeru to itte imashita.",
        indonesian: "Ibu bilang akan segera pulang.",
      },
    ],
    quizzes: [
      {
        id: "n4q-iu",
        prompt: "Ubah pesan 'Yamada: Saya sibuk hari ini' ke kutipan tidak langsung:",
        beforeBlank: "やまださんは きょう ",
        afterBlank: "。",
        options: [
          { id: "a", label: "いそがしいと いっていました", isCorrect: true, explanation: "Tepat! いそがしい (biasa) + と いっていました." },
          { id: "b", label: "いそがしいですと おもいました", isCorrect: false, explanation: "Bentuk です dihapus dalam kutipan tidak langsung dan kata kerjanya harus 言っていました." },
          { id: "c", label: "いそがしいだと いいました", isCorrect: false, explanation: "Kata sifat-i TIDAK memakai だ." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun laporan pesan teman berikut:",
      indonesianHint: "Teman bilang makanannya sangat enak.",
      tokens: ["ともだちは", "りょうりが", "とても おいしいと", "いっていました"],
      starIndex: 2,
      explanation: "おいしい + と + いっていました.",
    },
  },
  {
    id: "n4-toiu",
    pattern: "〜という [Kata Benda]",
    titleId: "Penyebutan Nama / Istilah ('Yang Bernama / Disebut ...')",
    summaryId:
      "Digunakan untuk memperkenalkan nama tempat, orang, judul film, atau menjelaskan arti suatu istilah kepada pendengar yang belum tahu.",
    formula: "[Nama / Istilah] + という + [Kata Benda] | 〜という 意味",
    contextHook: "Dipakai saat menjelaskan 'Saya berasal dari kota bernama Bandung' atau menanyakan 'Apa arti kata ini?'.",
    compareNote: {
      otherPattern: "〜という vs 〜の",
      differenceId: "〜という menjelaskan definisi/nama spesifik yang mungkin asing bagi pendengar ('sebuah kota yang disebut X').",
    },
    examples: [
      {
        segments: [
          { text: "「" },
          { text: "君", reading: "きみ" },
          { text: "の 名は。」という " },
          { text: "映画", reading: "えいが" },
          { text: "を 見ましたか。" },
        ],
        plainJp: "「きみの なは。」という えいがを みましたか。",
        romaji: "'Kimi no Na wa.' to iu eiga o mimashita ka.",
        indonesian: "Sudahkah kamu menonton film yang berjudul 'Your Name'?",
      },
      {
        segments: [
          { text: "これは 何という " },
          { text: "料理", reading: "りょうり" },
          { text: "ですか。" },
        ],
        plainJp: "これは なんと いう りょうりですか。",
        romaji: "Kore wa nan to iu ryouri desu ka.",
        indonesian: "Ini disebut masakan apa?",
      },
    ],
    quizzes: [
      {
        id: "n4q-toiu",
        prompt: "Lengkapi 'Dia bekerja di perusahaan bernama Sakura': 'さくら ____ かいしゃで はたらいています。'",
        beforeBlank: "さくら ",
        afterBlank: " かいしゃで はたらいています。",
        options: [
          { id: "a", label: "という", isCorrect: true, explanation: "Tepat! [Nama] + という + かいしゃ = perusahaan bernama Sakura." },
          { id: "b", label: "といる", isCorrect: false, explanation: "Kata kerja yang dipakai adalah いう (mengatakan/menyebut), bukan いる." },
          { id: "c", label: "との", isCorrect: false, explanation: "Bukan pola penyebutan nama." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun pertanyaan tentang arti kata berikut:",
      indonesianHint: "Kata ini artinya apa?",
      tokens: ["このことばは", "どういう", "いみ", "ですか"],
      starIndex: 1,
      explanation: "どう + いう + いみ = bermakna bagaimana / apa artinya.",
    },
  },
  {
    id: "n4-kadouka",
    pattern: "〜かどうか",
    titleId: "Pertanyaan Ya/Tidak Tertanam ('Apakah ... Atau Tidak')",
    summaryId:
      "Menyematkan pertanyaan ya/tidak ke dalam kalimat lebih besar (sebelum tahu/cek/lupa/tanya). Ingat: tidak memakai だ!",
    formula: "[Kalimat Bentuk Biasa (tanpa だ)] + かどうか + 分かる / 知る / 聞く",
    contextHook: "Dipakai saat mengecek 'Tolong cek apakah barangnya masih ada', atau menjawab 'Saya belum tahu apakah besok jadi pergi'.",
    compareNote: {
      otherPattern: "〜かどうか vs 〜[Kata Tanya]〜か",
      differenceId: "Jika tidak ada kata tanya (apa/siapa/kapan), pakai 〜かどうか ('apakah ya atau tidak'). Jika ADA kata tanya, JANGAN pakai どうか.",
    },
    examples: [
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: " 雨が 降るかどうか " },
          { text: "分", reading: "わ" },
          { text: "かりません。" },
        ],
        plainJp: "あした あめが ふるかどうか わかりません。",
        romaji: "Ashita ame ga furu ka dou ka wakarimasen.",
        indonesian: "Saya tidak tahu apakah besok akan turun hujan atau tidak.",
      },
      {
        segments: [
          { text: "時間が " },
          { text: "間", reading: "ま" },
          { text: "に合うかどうか、聞いてみてください。" },
        ],
        plainJp: "じかんに まにあうかどうか、きいてみてください。",
        romaji: "Jikan ni maniau ka dou ka, kiite mite kudasai.",
        indonesian: "Coba tanyakan apakah waktunya sempat atau tidak.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kadouka",
        prompt: "Lengkapi 'Saya tidak tahu apakah restoran itu enak': 'おいしい ____ しりません。'",
        beforeBlank: "おいしい ",
        afterBlank: " しりません。",
        options: [
          { id: "a", label: "かどうか", isCorrect: true, explanation: "Benar! Bentuk biasa おいしい + かどうか = apakah enak atau tidak." },
          { id: "b", label: "のかどうか", isCorrect: false, explanation: "Tidak disisipi の sebelum かどうか." },
          { id: "c", label: "かどうかは", isCorrect: false, explanation: "Umumnya langsung diikuti verba seperti 知りません atau 分かりません (atau を)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat ketidaktahuan akan kehadiran teman:",
      indonesianHint: "Saya tidak tahu apakah Yamada akan datang.",
      tokens: ["やまださんが", "くるか", "どうか", "わかりません"],
      starIndex: 1,
      explanation: "くる + か + どうか + わかりません.",
    },
  },
  {
    id: "n4-wh-ka",
    pattern: "〜[Kata Tanya]〜か",
    titleId: "Pertanyaan Terbuka Tertanam ('Kapan/Di mana/Apa...')",
    summaryId:
      "Menyisipkan pertanyaan terbuka (kapan, di mana, siapa, berapa) sebagai klausa objek di dalam kalimat.",
    formula: "[Kata Tanya ... Bentuk Biasa (tanpa だ)] + か + 知る / 分かる / 覚える",
    contextHook: "Dipakai saat bertanya/lupa detail: 'Saya lupa rapatnya mulai jam berapa' atau 'Tolong beritahu stasiunnya di mana'.",
    compareNote: {
      otherPattern: "Tanpa だ setelah Kata Benda/Na",
      differenceId: "Sama seperti 〜かどうか: 「どこだか」 salah, yang benar adalah 「どこ(な)のか」 atau langsung 「どこだか」 -> di N4 gunakan 「どこですか」 → 「どこか」(tanpa だ).",
    },
    examples: [
      {
        segments: [
          { text: "会議", reading: "かいぎ" },
          { text: "が " },
          { text: "何時", reading: "なんじ" },
          { text: "に 始まるか 教えてください。" },
        ],
        plainJp: "かいぎが なんじに はじまるか おしえてください。",
        romaji: "Kaigi ga nanji ni hajimaru ka oshiete kudasai.",
        indonesian: "Tolong beritahu jam berapa rapatnya dimulai.",
      },
      {
        segments: [
          { text: "どこで 買ったか " },
          { text: "忘", reading: "わす" },
          { text: "れてしまいました。" },
        ],
        plainJp: "どこで かったか わすれてしまいました。",
        romaji: "Dokode katta ka wasurete shimaimashita.",
        indonesian: "Saya lupa di mana saya membelinya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-whka",
        prompt: "Lengkapi 'Tolong beritahu bagaimana cara perginya': 'どうやって ____ おしえてください。'",
        beforeBlank: "どうやって ",
        afterBlank: " おしえてください。",
        options: [
          { id: "a", label: "いくか", isCorrect: true, explanation: "Benar! Kata tanya どうやって + bentuk biasa いく + か." },
          { id: "b", label: "いきますか", isCorrect: false, explanation: "Dalam klausa tertanam harus memakai bentuk biasa (いくか), bukan ますか." },
          { id: "c", label: "いくかどうか", isCorrect: false, explanation: "Sudah ada kata tanya どうやって, jadi jangan pakai どうか." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun pertanyaan tertanam tentang harga barang:",
      indonesianHint: "Tahukah kamu berapa harganya?",
      tokens: ["これが", "いくら", "するか", "しっていますか"],
      starIndex: 2,
      explanation: "いくら + する + か + しっていますか.",
    },
  },
  {
    id: "n4-node",
    pattern: "〜ので (Alasan Objektif / Sopan)",
    titleId: "Kata Sambung Alasan Sopan ('Karena ...')",
    summaryId:
      "Menyatakan sebab/alasan secara lebih objektif dan sopan dibandingkan 〜から. Sangat disukai dalam situasi formal, permohonan maaf, dan izin.",
    formula: "[Kata Kerja / Sifat-i Biasa] + ので | [Kata Benda / Sifat-na] + なので",
    contextHook: "Dipakai saat minta izin pulang cepat karena sakit, atau meminta maaf terlambat karena kereta telat.",
    compareNote: {
      otherPattern: "〜ので vs 〜から",
      differenceId: "〜から lebih subjektif/pribadi dan menempel dengan だ; 〜ので lebih halus/objektif dan memakai な sebelum ので untuk kata benda/sifat-na (雨なので).",
    },
    examples: [
      {
        segments: [
          { text: "頭", reading: "あたま" },
          { text: "が " },
          { text: "痛", reading: "いた" },
          { text: "いので、早く帰っても いいですか。" },
        ],
        plainJp: "あたまが いたいので、はやく かえっても いいですか。",
        romaji: "Atama ga itai node, hayaku kaettemo ii desu ka.",
        indonesian: "Karena kepala saya sakit, bolehkah saya pulang lebih awal?",
      },
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: "は " },
          { text: "試験", reading: "しけん" },
          { text: "なので、今夜は 勉強します。" },
        ],
        plainJp: "あしたは しけんなので、こんやは べんきょうします。",
        romaji: "Ashita wa shiken na node, konya wa benkyou shimasu.",
        indonesian: "Karena besok ada ujian, malam ini saya belajar.",
      },
    ],
    quizzes: [
      {
        id: "n4q-node",
        prompt: "Lengkapi alasan formal 'Karena waktu terbatas, mari kita mulai': 'じかんが ____、はじめましょう。'",
        beforeBlank: "じかんが ",
        afterBlank: "、はじめましょう。",
        options: [
          { id: "a", label: "ない ので", isCorrect: true, explanation: "Tepat! Bentuk biasa ない + ので." },
          { id: "b", label: "ない なので", isCorrect: false, explanation: "な hanya untuk kata benda dan kata sifat-na, bukan ない." },
          { id: "c", label: "なくて ので", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum ので." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun permohonan maaf keterlambatan berikut:",
      indonesianHint: "Karena jalanan macet, saya terlambat.",
      tokens: ["みちが", "こんで", "いたので、", "おくれました"],
      starIndex: 2,
      explanation: "こんでいた (bentuk biasa) + ので + akibatnya.",
    },
  },
  {
    id: "n4-noni-contr",
    pattern: "〜のに (Padahal / Meskipun)",
    titleId: "Pertentangan Bernada Kecewa ('Padahal ...')",
    summaryId:
      "Menyatakan hasil yang berlawanan dengan harapan, sering disertai rasa heran, kecewa, atau kesal ('Padahal sudah belajar, kok nilainya jelek').",
    formula: "[Kata Kerja / Sifat-i Biasa] + のに | [Kata Benda / Sifat-na] + なのに",
    contextHook: "Dipakai saat kecewa ('Padahal sudah janji, dia tidak datang' / 'Padahal mahal, cepat rusak').",
    compareNote: {
      otherPattern: "〜のに vs 〜ても / 〜が",
      differenceId: "〜が netral ('tetapi'); 〜のに memuat emosi kecewa/heran dan tidak boleh diikuti kalimat perintah atau ajakan di belakangnya.",
    },
    examples: [
      {
        segments: [
          { text: "薬", reading: "くすり" },
          { text: "を " },
          { text: "飲", reading: "の" },
          { text: "んだのに、まだ 熱が 下がりません。" },
        ],
        plainJp: "くすりを のんだのに、まだ ねつが さがりません。",
        romaji: "Kusuri o nonda noni, mada netsu ga sagarimasen.",
        indonesian: "Padahal sudah minum obat, demamnya masih belum turun.",
      },
      {
        segments: [
          { text: "日曜日", reading: "にちようび" },
          { text: "なのに、仕事に 行かなければなりません。" },
        ],
        plainJp: "にちようびなのに、しごとに いかなければなりません。",
        romaji: "Nichiyoubi na noni, shigoto ni ikanakereba narimasen.",
        indonesian: "Padahal hari Minggu, saya harus pergi bekerja.",
      },
    ],
    quizzes: [
      {
        id: "n4q-nonicontr",
        prompt: "Lengkapi kalimat kecewa 'Padahal sudah janji, dia tidak datang': 'やくそく ____、きませんでした。'",
        beforeBlank: "やくそく ",
        afterBlank: "、きませんでした。",
        options: [
          { id: "a", label: "したのに", isCorrect: true, explanation: "Benar! した (lampau biasa) + のに = padahal sudah (janji)." },
          { id: "b", label: "したので", isCorrect: false, explanation: "ので berarti 'karena', tidak cocok dengan konteks kecewa bertentangan." },
          { id: "c", label: "しなのに", isCorrect: false, explanation: "Kata kerja tidak memakai な sebelum のに." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat pertentangan berikut:",
      indonesianHint: "Padahal mahal, makanan ini tidak enak.",
      tokens: ["ねだんが", "たかい", "のに、", "あまり おいしくないです"],
      starIndex: 2,
      explanation: "たかい + のに mengungkapkan rasa kecewa.",
    },
  },
  {
    id: "n4-shi",
    pattern: "〜し、〜し",
    titleId: "Menyebutkan Banyak Alasan/Ciri ('Sudah..., lagi pula...')",
    summaryId:
      "Menyebutkan dua atau lebih alasan/kelebihan/kekurangan secara sejajar untuk mendukung kesimpulan.",
    formula: "[Kalimat Bentuk Biasa 1] + し、[Kalimat Bentuk Biasa 2] + し",
    contextHook: "Dipakai saat memuji restoran ('Rasanya enak, harganya murah, pegawainya ramah pula!') atau menjelaskan beberapa alasan.",
    compareNote: {
      otherPattern: "〜し vs 〜て",
      differenceId: "〜て hanya menyambung sifat/aksi biasa; 〜し menekankan akumulasi beberapa poin alasan sekaligus (bisa dipakai juga oleh bentuk lampau atau negatif).",
    },
    examples: [
      {
        segments: [
          { text: "この 店は " },
          { text: "安", reading: "やす" },
          { text: "いし、おいしいし、よく 来ます。" },
        ],
        plainJp: "この みせは やすいし、おいしいし、よく きます。",
        romaji: "Kono mise wa yasui shi, oishii shi, yoku kimasu.",
        indonesian: "Toko ini sudah murah, enak pula, jadi saya sering datang.",
      },
      {
        segments: [
          { text: "雨", reading: "あめ" },
          { text: "も 降っているし、寒いし、家に いましょう。" },
        ],
        plainJp: "あめも ふっているし、さむいし、いえに いましょう。",
        romaji: "Ame mo futte iru shi, samui shi, ie ni imashou.",
        indonesian: "Hujan turun, dingin juga, jadi ayo di rumah saja.",
      },
    ],
    quizzes: [
      {
        id: "n4q-shi",
        prompt: "Lengkapi 'Kamarnya luas, dekat stasiun juga': 'へやも ひろいし、えきから ____、べんりです。'",
        beforeBlank: "へやも ひろいし、えきから ",
        afterBlank: "、べんりです。",
        options: [
          { id: "a", label: "ちかいし", isCorrect: true, explanation: "Tepat! Mengulang pola 〜し untuk alasan kedua." },
          { id: "b", label: "ちかくてし", isCorrect: false, explanation: "Tidak menggabungkan bentuk-て dengan し." },
          { id: "c", label: "ちかいからし", isCorrect: false, explanation: "から tidak digabung dengan し." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun pujian alasan memilih guru berikut:",
      indonesianHint: "Guru itu ramah, penjelasannya pun mudah dipahami.",
      tokens: ["あのせんせいは", "しんせつだし、", "せつめいも", "わかりやすいです"],
      starIndex: 1,
      explanation: "しんせつ (sifat-na) + だ + し.",
    },
  },
  {
    id: "n4-atode",
    pattern: "〜たあとで (Setelah ...)",
    titleId: "Urutan Waktu ('Setelah Selesai A, Lalu B')",
    summaryId:
      "Menyatakan suatu tindakan dilakukan setelah peristiwa lain selesai sepenuhnya. Bisa juga memakai Kata Benda + のあとで.",
    formula: "[Kata Kerja Bentuk-た] + あとで | [Kata Benda] + の あとで",
    contextHook: "Dipakai untuk jadwal harian ('Setelah kerja selesai, mari makan malam bersama').",
    compareNote: {
      otherPattern: "〜たあとで vs 〜てから",
      differenceId: "〜てから menekankan A sebagai syarat/langsung diikuti B (lebih erat); 〜たあとで sekadar menyebut urutan waktu ('sesudah A, entah langsung atau nanti, lakukan B').",
    },
    examples: [
      {
        segments: [
          { text: "仕事", reading: "しごと" },
          { text: "が " },
          { text: "終", reading: "お" },
          { text: "わったあとで、" },
          { text: "飲", reading: "の" },
          { text: "みに 行きませんか。" },
        ],
        plainJp: "しごとが おわったあとで、のみに いきませんか。",
        romaji: "Shigoto ga owatta ato de, nomi ni ikimasen ka.",
        indonesian: "Setelah pekerjaan selesai, mau pergi minum bersama?",
      },
      {
        segments: [
          { text: "授業", reading: "じゅぎょう" },
          { text: "の あとで、図書館へ 行きます。" },
        ],
        plainJp: "じゅぎょうの あとで、としょかんへ いきます。",
        romaji: "Jugyou no ato de, toshokan e ikimasu.",
        indonesian: "Setelah pelajaran, saya pergi ke perpustakaan.",
      },
    ],
    quizzes: [
      {
        id: "n4q-atode",
        prompt: "Lengkapi 'Setelah makan, minum obat ini': 'ごはんを ____、この くすりを のんでください。'",
        beforeBlank: "ごはんを ",
        afterBlank: "、この くすりを のんでください。",
        options: [
          { id: "a", label: "たべたあとで", isCorrect: true, explanation: "Benar! Bentuk lampau たべた + あとで." },
          { id: "b", label: "たべるあとで", isCorrect: false, explanation: "あとで membutuhkan bentuk lampau たべた (berbeda dengan まえに yang memakai bentuk kamus たべる!)." },
          { id: "c", label: "たべてあとで", isCorrect: false, explanation: "Tidak memakai bentuk-て dengan あとで." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat urutan setelah menonton film:",
      indonesianHint: "Setelah menonton film, saya makan malam di restoran.",
      tokens: ["えいがを", "みたあとで、", "レストランで", "しょくじしました"],
      starIndex: 1,
      explanation: "みた (bentuk-た) + あとで.",
    },
  },
  {
    id: "n4-mama",
    pattern: "〜まま (Dibiarkan Tetap Seperti Itu)",
    titleId: "Membiarkan Kondisi Tidak Berubah",
    summaryId:
      "Menyatakan suatu tindakan terjadi sementara kondisi sebelumnya dibiarkan tetap berlangsung tanpa diubah (sering tidak wajar: tidur masih pakai kacamata).",
    formula: "[Kata Kerja-た / Bentuk-ない / Sifat-い / な+な / KB+の] + まま",
    contextHook: "Dipakai saat tertidur lupa mematikan TV (テレビをつけたまま寝た) atau masuk rumah tetap pakai sepatu.",
    compareNote: {
      otherPattern: "〜まま vs 〜ながら",
      differenceId: "〜ながら untuk 2 aksi berjalan bersamaan (membaca sambil minum); 〜まま untuk kondisi tetap tak diubah (lampu menyala dibiarkan begitu lalu pergi).",
    },
    examples: [
      {
        segments: [
          { text: "靴", reading: "くつ" },
          { text: "を 履いたまま、部屋に 入らないでください。" },
        ],
        plainJp: "くつを はいたまま、へやに はいらないでください。",
        romaji: "Kutsu o haita mama, heya ni hairanaide kudasai.",
        indonesian: "Jangan masuk ke kamar dalam keadaan tetap memakai sepatu.",
      },
      {
        segments: [
          { text: "電気", reading: "でんき" },
          { text: "を つけたまま " },
          { text: "寝", reading: "ね" },
          { text: "てしまいました。" },
        ],
        plainJp: "でんきを つけたまま ねてしまいました。",
        romaji: "Denki o tsuketa mama nete shimaimashita.",
        indonesian: "Saya ketiduran dalam keadaan lampu masih menyala.",
      },
    ],
    quizzes: [
      {
        id: "n4q-mama",
        prompt: "Lengkapi 'Jangan tidur dalam keadaan memakai kacamata': 'めがねを ____ ねないでください。'",
        beforeBlank: "めがねを ",
        afterBlank: " ねないでください。",
        options: [
          { id: "a", label: "かけたまま", isCorrect: true, explanation: "Benar! Bentuk-た (かけた) + まま = dibiarkan tetap terpakai." },
          { id: "b", label: "かけるまま", isCorrect: false, explanation: "Untuk kondisi yang sudah terbentuk harus memakai bentuk-た (かけた)." },
          { id: "c", label: "かけてまま", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum まま." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat lupa menutup jendela berikut:",
      indonesianHint: "Saya keluar rumah dalam keadaan jendela terbuka.",
      tokens: ["まどを", "あけたまま、", "でかけて", "しまいました"],
      starIndex: 1,
      explanation: "あけた + まま (dibiarkan terbuka).",
    },
  },
  {
    id: "n4-aidani",
    pattern: "〜間に / 〜間 (Selama / Selagi ...)",
    titleId: "Rentang Waktu ('Sementara / Sepanjang ...')",
    summaryId:
      "〜間に: suatu kejadian singkat terjadi DI TENGAH berlangsungnya aksi panjang. 〜間: dua aktivitas berlangsung SEPANJANG waktu bersamaan.",
    formula: "[Kata Kerja Kamus / 〜ている / Sifat / KB+の] + 間に / 間",
    contextHook: "Dipakai saat 'Sementara adik tidur, ibu memasak' atau 'Selagi liburan musim panas, saya bekerja part-time'.",
    compareNote: {
      otherPattern: "〜間 vs 〜間に (dengan に!)",
      differenceId: "Ada に (間に) = satu momen menyela di tengah durasi ('Saat tidur, ada telepon masuk'); tanpa に (間) = berlangsung penuh dari awal hingga akhir durasi.",
    },
    examples: [
      {
        segments: [
          { text: "赤ちゃんが " },
          { text: "寝", reading: "ね" },
          { text: "ている間に、" },
          { text: "掃除", reading: "そうじ" },
          { text: "をします。" },
        ],
        plainJp: "あかちゃんが ねている あいだに、そうじを します。",
        romaji: "Akachan ga nete iru aida ni, souji o shimasu.",
        indonesian: "Selagi bayi sedang tidur, saya membersihkan rumah.",
      },
      {
        segments: [
          { text: "日本", reading: "にほん" },
          { text: "に いる間、ずっと 東京に " },
          { text: "住", reading: "す" },
          { text: "んでいました。" },
        ],
        plainJp: "にほんに いる あいだ、ずっと とうきょうに すんでいました。",
        romaji: "Nihon ni iru aida, zutto Toukyou ni sunde imashita.",
        indonesian: "Selama berada di Jepang, saya terus tinggal di Tokyo.",
      },
    ],
    quizzes: [
      {
        id: "n4q-aidani",
        prompt: "Pilih yang tepat: 'Selama di pesawat, saya terus membaca buku.' → 'ひこうきに のっている ____、ずっと ほんを よんでいました。'",
        beforeBlank: "ひこうきに のっている ",
        afterBlank: "、ずっと ほんを よんでいました。",
        options: [
          { id: "a", label: "あいだ", isCorrect: true, explanation: "Tepat! Ada kata ずっと (terus-menerus sepanjang waktu) → pakai あいだ (tanpa に)." },
          { id: "b", label: "あいだに", isCorrect: false, explanation: "あいだに hanya untuk kejadian singkat di satu titik waktu dalam durasi." },
          { id: "c", label: "ながら", isCorrect: false, explanation: "ながら hanya untuk akar kata kerja ます, tidak menempel setelah ている." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat kejadian saat liburan:",
      indonesianHint: "Selama liburan musim panas, saya pergi ke laut.",
      tokens: ["なつやすみの", "あいだに", "うみへ", "いきました"],
      starIndex: 1,
      explanation: "Kata benda なつやすみ + の + あいだに.",
    },
  },
  {
    id: "n4-tokoro",
    pattern: "〜ところだ",
    titleId: "Titik Waktu Aksi (Akan / Sedang / Baru Saja)",
    summaryId:
      "Menunjukkan fase tepat berlangsungnya suatu tindakan: bentuk kamus+ところ (tepat akan mulai), ている+ところ (tepat sedang), bentuk-た+ところ (tepat baru selesai).",
    formula: "[Kamus / 〜ている / 〜た] + ところです",
    contextHook: "Dipakai saat ditelepon: 'Pas banget, aku baru mau keluar rumah!' atau 'Aku baru saja selesai makan'.",
    compareNote: {
      otherPattern: "〜たところ vs 〜たばかり",
      differenceId: "〜たところ berarti secara objektif baru hitungan detik/menit lalu; 〜たばかり lebih subjektif (bisa berbulan-bulan lalu asal terasa baru).",
    },
    examples: [
      {
        segments: [
          { text: "今", reading: "いま" },
          { text: "から " },
          { text: "出", reading: "で" },
          { text: "かけるところです。" },
        ],
        plainJp: "いまから でかけるところです。",
        romaji: "Ima kara dekakeru tokoro desu.",
        indonesian: "Saya baru saja akan berangkat sekarang.",
      },
      {
        segments: [
          { text: "ちょうど 昼ごはんを " },
          { text: "食", reading: "た" },
          { text: "べたところです。" },
        ],
        plainJp: "ちょうど ひるごはんを たべたところです。",
        romaji: "Choudo hirugohan o tabeta tokoro desu.",
        indonesian: "Saya pas baru saja selesai makan siang.",
      },
    ],
    quizzes: [
      {
        id: "n4q-tokoro",
        prompt: "Lengkapi 'Pas sekali, saat ini saya sedang membuat kopi': 'いま コーヒーを ____。'",
        beforeBlank: "いま コーヒーを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "つくっている ところです", isCorrect: true, explanation: "Benar! Sedang tepat berlangsung = 〜ている ところです." },
          { id: "b", label: "つくった ところです", isCorrect: false, explanation: "つくった ところ berarti sudah baru saja selesai dibuat." },
          { id: "c", label: "つくる ところです", isCorrect: false, explanation: "つくる ところ berarti baru akan memulai membuat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun jawaban telepon saat baru sampai di stasiun:",
      indonesianHint: "Saya pas baru saja tiba di stasiun.",
      tokens: ["ちょうど", "いま", "えきに", "ついたところです"],
      starIndex: 3,
      explanation: "ついた (baru saja selesai tiba) + ところです.",
    },
  },
  {
    id: "n4-tabakari",
    pattern: "〜たばかり",
    titleId: "Baru Saja (Menurut Perasaan Pembicara)",
    summaryId:
      "Menyatakan sesuatu baru saja terjadi menurut persepsi pembicara (bisa 5 menit lalu atau 3 bulan lalu saat baru masuk kerja).",
    formula: "[Kata Kerja Bentuk-た] + ばかりです",
    contextHook: "Dipakai saat memperkenalkan diri ('Saya baru datang ke Jepang bulan lalu') atau mengaku baru beli HP.",
    compareNote: {
      otherPattern: "〜たばかり vs 〜てばかり",
      differenceId: "Bentuk-た + ばかり = BARU SAJA selesai; Bentuk-て + ばかり = MELULU dilakukan berulang.",
    },
    examples: [
      {
        segments: [
          { text: "先月", reading: "せんげつ" },
          { text: " この " },
          { text: "会社", reading: "かいしゃ" },
          { text: "に " },
          { text: "入", reading: "はい" },
          { text: "ったばかりです。" },
        ],
        plainJp: "せんげつ この かいしゃに はいったばかりです。",
        romaji: "Sengetsu kono kaisha ni haitta bakari desu.",
        indonesian: "Saya baru saja masuk ke perusahaan ini bulan lalu.",
      },
      {
        segments: [
          { text: "買ったばかりの パソコンが " },
          { text: "壊", reading: "こわ" },
          { text: "れました。" },
        ],
        plainJp: "かったばかりの パソコンが こわれました。",
        romaji: "Katta bakari no pasokon ga kowaremashita.",
        indonesian: "Laptop yang baru saja saya beli rusak.",
      },
    ],
    quizzes: [
      {
        id: "n4q-tabakari",
        prompt: "Lengkapi 'Kopi yang baru saja diseduh ini masih panas': 'いれた ____ コーヒーは あついです。'",
        beforeBlank: "いれた ",
        afterBlank: " コーヒーは あついです。",
        options: [
          { id: "a", label: "ばかりの", isCorrect: true, explanation: "Tepat! ばかり menerangkan kata benda コーヒー dengan partikel の (ばかりの)." },
          { id: "b", label: "ばかりな", isCorrect: false, explanation: "ばかり memakai の ketika menerangkan kata benda di belakangnya." },
          { id: "c", label: "ばかり", isCorrect: false, explanation: "Tanpa の tidak dapat merangkai ke kata benda コーヒー." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun perkenalan mahasiswa baru berikut:",
      indonesianHint: "Saya baru saja datang ke Jepang minggu lalu.",
      tokens: ["せんしゅう", "にほんに", "きた", "ばかりです"],
      starIndex: 2,
      explanation: "きた (bentuk-た) + ばかりです.",
    },
  },
  {
    id: "n4-hajimeru-owaru",
    pattern: "〜はじめる / 〜おわる / 〜つづける / 〜だす",
    titleId: "Fase Aksi (Mulai / Selesai / Terus / Mendadak)",
    summaryId:
      "Menempelkan kata kerja fase ke akar kata kerja ます: 〜はじめる (mulai), 〜おわる (selesai), 〜つづける (terus berlangsung), 〜だす (mendadak mulai).",
    formula: "[Akar Kata Kerja ます] + はじめます / おわります / つづけます / だします",
    contextHook: "Dipakai saat hujan mendadak turun (雨が降り出した), selesai membaca buku (読み終わった), atau mulai belajar.",
    compareNote: {
      otherPattern: "〜はじめる vs 〜だす",
      differenceId: "〜はじめる untuk hal terencana atau bertahap; 〜だす untuk hal mendadak tak terduga (tiba-tiba hujan turun / bayi mendadak menangis).",
    },
    examples: [
      {
        segments: [
          { text: "急に " },
          { text: "雨", reading: "あめ" },
          { text: "が " },
          { text: "降", reading: "ふ" },
          { text: "りだしました。" },
        ],
        plainJp: "きゅうに あめが ふりだしました。",
        romaji: "Kyuu ni ame ga furidashimashita.",
        indonesian: "Tiba-tiba hujan mulai turun mendadak.",
      },
      {
        segments: [
          { text: "この 本は やっと " },
          { text: "読", reading: "よ" },
          { text: "みおわりました。" },
        ],
        plainJp: "この ほんは やっと よみおわりました。",
        romaji: "Kono hon wa yatto yomiowarimashita.",
        indonesian: "Akhirnya saya selesai membaca buku ini.",
      },
    ],
    quizzes: [
      {
        id: "n4q-fase",
        prompt: "Lengkapi 'Kapan kamu mulai belajar bahasa Jepang?': 'いつ にほんごを ____ か。'",
        beforeBlank: "いつ にほんごを ",
        afterBlank: " か。",
        options: [
          { id: "a", label: "べんきょうしはじめました", isCorrect: true, explanation: "Tepat! べんきょうし(ます) + はじめました = mulai belajar." },
          { id: "b", label: "べんきょうしてはじめました", isCorrect: false, explanation: "Tidak memakai bentuk-て, tetapi akar ます (し)." },
          { id: "c", label: "べんきょうするおわりました", isCorrect: false, explanation: "Harus akar ます, bukan bentuk kamus." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat menulis laporan yang selesai:",
      indonesianHint: "Saya sudah selesai menulis laporan.",
      tokens: ["やっと", "レポートを", "かき", "おわりました"],
      starIndex: 2,
      explanation: "かき(ます) + おわりました.",
    },
  },
  {
    id: "n4-tesumimasen",
    pattern: "〜てすみません / 〜てよかった",
    titleId: "Alasan Emosi (Maaf Sudah... / Syukurlah...)",
    summaryId:
      "Bentuk-て dapat menjelaskan penyebab munculnya emosi atau permintaan maaf ('Maaf sudah terlambat', 'Senang bisa bertemu denganmu').",
    formula: "[Kata Kerja Bentuk-て / Kata Sifat-て] + [Emosi: うれしい / すみません / 安心した / よかった]",
    contextHook: "Dipakai saat mengucap '遅れてすみません' (maaf terlambat) atau '日本に来てよかったです' (syukurlah datang ke Jepang).",
    compareNote: {
      otherPattern: "〜て vs 〜てよかった",
      differenceId: "〜てすみません mengucap maaf atas hal yg sudah dilakukan; 〜てよかった mengekspresikan rasa lega/syukur atas keputusan sendiri.",
    },
    examples: [
      {
        segments: [
          { text: "遅", reading: "おく" },
          { text: "れて すみません。" },
        ],
        plainJp: "おくれて すみません。",
        romaji: "Okurete sumimasen.",
        indonesian: "Maaf saya terlambat.",
      },
      {
        segments: [
          { text: "あなたに " },
          { text: "会", reading: "あ" },
          { text: "えて よかったです。" },
        ],
        plainJp: "あなたに あえて よかったです。",
        romaji: "Anata ni aete yokatta desu.",
        indonesian: "Saya senang/bersyukur bisa bertemu dengan Anda.",
      },
    ],
    quizzes: [
      {
        id: "n4q-emosite",
        prompt: "Lengkapi 'Mendengar kabar itu saya lega': 'その ニュースを ____ あんしんしました。'",
        beforeBlank: "その ニュースを ",
        afterBlank: " あんしんしました。",
        options: [
          { id: "a", label: "きいて", isCorrect: true, explanation: "Benar! Bentuk-て (きいて) menjelaskan sebab munculnya perasaan lega." },
          { id: "b", label: "きく", isCorrect: false, explanation: "Membutuhkan bentuk-て sebagai penghubung sebab emosi." },
          { id: "c", label: "きいたら", isCorrect: false, explanation: "きいたら adalah pengandaian 'kalau dengar'." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat syukur membawa payung:",
      indonesianHint: "Syukurlah saya membawa payung!",
      tokens: ["かさを", "もって", "きて", "よかったです"],
      starIndex: 2,
      explanation: "もってきて (bentuk-て) + よかったです.",
    },
  },
  {
    id: "n4-naide-zuni",
    pattern: "〜ないで / 〜ずに (Tanpa Melakukan)",
    titleId: "Melakukan Aksi Tanpa Melakukan Hal Lain",
    summaryId:
      "Menyatakan melakukan suatu kegiatan dalam keadaan tidak melakukan kegiatan lain ('berangkat tanpa sarapan', 'memilih tanpa menggunakan kamus').",
    formula: "[Bentuk-ない] + で / [Akar-ない (tanpa ない)] + ずに (する → せずに)",
    contextHook: "Dipakai saat lupa sarapan ('朝ごはんを食べないで学校へ行った') atau menjawab soal tanpa kamus.",
    compareNote: {
      otherPattern: "〜ないで vs 〜なくて",
      differenceId: "〜ないで = 'tanpa melakukan X, melakukan Y' (alternatif pilihan); 〜なくて = 'karena tidak X, terjadi Y' (sebab akibat emosi/hasil).",
    },
    examples: [
      {
        segments: [
          { text: "朝", reading: "あさ" },
          { text: "ごはんを " },
          { text: "食", reading: "た" },
          { text: "べないで、家を出ました。" },
        ],
        plainJp: "あさごはんを たべないで、いえを でました。",
        romaji: "Asagohan o tabenaide, ie o demashita.",
        indonesian: "Saya keluar rumah tanpa makan sarapan.",
      },
      {
        segments: [
          { text: "辞書", reading: "じしょ" },
          { text: "を " },
          { text: "使", reading: "つか" },
          { text: "わずに 新聞を 読みます。" },
        ],
        plainJp: "じしょを つかわずに しんぶんを よみます。",
        romaji: "Jisho o tsukawazu ni shinbun o yomimasu.",
        indonesian: "Saya membaca koran tanpa menggunakan kamus.",
      },
    ],
    quizzes: [
      {
        id: "n4q-naide",
        prompt: "Lengkapi 'Tidur tanpa menyalakan AC': 'エアコンを ____ ねました。'",
        beforeBlank: "エアコンを ",
        afterBlank: " ねました。",
        options: [
          { id: "a", label: "つけないで", isCorrect: true, explanation: "Benar! Bentuk-ない (つけない) + で = tanpa menyalakan." },
          { id: "b", label: "つけなくて", isCorrect: false, explanation: "つけなくて bermakna sebab akibat ('karena tidak nyala')." },
          { id: "c", label: "つけずにない", isCorrect: false, explanation: "Bentuknya cukup つけずに, tidak ditambah ない lagi." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat minum kopi tanpa gula:",
      indonesianHint: "Saya minum kopi tanpa memasukkan gula.",
      tokens: ["さとうを", "いれないで", "コーヒーを", "のみます"],
      starIndex: 1,
      explanation: "いれない + で = tanpa memasukkan.",
    },
  },
  {
    id: "n4-shika-dake",
    pattern: "〜しか〜ない vs 〜だけ",
    titleId: "Pembatasan Jumlah ('Hanya ... Saja')",
    summaryId:
      "Keduanya berarti 'hanya/cuma', namun しか WAJIB berpasangan dengan bentuk negatif (ない) dan menekankan rasa 'sedikit/kurang'.",
    formula: "[Jumlah/KB] + しか + [Negatif] | [Jumlah/KB] + だけ + [Positif/Negatif]",
    contextHook: "Dipakai saat dompet tipis ('Uangku tinggal 500 yen doang!') atau menjelaskan cuma ada waktu 10 menit.",
    compareNote: {
      otherPattern: "しか...ない vs だけ",
      differenceId: "千円だけある = netral ('Ada 1.000 yen kok'); 千円しかない = bernada kurang/terbatas ('Cuma ada 1.000 yen nih...').",
    },
    examples: [
      {
        segments: [
          { text: "時間", reading: "じかん" },
          { text: "が 10分しか ありません。" },
        ],
        plainJp: "じかんが じゅっぷんしか ありません。",
        romaji: "Jikan ga juppun shika arimasen.",
        indonesian: "Waktunya cuma ada 10 menit lagi.",
      },
      {
        segments: [
          { text: "ひらがなだけ " },
          { text: "書", reading: "か" },
          { text: "けます。" },
        ],
        plainJp: "ひらがなだけ かけます。",
        romaji: "Hiragana dake kakemasu.",
        indonesian: "Saya hanya bisa menulis Hiragana.",
      },
    ],
    quizzes: [
      {
        id: "n4q-shika",
        prompt: "Lengkapi 'Di kelas hanya ada 3 murid saja': 'きょうしつに がくせいが さんにん ____。'",
        beforeBlank: "きょうしつに がくせいが さんにん ",
        afterBlank: "。",
        options: [
          { id: "a", label: "しか いません", isCorrect: true, explanation: "Benar! しか WAJIB berpasangan dengan kata kerja negatif いません." },
          { id: "b", label: "しか います", isCorrect: false, explanation: "しか tidak pernah boleh dipakai dengan kalimat positif." },
          { id: "c", label: "だけ いません", isCorrect: false, explanation: "だけ dengan いません berarti 'hanya tidak ada (yang lain ada)'." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat keterbatasan kemampuan berikut:",
      indonesianHint: "Saya hanya bisa berbicara sedikit bahasa Jepang.",
      tokens: ["にほんごが", "すこししか", "はなすことが", "できません"],
      starIndex: 1,
      explanation: "しか berpasangan dengan bentuk negatif できません.",
    },
  },
  {
    id: "n4-hodo-kurai",
    pattern: "〜ほど〜ない / 〜くらい",
    titleId: "Perbandingan Negatif ('Tidak Se-... Ini')",
    summaryId:
      "Menyatakan hal satu tidak mencapai tingkat hal lain ('Osaka tidak sedingin Hokkaido'), atau perkiraan kasar (〜くらい).",
    formula: "A は B ほど [Sifat Negatif / KK Negatif] | [Nominal] + くらい / ぐらい",
    contextHook: "Dipakai saat membandingkan cuaca kota asal dengan Jepang atau kemampuan sendiri dengan penutur asli.",
    compareNote: {
      otherPattern: "ほど vs より",
      differenceId: "A は B より + Positif ('A lebih dari B'); A は B ほど + Negatif ('A tidak se- B').",
    },
    examples: [
      {
        segments: [
          { text: "今年の 冬は 去年ほど " },
          { text: "寒", reading: "さむ" },
          { text: "くないです。" },
        ],
        plainJp: "ことしの ふゆは きょねんほど さむくないです。",
        romaji: "Kotoshi no fuyu wa kyonen hodo samukunai desu.",
        indonesian: "Musim dingin tahun ini tidak sedingin tahun lalu.",
      },
      {
        segments: [
          { text: "電車", reading: "でんしゃ" },
          { text: "ほど 速い 乗り物は ありません。" },
        ],
        plainJp: "でんしゃほど はやい のりものは ありません。",
        romaji: "Densha hodo hayai norimono wa arimasen.",
        indonesian: "Tidak ada kendaraan darat lokal secepat kereta.",
      },
    ],
    quizzes: [
      {
        id: "n4q-hodo",
        prompt: "Lengkapi 'Bahasa Korea tidak sesulit yang saya kira': 'かんこくごは おもった ____ むずかしくないです。'",
        beforeBlank: "かんこくごは おもった ",
        afterBlank: " むずかしくないです。",
        options: [
          { id: "a", label: "ほど", isCorrect: true, explanation: "Benar! Bentuk perbandingan negatif selalu memakai ほど + bentuk negatif." },
          { id: "b", label: "より", isCorrect: false, explanation: "より dipakai dengan bentuk positif (lebih...)." },
          { id: "c", label: "しか", isCorrect: false, explanation: "しか berarti 'hanya'." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun perbandingan cuaca dua kota berikut:",
      indonesianHint: "Tokyo tidak sepanas Jakarta.",
      tokens: ["とうきょうは", "ジャカルタほど", "あつく", "ありません"],
      starIndex: 1,
      explanation: "ジャカルタほど + あつくありません (negatif).",
    },
  },
  {
    id: "n4-demo",
    pattern: "〜でも (Contoh Saran / Pilihan)",
    titleId: "Penawaran Santai ('... Kek / Misalnya ...')",
    summaryId:
      "Memberikan contoh atau saran pilihan secara santai tanpa memaksa ('Minum teh dulu yuk, atau apa saja').",
    formula: "[Kata Benda] + でも + [Ajakan / Saran] | [Kata Tanya] + でも (apa saja / kapan saja)",
    contextHook: "Dipakai saat menjamu tamu ('コーヒーでも飲みませんか?') atau mengatakan 'いつでもいいですよ' (kapan saja boleh).",
    compareNote: {
      otherPattern: "〜でも vs 〜を",
      differenceId: "コーヒーを飲みましょう = spesifik hanya kopi; コーヒーでも飲みましょう = 'Minum kopi atau yang lain yuk' (santai & ramah).",
    },
    examples: [
      {
        segments: [
          { text: "ちょっと お茶でも " },
          { text: "飲", reading: "の" },
          { text: "みませんか。" },
        ],
        plainJp: "ちょっと おちゃでも のみませんか。",
        romaji: "Chotto ocha demo nomimasen ka.",
        indonesian: "Mau minum teh atau semacamnya sebentar?",
      },
      {
        segments: [
          { text: "何でも 聞いてください。" },
        ],
        plainJp: "なんでも きいてください。",
        romaji: "Nan demo kiite kudasai.",
        indonesian: "Silakan tanyakan apa saja.",
      },
    ],
    quizzes: [
      {
        id: "n4q-demo",
        prompt: "Pilih ajakan santai: 'Bagaimana kalau makan ramen atau semacamnya?'",
        beforeBlank: "ひるごはんに ",
        afterBlank: " たべませんか。",
        options: [
          { id: "a", label: "ラーメンでも", isCorrect: true, explanation: "Tepat! KB + でも memberi saran santai." },
          { id: "b", label: "ラーメンだけ", isCorrect: false, explanation: "だけ terkesan kaku hanya ramen saja." },
          { id: "c", label: "ラーメンほど", isCorrect: false, explanation: "ほど untuk perbandingan atau perkiraan." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun ajakan santai beristirahat di taman:",
      indonesianHint: "Ayo makan es krim atau apa kek di taman.",
      tokens: ["こうえんで", "アイスクリーム", "でも", "たべましょう"],
      starIndex: 2,
      explanation: "Kata benda + でも + ajakan.",
    },
  },
  {
    id: "n4-kana-kashira",
    pattern: "〜かな / 〜かしら / 〜っけ",
    titleId: "Partikel Gumam & Bertanya ke Diri Sendiri",
    summaryId:
      "Dipakai ketika bergumam atau ragu-ragu bertanya kepada diri sendiri ('Apakah hujan akan turun ya?', 'Tadi siapa namanya ya?').",
    formula: "[Kalimat Biasa (tanpa だ untuk KB/な)] + かな",
    contextHook: "Sering muncul dalam dialog Choukai N4 dan monolog sehari-hari di anime/drama.",
    compareNote: {
      otherPattern: "〜かな vs 〜かしら",
      differenceId: "かな netral dipakai pria & wanita; かしら bernuansa lembut/khas percakapan wanita atau dewasa.",
    },
    examples: [
      {
        segments: [
          { text: "今日", reading: "きょう" },
          { text: "の テストは 難しいかな。" },
        ],
        plainJp: "きょうの テストは むずかしいかな。",
        romaji: "Kyou no tesuto wa muzukashii kana.",
        indonesian: "Kira-kira ujian hari ini sulit nggak ya...",
      },
      {
        segments: [
          { text: "傘", reading: "かさ" },
          { text: "を 持って行ったほうが いいかな。" },
        ],
        plainJp: "かさを もっていったほうが いいかな。",
        romaji: "Kasa o motte itta hou ga ii kana.",
        indonesian: "Sebaiknya bawa payung nggak ya...",
      },
    ],
    quizzes: [
      {
        id: "n4q-kana",
        prompt: "Lengkapi gumaman 'Apakah toko sudah buka ya?': 'みせは もう あいている ____。'",
        beforeBlank: "みせは もう あいている ",
        afterBlank: "。",
        options: [
          { id: "a", label: "かな", isCorrect: true, explanation: "Benar! Bentuk biasa + かな mengekspresikan gumam bertanya pada diri sendiri." },
          { id: "b", label: "よね", isCorrect: false, explanation: "よね meminta persetujuan lawan bicara tentang hal yang sudah diyakini." },
          { id: "c", label: "ので", isCorrect: false, explanation: "ので adalah konjungsi alasan ('karena')." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun gumaman keraguan cuaca berikut:",
      indonesianHint: "Besok kira-kira cerah nggak ya?",
      tokens: ["あしたの", "てんきは", "はれる", "かな"],
      starIndex: 3,
      explanation: "はれる (biasa) + かな di akhir.",
    },
  },
  {
    id: "n4-meirei-kinshi",
    pattern: "命令形 / 禁止形 (Perintah Tegas & Larangan 〜な)",
    titleId: "Bentuk Perintah Langsung & Larangan Keras",
    summaryId:
      "Perintah singkat dalam situasi darurat, rambu lalu lintas, atau sorakan olahraga ('Lari!', 'Jangan sentuh!'). Tidak dipakai ke orang lebih tua.",
    formula: "Perintah: Gol.1 -u→-e (行け), Gol.2 -る→-ろ (見ろ) | Larangan: Kamus + な (触るな)",
    contextHook: "Dipakai di papan peringatan berbahaya (立入禁止 / 入るな!), sorakan pertandingan ('頑張れ!'), dan komik/berita.",
    compareNote: {
      otherPattern: "Larangan 〜な vs Konfirmasi 〜な (akhir kata sifat)",
      differenceId: "Kata Kerja Kamus + な = JANGAN dilakukan! (入るな = Dilarang masuk!). Sedangkan akhiran pada sifat seperti きれいだな = wah cantik ya.",
    },
    examples: [
      {
        segments: [
          { text: "危", reading: "あぶ" },
          { text: "ないから、そこに 入るな！" },
        ],
        plainJp: "あぶないから、そこに はいるな！",
        romaji: "Abunai kara, soko ni hairu na!",
        indonesian: "Karena berbahaya, jangan masuk ke sana!",
      },
      {
        segments: [
          { text: "早く " },
          { text: "走", reading: "はし" },
          { text: "れ！" },
        ],
        plainJp: "はやく はしれ！",
        romaji: "Hayaku hashire!",
        indonesian: "Lari cepat!",
      },
    ],
    quizzes: [
      {
        id: "n4q-meirei",
        prompt: "Apa arti papan peringatan 'この ボタンに さわるな'?",
        beforeBlank: "",
        afterBlank: "",
        options: [
          { id: "a", label: "Jangan menyentuh tombol ini!", isCorrect: true, explanation: "Tepat! Bentuk kamus さわる + な = larangan tegas 'jangan sentuh'." },
          { id: "b", label: "Tolong sentuh tombol ini!", isCorrect: false, explanation: "Tolong sentuh berbunyi さわってください." },
          { id: "c", label: "Bolehkah menyentuh tombol ini?", isCorrect: false, explanation: "Bukan kalimat tanya." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun peringatan keras di kolam renang:",
      indonesianHint: "Karena berbahaya, jangan berlari di sini!",
      tokens: ["あぶないから、", "ここで", "はしる", "な"],
      starIndex: 2,
      explanation: "Bentuk kamus はしる + な = dilarang berlari.",
    },
  },
  {
    id: "n4-sonkeigo",
    pattern: "尊敬語 (Keigo Hormat Dasar N4)",
    titleId: "Bahasa Hormat Untuk Tindakan Lawan Bicara / Atasan",
    summaryId:
      "Digunakan untuk menghormati tindakan orang lain (atasan, guru, tamu). Pola N4 utama: お + [akar ます] + になります dan kata khusus (いらっしゃる, おっしゃる, なさる, 召し上がる).",
    formula: "お + [Akar KK ます] + になります / 〜(ら)れます / Kata Khusus (いらっしゃる, etc.)",
    contextHook: "Wajib di JLPT N4 Choukai & dialog kantor/toko! Jangan pernah memakai Sonkeigo untuk tindakan diri sendiri.",
    compareNote: {
      otherPattern: "Sonkeigo (Hormat) vs Kenjougo (Rendah Hati)",
      differenceId: "Sonkeigo meninggikan AKSI ORANG LAIN (先生が召し上がる = guru makan). Kenjougo merendahkan AKSI DIRI SENDIRI (私がいただく = saya makan).",
    },
    examples: [
      {
        segments: [
          { text: "社長", reading: "しゃちょう" },
          { text: "は もう お帰りになりましたか。" },
        ],
        plainJp: "しゃちょうは もう おかえりに なりましたか。",
        romaji: "Shachou wa mou okaeri ni narimashita ka.",
        indonesian: "Apakah Bapak Direktur sudah pulang?",
      },
      {
        segments: [
          { text: "田中先生は 会議室に いらっしゃいます。" },
        ],
        plainJp: "たなかせんせいは かいぎしつに いらっしゃいます。",
        romaji: "Tanaka-sensei wa kaigishitsu ni irasshaimasu.",
        indonesian: "Guru Tanaka berada di ruang rapat.",
      },
    ],
    quizzes: [
      {
        id: "n4q-sonkei",
        prompt: "Pilih kata kerja hormat untuk menanyakan atasan: 'ぶちょう、なにを ____ か。' (mau makan/minum apa?)",
        beforeBlank: "ぶちょう、なにを ",
        afterBlank: " か。",
        options: [
          { id: "a", label: "めしあがります", isCorrect: true, explanation: "Benar! 召し上がる (めしあがる) adalah bentuk hormat untuk 食べる dan 飲む." },
          { id: "b", label: "いただきます", isCorrect: false, explanation: "いただく adalah Kenjougo (untuk diri sendiri), salah jika dipakai ke atasan." },
          { id: "c", label: "まいります", isCorrect: false, explanation: "まいる berarti pergi/datang (Kenjougo)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun sapaan hormat kepada kepala bagian:",
      indonesianHint: "Kepala bagian sudah membaca koran.",
      tokens: ["ぶちょうは", "もう", "しんぶんを", "およみになりました"],
      starIndex: 3,
      explanation: "お + よみ(ます) + になりました = bentuk hormat.",
    },
  },
  {
    id: "n4-kenjougo",
    pattern: "謙譲語 (Keigo Rendah Hati Dasar N4)",
    titleId: "Bahasa Rendah Hati Untuk Tindakan Diri Sendiri",
    summaryId:
      "Merendahkan tindakan diri sendiri saat berbicara kepada/tentang atasan atau pelanggan. Pola N4: お + [akar ます] + します dan kata khusus (まいる, おる, 申す, 拝見する, 伺う).",
    formula: "お + [Akar KK ます] + します / いたします | Kata Khusus (参る, 申す, etc.)",
    contextHook: "Dipakai saat menawarkan membawakan tas tamu ('私がお持ちします') atau memperkenalkan nama dengan sopan ('〜と申します').",
    compareNote: {
      otherPattern: "Daftar Pasangan Kritis N4",
      differenceId: "行く/来る: いらっしゃる (Hormat) vs 参る (Rendah Hati). 言う: おっしゃる (Hormat) vs 申す (Rendah Hati). 見る: ご覧になる (Hormat) vs 拝見する (Rendah Hati).",
    },
    examples: [
      {
        segments: [
          { text: "お荷物", reading: "おにもつ" },
          { text: "を お持ちします。" },
        ],
        plainJp: "おにもつを おもちします。",
        romaji: "Onimotsu o omochi shimasu.",
        indonesian: "Biar saya yang membawakan barang bawaan Anda.",
      },
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: "の 午後 2時に " },
          { text: "伺", reading: "うかが" },
          { text: "います。" },
        ],
        plainJp: "あしたの ごご にじに うかがいます。",
        romaji: "Ashita no gogo niji ni ukagaimasu.",
        indonesian: "Besok siang jam 2 saya akan berkunjung/datang menemui Anda.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kenjou",
        prompt: "Lengkapi perkenalan diri sopan saat wawancara kerja: 'わたしは アリ ____。'",
        beforeBlank: "わたしは アリ ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ともうします", isCorrect: true, explanation: "Benar! 申します (もうします) adalah Kenjougo untuk 'bernama/berkata'." },
          { id: "b", label: "とおっしゃいます", isCorrect: false, explanation: "おっしゃいます adalah Sonkeigo (untuk nama/ucapan orang lain, bukan diri sendiri)." },
          { id: "c", label: "とごらんになります", isCorrect: false, explanation: "ご覧になる berarti 'melihat' (Sonkeigo)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat rendah hati memeriksa jadwal atasan:",
      indonesianHint: "Saya akan mengecek jadwal Bapak Presiden Direktur.",
      tokens: ["しゃちょうの", "よていを", "おしらべ", "いたします"],
      starIndex: 2,
      explanation: "お + しらべ(ます) + いたします.",
    },
  },
  {
    id: "n4-noni-for",
    pattern: "〜てみる vs 〜ておく vs 〜てある (Rangkuman Aksi)",
    titleId: "Rangkuman Aspek Kata Kerja N4",
    summaryId:
      "Pelajaran konsolidasi perbedaan inti aspek bentuk-て di JLPT N4: ている (sedang/hasil alamiah), てある (hasil tindakan sengaja), ておく (persiapan), てしまう (tuntas/menyesal).",
    formula: "が + Transitif-てある vs を + Transitif-ておく / てみる / てしまう",
    contextHook: "Kunci skor tinggi soal rumpang di ujian N4 ada pada partikel sebelum kata kerja (が vs を) dan konteks waktu (sebelum vs sesudah).",
    compareNote: {
      otherPattern: "Trik Cepat JLPT N4",
      differenceId: "Jika kalimat berpola '[Benda] が + [KK Transitif]-て ____', hampir pasti jawabannya adalah あります!",
    },
    examples: [
      {
        segments: [
          { text: "窓", reading: "まど" },
          { text: "が " },
          { text: "開", reading: "あ" },
          { text: "けてあります。" },
        ],
        plainJp: "まどが あけてあります。",
        romaji: "Mado ga akete arimasu.",
        indonesian: "Jendela sudah dibukakan (sengaja oleh seseorang).",
      },
      {
        segments: [
          { text: "客が 来るまえに 窓を " },
          { text: "開", reading: "あ" },
          { text: "けておきます。" },
        ],
        plainJp: "きゃくが くるまえに まどを あけておきます。",
        romaji: "Kyaku ga kuru mae ni mado o akete okimasu.",
        indonesian: "Sebelum tamu datang saya membuka jendela lebih dulu.",
      },
    ],
    quizzes: [
      {
        id: "n4q-review",
        prompt: "Perhatikan partikelnya: 'テーブルに コップが ならべて ____。'",
        beforeBlank: "テーブルに コップが ならべて ",
        afterBlank: "。",
        options: [
          { id: "a", label: "あります", isCorrect: true, explanation: "Benar! Ada コップが (partikel が) + ならべる (transitif menyusun) → あります." },
          { id: "b", label: "おきます", isCorrect: false, explanation: "Jika memakai おきます, partikel objeknya harus コップを, bukan コップが." },
          { id: "c", label: "みます", isCorrect: false, explanation: "Cangkir tidak bisa melakukan 'coba menyusun'." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat kondisi meja makan tertata:",
      indonesianHint: "Di atas meja sudah tersusun piring.",
      tokens: ["テーブルのうえに", "おさらが", "ならべて", "あります"],
      starIndex: 1,
      explanation: "Partikel が sebelum bentuk-て + あります.",
    },
  },
  {
    id: "n4-temoyoroshii",
    pattern: "〜てもよろしいでしょうか / 〜てはだめ",
    titleId: "Meminta Izin Sangat Sopan & Larangan Kasual",
    summaryId:
      "Versi ekstra sopan dari 〜てもいいですか (〜てもよろしいでしょうか) untuk situasi bisnis/klinik, dan bentuk kasual larangan (〜ちゃだめ).",
    formula: "[Bentuk-て] + も よろしいでしょうか / [Bentuk-て] + は だめです",
    contextHook: "Dipakai saat wawancara ('Bolehkah saya duduk?') atau melarang anak kecil secara santai.",
    compareNote: {
      otherPattern: "Tingkat Kesopanan Meminta Izin",
      differenceId: "いてもいい？ (kasual) < いてもいいですか (standar) < いてもよろしいでしょうか (sopan bisnis/tamu).",
    },
    examples: [
      {
        segments: [
          { text: "ここに " },
          { text: "座", reading: "すわ" },
          { text: "ってもよろしいでしょうか。" },
        ],
        plainJp: "ここに すわっても よろしいでしょうか。",
        romaji: "Koko ni suwattemo yoroshii deshou ka.",
        indonesian: "Permisi, apakah saya diperkenankan duduk di sini?",
      },
      {
        segments: [
          { text: "この 部屋で 写真を 撮っては だめですよ。" },
        ],
        plainJp: "この へやで しゃしんを とっては だめですよ。",
        romaji: "Kono heya de shashin o totte wa dame desu yo.",
        indonesian: "Tidak boleh memotret di ruangan ini ya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-yoroshii",
        prompt: "Pilih cara paling sopan untuk bertanya pada pewawancara: 'Bolehkah saya masuk?'",
        beforeBlank: "しつれいします。なかへ ",
        afterBlank: "。",
        options: [
          { id: "a", label: "はいっても よろしいでしょうか", isCorrect: true, explanation: "Tepat! Bentuk-て + もよろしいでしょうか sangat sopan untuk wawancara/kantor." },
          { id: "b", label: "はいっては いけませんか", isCorrect: false, explanation: "Terlalu kaku dan aneh menanyakan 'Apakah dilarang masuk?'." },
          { id: "c", label: "はいってみませんか", isCorrect: false, explanation: "Berarti mengajak pewawancara mencoba masuk." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun izin sopan membuka jendela:",
      indonesianHint: "Bolehkah saya membuka jendelanya?",
      tokens: ["まどを", "あけても", "よろしい", "でしょうか"],
      starIndex: 1,
      explanation: "あけて + も + よろしいでしょうか.",
    },
  },
  {
    id: "n4-noni-koto",
    pattern: "〜たことがある vs 〜ことがある (Kadang-kadang)",
    titleId: "Pengalaman (たことがある) vs Kadang-kadang (ることがある)",
    summaryId:
      "Perbedaan besar hanya dari bentuk kata kerja sebelum ことがある: lampau (た) = 'pernah mengalami'; kamus (る) = 'kadang-kadang terjadi'.",
    formula: "[Bentuk-た] + ことがある (Pernah) | [Bentuk Kamus] + ことがある (Kadang-kadang)",
    contextHook: "Sering jadi jebakan di N4! Misal '私はたまに朝ごはんを食べないことがある' (Saya kadang tidak sarapan).",
    compareNote: {
      otherPattern: "たことがある vs ることがある",
      differenceId: "行ったことがある = PERNAH pergi ke sana. 行くことがある = KADANG-KADANG suka pergi ke sana.",
    },
    examples: [
      {
        segments: [
          { text: "北海道", reading: "ほっかいどう" },
          { text: "へ 行ったことが あります。" },
        ],
        plainJp: "ほっかいどうへ いったことが あります。",
        romaji: "Hokkaidou e itta koto ga arimasu.",
        indonesian: "Saya pernah pergi ke Hokkaido.",
      },
      {
        segments: [
          { text: "たまに 日曜日も " },
          { text: "仕事", reading: "しごと" },
          { text: "を することが あります。" },
        ],
        plainJp: "たまに にちようびも しごとを することが あります。",
        romaji: "Tamani nichiyoubi mo shigoto o suru koto ga arimasu.",
        indonesian: "Terkadang di hari Minggu pun saya ada bekerja.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kotogaaru",
        prompt: "Lengkapi 'Terkadang saya telat bangun tidur': 'たまに ねぼう ____。'",
        beforeBlank: "たまに ねぼう ",
        afterBlank: "。",
        options: [
          { id: "a", label: "することが あります", isCorrect: true, explanation: "Benar! Ada kata たまに (terkadang) → memakai bentuk kamus する + ことがあります." },
          { id: "b", label: "したことが あります", isCorrect: false, explanation: "したことがあります berarti 'pernah', tidak cocok dengan rutin/kadang-kadang たまに." },
          { id: "c", label: "してことが あります", isCorrect: false, explanation: "Bentuk-て tidak bisa langsung sebelum こと." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat frekuensi kadang-kadang berikut:",
      indonesianHint: "Terkadang di jalan itu mobil macet.",
      tokens: ["そのみちは", "ときどき", "こむことが", "あります"],
      starIndex: 2,
      explanation: "こむ (kamus) + ことがあります = kadang terjadi macet.",
    },
  },
  {
    id: "n4-noni-nari",
    pattern: "〜くする / 〜にする (Membuat Menjadi ...)",
    titleId: "Mengubah Kondisi Secara Sengaja ('Membuat Jadi...')",
    summaryId:
      "Memakai する setelah bentuk penghubung kata sifat atau kata benda berarti pelaku SENGAJA mengubah keadaan objek ('mengecilkan suara', 'memilih jadwal besok').",
    formula: "[Kata Sifat-い → -く] / [Kata Sifat-na / KB + に] + します",
    contextHook: "Dipakai saat menyetel volume TV (音を小さくする), membersihkan kamar (部屋をきれいにする), atau memilih menu (カレーにする).",
    compareNote: {
      otherPattern: "〜く/になる vs 〜く/にする",
      differenceId: "なる = berubah dengan sendirinya / alami (部屋がきれいになった); する = diubah oleh tindakan seseorang (部屋をきれいにした).",
    },
    examples: [
      {
        segments: [
          { text: "テレビの " },
          { text: "音", reading: "おと" },
          { text: "を 小さくしてください。" },
        ],
        plainJp: "テレビの おとを ちいさくしてください。",
        romaji: "Terebi no oto o chiisaku shite kudasai.",
        indonesian: "Tolong kecilkan suara TV-nya.",
      },
      {
        segments: [
          { text: "晩", reading: "ばん" },
          { text: "ごはんは カレーに しましょう。" },
        ],
        plainJp: "ばんごはんは カレーに しましょう。",
        romaji: "Bangohan wa karee ni shimashou.",
        indonesian: "Makan malamnya mari kita pilih/putuskan kari.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kusuru",
        prompt: "Lengkapi 'Tolong bersihkan meja sebelum pulang': 'かえるまえに つくえを ____ ください。'",
        beforeBlank: "かえるまえに つくえを ",
        afterBlank: " ください。",
        options: [
          { id: "a", label: "きれいにして", isCorrect: true, explanation: "Benar! きれい (sifat-na) + にして + ください = tolong buat jadi bersih." },
          { id: "b", label: "きれいになって", isCorrect: false, explanation: "なって adalah perubahan alami (tidak bisa dipakai untuk meminta orang membersihkan objek を)." },
          { id: "c", label: "きれいくして", isCorrect: false, explanation: "きれい termasuk kata sifat-na, sehingga memakai に, bukan く." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun permintaan memperjelas tulisan:",
      indonesianHint: "Tolong tulislah hurufnya sedikit lebih besar.",
      tokens: ["じを", "もうすこし", "おおきく", "かいてください"],
      starIndex: 2,
      explanation: "おおきい → おおきく berfungsi sebagai adverbia memodifikasi kata kerja かく.",
    },
  },
  {
    id: "n4-noni-koto-nom",
    pattern: "Nominalisasi: 〜こと / 〜の",
    titleId: "Mengubah Kata Kerja Menjadi Kata Benda ('Hal / Kegiatan ...')",
    summaryId:
      "Menempelkan こと atau の setelah bentuk kamus agar kata kerja bisa menjadi subjek/objek kalimat (misal hobi, kesukaan, ahli dalam...).",
    formula: "[Kata Kerja Biasa] + こと / の + が 好き / 上手 / 下手 / 忘れた",
    contextHook: "Dipakai saat memperkenalkan hobi ('Hobiku memotret foto') atau lupa melakukan sesuatu ('Lupa mengunci pintu').",
    compareNote: {
      otherPattern: "こと vs の",
      differenceId: "Untuk Hobi (私の趣味は〜ことです) dan ことができる, WAJIB memakai こと. Untuk kata kerja indra (見る/聞く) dan 待つ/忘れる/手伝う, umumnya memakai の.",
    },
    examples: [
      {
        segments: [
          { text: "私の 趣味は " },
          { text: "料理", reading: "りょうり" },
          { text: "を 作ることです。" },
        ],
        plainJp: "わたしの しゅみは りょうりを つくることです。",
        romaji: "Watashi no shumi wa ryouri o tsukuru koto desu.",
        indonesian: "Hobi saya adalah memasak masakan.",
      },
      {
        segments: [
          { text: "メールを " },
          { text: "送", reading: "おく" },
          { text: "るのを 忘れてしまいました。" },
        ],
        plainJp: "メールを おくるのを わすれてしまいました。",
        romaji: "Meeru o okuru no o wasurete shimaimashita.",
        indonesian: "Saya lupa mengirimkan emailnya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-nom",
        prompt: "Lengkapi 'Hobi kakak adalah mendengarkan musik': 'あにの しゅみは おんがくを ____ です。'",
        beforeBlank: "あにの しゅみは おんがくを ",
        afterBlank: " です。",
        options: [
          { id: "a", label: "きくこと", isCorrect: true, explanation: "Tepat! Menyebutkan hobi dengan pola 趣味は〜ことです memakai bentuk kamus + こと." },
          { id: "b", label: "きく", isCorrect: false, explanation: "Tanpa こと, kalimat 'shumi wa kiku desu' tidak gramatikal." },
          { id: "c", label: "きいてこと", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum こと." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat melihat kejadian langsung:",
      indonesianHint: "Saya melihat anak kecil jatuh.",
      tokens: ["こどもが", "ころぶ", "のを", "みました"],
      starIndex: 2,
      explanation: "Dengan kata kerja penglihatan (みる), dipakai nominalisasi の + を.",
    },
  },
  {
    id: "n4-noni-kamo-2",
    pattern: "Kalimat Majemuk: 〜が / 〜けれど / 〜のに",
    titleId: "Menghubungkan Dua Klausa Bertentangan & Pendahuluan",
    summaryId:
      "が dan けれども tidak hanya berarti 'tetapi', melainkan sering dipakai sebagai pembuka kalimat sopan sebelum bertanya atau meminta bantuan.",
    formula: "[Kalimat] + が / けれど(も)",
    contextHook: "Sangat khas percakapan telepon dan layanan Jepang: 'すみませんが、田中さんはいらっしゃいますか' atau 'ちょっとお聞きしたいんですが...'.",
    compareNote: {
      otherPattern: "Fungsi Pembuka dari 〜が",
      differenceId: "Sering tidak bisa diterjemahkan 'tetapi' ke Indonesia — melainkan sebagai jeda penghalus sebelum mengutarakan maksud.",
    },
    examples: [
      {
        segments: [
          { text: "失礼ですが、" },
          { text: "お名前", reading: "おなまえ" },
          { text: "は 何とおっしゃいますか。" },
        ],
        plainJp: "しつれいですが、おなまえは なんと おっしゃいますか。",
        romaji: "Shitsurei desu ga, onamae wa nan to osshaimasu ka.",
        indonesian: "Maaf mengganggu, dengan siapa saya berbicara?",
      },
      {
        segments: [
          { text: "駅", reading: "えき" },
          { text: "へ 行きたいんですが、どの バスに 乗れば いいですか。" },
        ],
        plainJp: "えきへ いきたいんですが、どの バスに のれば いいですか。",
        romaji: "Eki e ikitai ndesu ga, dono basu ni noreba ii desu ka.",
        indonesian: "Saya mau ke stasiun nih, sebaiknya naik bus yang mana ya?",
      },
    ],
    quizzes: [
      {
        id: "n4q-gaopen",
        prompt: "Pilih kalimat pembuka paling natural saat bertanya jalan kepada petugas stasiun:",
        beforeBlank: "すみません、とうきょうえきへ ",
        afterBlank: "、どこで のりかえますか。",
        options: [
          { id: "a", label: "いきたいんですが", isCorrect: true, explanation: "Benar! 〜んですが adalah pembuka halus standar sebelum bertanya." },
          { id: "b", label: "いきたいのに", isCorrect: false, explanation: "のに bernada keluhan ('padahal...'), tidak cocok untuk pembuka bertanya sopan." },
          { id: "c", label: "いきたいし", isCorrect: false, explanation: "し dipakai untuk mendaftar beberapa alasan." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun pembuka sopan sebelum bertanya:",
      indonesianHint: "Permisi, ada hal yang ingin saya tanyakan...",
      tokens: ["すみませんが、", "ちょっと", "お聞きしたいことが", "あるんですが"],
      starIndex: 3,
      explanation: "ある + んです + が memberi ruang sopan untuk lawan bicara.",
    },
  },
  {
    id: "n4-ndesu",
    pattern: "〜んです / 〜のです",
    titleId: "Penjelasan Situasi & Penekanan Alasan",
    summaryId:
      "Dipakai untuk menjelaskan latar belakang/alasan suatu kondisi yang terlihat, atau menanyakan penjelasan atas situasi tertentu ('Oh, jadi begitu ya?').",
    formula: "[Kata Kerja/Sifat-i Biasa] + んです | [Kata Benda/Sifat-na] + な んです",
    contextHook: "Dipakai saat melihat teman membawa payung basah ('どうしたんですか？', '雨が降っているんです') atau menjelaskan alasan absen.",
    compareNote: {
      otherPattern: "〜から vs 〜んです",
      differenceId: "Bagaimana kalau ditanya 'Kenapa terlambat?' → '電車が遅れたんです' jauh lebih alami daripada sekadar '電車が遅れました'!",
    },
    examples: [
      {
        segments: [
          { text: "どうして " },
          { text: "遅", reading: "おく" },
          { text: "れたんですか。— バスが 来なかったんです。" },
        ],
        plainJp: "どうして おくれたんですか。— バスが こなかったんです。",
        romaji: "Doushite okureta ndesu ka. — Basu ga konakatta ndesu.",
        indonesian: "Kenapa terlambat? — Soalnya busnya tidak datang.",
      },
      {
        segments: [
          { text: "この 店は とても " },
          { text: "人気", reading: "にんき" },
          { text: "があるんです。" },
        ],
        plainJp: "この みせは とても にんきが あるんです。",
        romaji: "Kono mise wa totemo ninki ga aru ndesu.",
        indonesian: "Toko ini memang sangat populer lho.",
      },
    ],
    quizzes: [
      {
        id: "n4q-ndesu",
        prompt: "Lengkapi 'Kenapa tidak makan? — Saya sedang tidak nafsu makan / sakit perut': 'おなかが ____。'",
        beforeBlank: "おなかが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "いたいんです", isCorrect: true, explanation: "Benar! Bentuk biasa いたい + んです menjelaskan alasan kondisi sekarang." },
          { id: "b", label: "いたいなんです", isCorrect: false, explanation: "な hanya untuk kata benda dan kata sifat-na." },
          { id: "c", label: "いたくんです", isCorrect: false, explanation: "Tidak diubah ke bentuk く sebelum んです." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun pertanyaan mencari penjelasan berikut:",
      indonesianHint: "Di mana kamu membeli tas itu?",
      tokens: ["そのかばんは", "どこで", "かった", "んですか"],
      starIndex: 3,
      explanation: "かった (lampau biasa) + んですか.",
    },
  },
  {
    id: "n4-yori-nohouga",
    pattern: "A より B のほうが〜 / 〜中で 一番〜",
    titleId: "Perbandingan Lebih & Paling (N4 Review Plus)",
    summaryId:
      "Membandingkan dua kata benda maupun kata kerja ('Daripada naik bus, naik kereta lebih cepat').",
    formula: "[KK/KB A] より [KK/KB B] のほうが + [Sifat] | [Kategori] の中で 何/どれ が 一番〜",
    contextHook: "Dipakai saat memilih rute perjalanan, membandingkan musim di Jepang, atau memilih menu favorit.",
    compareNote: {
      otherPattern: "Membandingkan Dua Kata Kerja",
      differenceId: "Kata kerja bentuk kamus bisa langsung dibanding dengan のほうが dan より: 「書くより読むほうが難しい」.",
    },
    examples: [
      {
        segments: [
          { text: "バスで行くより、" },
          { text: "電車", reading: "でんしゃ" },
          { text: "で行くほうが 早いです。" },
        ],
        plainJp: "バスで いくより、でんしゃで いくほうが はやいです。",
        romaji: "Basu de iku yori, densha de iku hou ga hayai desu.",
        indonesian: "Daripada pergi naik bus, pergi naik kereta lebih cepat.",
      },
      {
        segments: [
          { text: "日本の " },
          { text: "季節", reading: "きせつ" },
          { text: "の中で、秋が 一番 好きです。" },
        ],
        plainJp: "にほんの きせつの なかで、あきが いちばん すきです。",
        romaji: "Nihon no kisetsu no naka de, aki ga ichiban suki desu.",
        indonesian: "Di antara musim-musim di Jepang, saya paling suka musim gugur.",
      },
    ],
    quizzes: [
      {
        id: "n4q-yori2",
        prompt: "Lengkapi 'Mendengar bahasa Jepang lebih mudah daripada berbicara': 'はなすより、きく ____ かんたんです。'",
        beforeBlank: "はなすより、きく ",
        afterBlank: " かんたんです。",
        options: [
          { id: "a", label: "ほうが", isCorrect: true, explanation: "Benar! Setelah kata kerja langsung diikuti ほうが (tanpa の)." },
          { id: "b", label: "からが", isCorrect: false, explanation: "Bukan pola perbandingan." },
          { id: "c", label: "ものが", isCorrect: false, explanation: "Untuk perbandingan pilihan dipakai ほうが." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun perbandingan dua aktivitas berikut:",
      indonesianHint: "Daripada tinggal di desa, tinggal di kota lebih praktis.",
      tokens: ["いなかより", "まちに", "すむほうが", "べんりです"],
      starIndex: 2,
      explanation: "すむ + ほうが setelah perbandingan より.",
    },
  },
  {
    id: "n4-ta-houga-ii",
    pattern: "〜たほうがいい / 〜ないほうがいい",
    titleId: "Saran & Nasihat ('Sebaiknya ...')",
    summaryId:
      "Memberikan saran kuat atau rekomendasi kepada lawan bicara agar melakukan atau tidak melakukan sesuatu.",
    formula: "[Bentuk-た] + ほうがいいです / [Bentuk-ない] + ほうがいいです",
    contextHook: "Dipakai saat menasihati teman yang sakit ('Sebaiknya segera pergi ke dokter' / 'Sebaiknya tidak minum es dulu').",
    compareNote: {
      otherPattern: "Saran Positif vs Negatif",
      differenceId: "Untuk saran positif WAJIB bentuk-た (行ったほうがいい); untuk saran melarang WAJIB bentuk-ない (行かないほうがいい).",
    },
    examples: [
      {
        segments: [
          { text: "熱", reading: "ねつ" },
          { text: "があるなら、今日は " },
          { text: "早", reading: "はや" },
          { text: "く " },
          { text: "寝", reading: "ね" },
          { text: "たほうが いいですよ。" },
        ],
        plainJp: "ねつが あるなら、きょうは はやく ねたほうが いいですよ。",
        romaji: "Netsu ga aru nara, kyou wa hayaku neta hou ga ii desu yo.",
        indonesian: "Kalau demam, hari ini sebaiknya kamu cepat tidur.",
      },
      {
        segments: [
          { text: "夜は 一人で " },
          { text: "歩", reading: "ある" },
          { text: "かないほうが いいです。" },
        ],
        plainJp: "よるは ひとりで あるかないほうが いいです。",
        romaji: "Yoru wa hitori de arukanai hou ga ii desu.",
        indonesian: "Malam hari sebaiknya tidak berjalan sendirian.",
      },
    ],
    quizzes: [
      {
        id: "n4q-houga",
        prompt: "Pilih saran 'Sebaiknya minum obat ini': 'この くすりを ____。'",
        beforeBlank: "この くすりを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "のんだほうが いいです", isCorrect: true, explanation: "Tepat! Saran positif memakai bentuk lampau のんだ + ほうがいいです." },
          { id: "b", label: "のんでほうが いいです", isCorrect: false, explanation: "Harus bentuk-た, bukan bentuk-て." },
          { id: "c", label: "のまないほうが いいです", isCorrect: false, explanation: "のまないほうがいい berarti sebaiknya TIDAK minum." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun nasihat keselamatan berikut:",
      indonesianHint: "Karena hujan deras, sebaiknya tidak keluar rumah.",
      tokens: ["おおあめだから、", "きょうは", "でかけないほうが", "いいですよ"],
      starIndex: 2,
      explanation: "でかけない + ほうが + いいですよ.",
    },
  },
  {
    id: "n4-to-tara-compare",
    pattern: "Pola Rangkuman Pengandaian (と / ば / たら / なら)",
    titleId: "Kapan Memilih と vs ば vs たら vs なら?",
    summaryId:
      "Ringkasan penentuan pengandaian paling krusial di JLPT N4 agar tidak tertukar di soal rumpang.",
    formula: "と (otomatis/arah) | ば (syarat logis) | たら (umum + ajakan/setelah) | なら (topik)",
    contextHook: "Saat mengerjakan JLPT N4: lihat akhir kalimat! Ada ください / ましょう? Pilih たら. Ada petunjuk jalan/tombol mesin? Pilih と.",
    compareNote: {
      otherPattern: "Pantangan Kalimat Belakang",
      differenceId: "Kalimat belakang bertipe kehendak/perintah/ajakan HANYA aman dengan たら dan なら (kecuali syarat umum dengan ば).",
    },
    examples: [
      {
        segments: [
          { text: "家に " },
          { text: "帰", reading: "かえ" },
          { text: "ったら、すぐ 手を " },
          { text: "洗", reading: "あら" },
          { text: "ってください。" },
        ],
        plainJp: "いえに かえったら、すぐ てを あらってください。",
        romaji: "Ie ni kaettara, sugu te o aratte kudasai.",
        indonesian: "Kalau sudah sampai rumah, tolong segera cuci tangan.",
      },
      {
        segments: [
          { text: "漢字が 書ければ、メールも " },
          { text: "送", reading: "おく" },
          { text: "れます。" },
        ],
        plainJp: "かんじが かければ、メールも おくれます。",
        romaji: "Kanji ga kakereba, meeru mo okuremasu.",
        indonesian: "Jika bisa menulis Kanji, email pun bisa dikirim.",
      },
    ],
    quizzes: [
      {
        id: "n4q-condmix",
        prompt: "Perhatikan bagian akhir kalimatnya (〜ましょう): '雨が ____、カフェに はいりましょう。'",
        beforeBlank: "あめが ",
        afterBlank: "、カフェに はいりましょう。",
        options: [
          { id: "a", label: "ふったら", isCorrect: true, explanation: "Benar! Ada ajakan 〜ましょう di akhir sehingga wajib memakai ふったら, bukan ふると." },
          { id: "b", label: "ふると", isCorrect: false, explanation: "〜と tidak boleh disambung dengan kalimat ajakan 〜ましょう." },
          { id: "c", label: "ふったなら", isCorrect: false, explanation: "Kondisi cuaca mendadak memakai ふったら, bukan topik なら." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun petunjuk arah dengan hasil otomatis:",
      indonesianHint: "Kalau terus menyeberang jembatan itu, ada stasiun.",
      tokens: ["あの", "はしを", "わたると", "えきが みえます"],
      starIndex: 2,
      explanation: "わたる + と menunjukkan pemandangan pasti setelah melewati jembatan.",
    },
  },
  {
    id: "n4-tame-ni-cause",
    pattern: "〜ために (Karena / Akibat)",
    titleId: "Penyebab Tak Terhindarkan ('Akibat ...')",
    summaryId:
      "Selain bermakna tujuan ('untuk'), jika di depan ために ada kejadian alam/kecelakaan/hal negatif, artinya berubah menjadi 'karena/akibat'.",
    formula: "[Kata Benda + の] / [Kata Kerja-た] / [Sifat] + ために",
    contextHook: "Sering muncul di pengumuman berita/stasiun ('Akibat angin topan, kereta berhenti beroperasi').",
    compareNote: {
      otherPattern: "〜ために (Tujuan) vs 〜ために (Akibat)",
      differenceId: "Jika diakhiri hasil yang sudah terjadi/tak terduga (電車が止まった / 試合が中止になった), maknanya adalah 'akibat'.",
    },
    examples: [
      {
        segments: [
          { text: "台風", reading: "たいふう" },
          { text: "のために、" },
          { text: "飛行機", reading: "ひこうき" },
          { text: "が 飛びませんでした。" },
        ],
        plainJp: "たいふうのために、ひこうきが とびませんでした。",
        romaji: "Taifuu no tame ni, hikouki ga tobimasen deshita.",
        indonesian: "Akibat angin topan, pesawat tidak terbang.",
      },
      {
        segments: [
          { text: "事故", reading: "じこ" },
          { text: "があったために、道が " },
          { text: "込", reading: "こ" },
          { text: "んでいます。" },
        ],
        plainJp: "じこが あったために、みちが こんでいます。",
        romaji: "Jiko ga atta tame ni, michi ga konde imasu.",
        indonesian: "Karena terjadi kecelakaan, jalanan menjadi macet.",
      },
    ],
    quizzes: [
      {
        id: "n4q-tamecause",
        prompt: "Lengkapi pengumuman resmi 'Akibat salju lebat, kereta mengalami keterlambatan': 'おおゆきの ____、でんしゃが おくれています。'",
        beforeBlank: "おおゆきの ",
        afterBlank: "、でんしゃが おくれています。",
        options: [
          { id: "a", label: "ために", isCorrect: true, explanation: "Benar! Bencana/cuaca resmi memakai KB + の + ために sebagai sebab akibat." },
          { id: "b", label: "ように", isCorrect: false, explanation: "ように bermakna tujuan/harapan, bukan akibat bencana." },
          { id: "c", label: "のに", isCorrect: false, explanation: "のに bermakna 'padahal'." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun berita penundaan acara akibat hujan:",
      indonesianHint: "Akibat hujan deras, pertandingan dibatalkan.",
      tokens: ["おおあめの", "ために、", "しあいが", "ちゅうしに なりました"],
      starIndex: 1,
      explanation: "おおあめ + の + ために.",
    },
  },
  {
    id: "n4-noni-koto-ni",
    pattern: "〜てすむ / 〜てからでないと",
    titleId: "Urutan Syarat Ketat ('Kalau Belum ..., Tidak Bisa ...')",
    summaryId:
      "Menyatakan suatu hal baru bisa dilakukan setelah syarat sebelumnya terpenuhi lebih dulu ('Harus tanya orang tua dulu baru bisa ikut').",
    formula: "[Kata Kerja Bentuk-て] + からでないと + [Bentuk Negatif / Tidak Bisa]",
    contextHook: "Dipakai saat mengambil keputusan penting atau bertransaksi ('Sebelum tanda tangan, kalau belum dibaca teliti tidak boleh tanda tangan').",
    compareNote: {
      otherPattern: "〜てから vs 〜てからでないと",
      differenceId: "〜てから cukup urutan 'setelah A, lakukan B'; ditambah でないと menegaskan B TIDAK AKAN terwujud sebelum A selesai.",
    },
    examples: [
      {
        segments: [
          { text: "よく " },
          { text: "考", reading: "かんが" },
          { text: "えてからでないと、" },
          { text: "答", reading: "こた" },
          { text: "えられません。" },
        ],
        plainJp: "よく かんがえてからでないと、こたえられません。",
        romaji: "Yoku kangaete kara de nai to, kotaeraremasen.",
        indonesian: "Kalau belum memikirkannya matang-matang, saya belum bisa menjawab.",
      },
      {
        segments: [
          { text: "家族と " },
          { text: "相談", reading: "そうだん" },
          { text: "してからでないと 決められません。" },
        ],
        plainJp: "かぞくと そうだんしてからでないと きめられません。",
        romaji: "Kazoku to soudan shite kara de nai to kimeraremasen.",
        indonesian: "Saya belum bisa memutuskan sebelum berdiskusi dengan keluarga.",
      },
    ],
    quizzes: [
      {
        id: "n4q-karadenaito",
        prompt: "Lengkapi 'Kalau belum selesai PR, tidak boleh bermain': 'しゅくだいを ____ あそんでは いけません。'",
        beforeBlank: "しゅくだいを ",
        afterBlank: " あそんでは いけません。",
        options: [
          { id: "a", label: "おわってからでないと", isCorrect: true, explanation: "Benar! 〜てからでないと diikuti larangan bermain." },
          { id: "b", label: "おわるまえに", isCorrect: false, explanation: "おわるまえに berarti sebelum selesai tidak boleh bermain (maknanya kurang tepat untuk syarat urutan selesai)." },
          { id: "c", label: "おわったばかり", isCorrect: false, explanation: "Tidak cocok sebagai syarat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun syarat sebelum memutuskan berikut:",
      indonesianHint: "Kalau belum mencoba makan, tidak tahu rasanya.",
      tokens: ["いちど", "たべて", "みないと", "わかりません"],
      starIndex: 2,
      explanation: "たべてみないと + わかりません = kalau belum mencoba tidak akan tahu.",
    },
  },
  {
    id: "n4-noni-kangaete",
    pattern: "Kata Kerja Transitif vs Intransitif (自動詞・他動詞)",
    titleId: "Pasangan Kata Kerja Otomatis vs Sengaja (開く vs 開ける)",
    summaryId:
      "Inti tata bahasa N4! Kata kerja intransitif (自動詞) memakai が dan menggambarkan kejadian alam/keadaan sendiri; transitif (他動詞) memakai を dan dilakukan pelaku sengaja.",
    formula: "[Benda] が + Intransitif (開く/閉まる/つく/消える) | [Pelaku] は [Benda] を + Transitif (開ける/閉める/つける/消す)",
    contextHook: "Contoh sehari-hari: Pintu kereta terbuka otomatis → ドアが開く (が); Saya membuka jendela → 私が窓を開ける (を).",
    compareNote: {
      otherPattern: "Hubungan dengan 〜ている vs 〜てある",
      differenceId: "窓が開いている (intransitif + ている: jendela sedang dalam keadaan terbuka) vs 窓が開けてある (transitif + てある: jendela sengaja dibuka seseorang).",
    },
    examples: [
      {
        segments: [
          { text: "電車", reading: "でんしゃ" },
          { text: "の ドアが " },
          { text: "閉", reading: "し" },
          { text: "まります。ご注意ください。" },
        ],
        plainJp: "でんしゃの ドアが しまります。ごちゅういください。",
        romaji: "Densha no doa ga shimarimasu. Gochuui kudasai.",
        indonesian: "Pintu kereta akan tertutup. Harap berhati-hati.",
      },
      {
        segments: [
          { text: "部屋", reading: "へや" },
          { text: "を 出る とき、電気を " },
          { text: "消", reading: "け" },
          { text: "してください。" },
        ],
        plainJp: "へやを でる とき、でんきを けしてください。",
        romaji: "Heya o deru toki, denki o keshite kudasai.",
        indonesian: "Saat keluar ruangan, tolong matikan lampunya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-jita",
        prompt: "Perhatikan partikelnya: 'でんきが ____ います。だれも いませんね。' (Lampu dalam keadaan mati)",
        beforeBlank: "でんきが ",
        afterBlank: " います。",
        options: [
          { id: "a", label: "きえて", isCorrect: true, explanation: "Benar! Ada partikel が (でんきが) → wajib memakai intransitif きえる (mati sendiri)." },
          { id: "b", label: "けして", isCorrect: false, explanation: "けす (mematikan) adalah kata kerja transitif yang memakai partikel を." },
          { id: "c", label: "つけて", isCorrect: false, explanation: "つける (menyalakan) adalah transitif memakai partikel を." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun pengumuman pintu lift tertutup berikut:",
      indonesianHint: "Pintu lift sudah terbuka.",
      tokens: ["エレベーターの", "ドアが", "もう", "あいています"],
      starIndex: 1,
      explanation: "Intransitif あく memakai partikel が (ドアが あいています).",
    },
  },
  {
    id: "n4-noni-naruhodo",
    pattern: "〜ば〜ほど (Semakin ... Semakin ...)",
    titleId: "Perubahan Sebanding ('Makin A, Makin B')",
    summaryId:
      "Menunjukkan bahwa semakin tinggi tingkat aksi/kondisi pertama, semakin tinggi pula akibat kedua.",
    formula: "[Kata Kerja/Sifat Bentuk-ば] + [Kata Sama Kamus] + ほど + [Hasil]",
    contextHook: "Dipakai saat memotivasi belajar ('Semakin banyak latihan, bahasa Jepang makin lancar').",
    compareNote: {
      otherPattern: "Pengulangan Kata Sebelum ほど",
      differenceId: "Pola lengkap mengulang kata yang sama: 見れば見るほど (makin dilihat makin...), 練習すればするほど (makin berlatih makin...).",
    },
    examples: [
      {
        segments: [
          { text: "日本語は " },
          { text: "勉強", reading: "べんきょう" },
          { text: "すればするほど 面白くなります。" },
        ],
        plainJp: "にほんごは べんきょうすればするほど おもしろくなります。",
        romaji: "Nihongo wa benkyou sureba suru hodo omoshiroku narimasu.",
        indonesian: "Bahasa Jepang semakin dipelajari semakin menjadi menarik.",
      },
      {
        segments: [
          { text: "駅", reading: "えき" },
          { text: "に " },
          { text: "近", reading: "ちか" },
          { text: "ければ近いほど 家賃が 高いです。" },
        ],
        plainJp: "えきに ちかければちかいほど やちんが たかいです。",
        romaji: "Eki ni chikakereba chikai hodo yachin ga takai desu.",
        indonesian: "Semakin dekat dengan stasiun, semakin mahal biaya sewanya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-bahodo",
        prompt: "Lengkapi 'Semakin banyak makan, semakin sehat': '____ なるほど げんきになります。'",
        beforeBlank: "",
        afterBlank: " げんきになります。",
        options: [
          { id: "a", label: "たべれば たべるほど", isCorrect: true, explanation: "Benar! Bentuk-ば + kamus + ほど." },
          { id: "b", label: "たべたら たべるほど", isCorrect: false, explanation: "Harus memakai bentuk-ば (たべれば), bukan たら." },
          { id: "c", label: "たべるば たべるほど", isCorrect: false, explanation: "Konjugasi Golongan 2 menjadi たべれば." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun pepatah berlatih berikut:",
      indonesianHint: "Semakin sering mendengar, semakin menjadi paham.",
      tokens: ["きけば", "きくほど", "よく", "わかります"],
      starIndex: 1,
      explanation: "きけば + きくほど = semakin mendengar semakin paham.",
    },
  },
  {
    id: "n4-ta-bakari-tokoro",
    pattern: "〜てから / 〜まえに (Kontras Urutan Waktu)",
    titleId: "Penguatan Urutan Sebelum (まえに) vs Sesudah (あとで / てから)",
    summaryId:
      "Menyempurnakan perbedaan bentuk kata kerja untuk waktu: まえに SELALU pakai bentuk kamus (sebelum pun di masa lampau!), sedangkan あとで SELALU bentuk-た.",
    formula: "[Kamus] + まえに (Sebelum) | [Bentuk-た] + あとで / [Bentuk-て] + から (Sesudah)",
    contextHook: "Jebakan klasik N4! Biar kejadiannya kemarin ('Kemarin sebelum tidur aku baca buku'), まえに TETAP pakai 寝るまえに (BUKAN 寝たまえに!).",
    compareNote: {
      otherPattern: "まえに TIDAK pernah Bentuk-た",
      differenceId: "寝るまえに本を読みました (benar) vs 寝たまえに (SALAH!).",
    },
    examples: [
      {
        segments: [
          { text: "日本", reading: "にほん" },
          { text: "へ " },
          { text: "来", reading: "く" },
          { text: "る まえに、一年 勉強しました。" },
        ],
        plainJp: "にほんへ くる まえに、いちねん べんきょうしました。",
        romaji: "Nihon e kuru mae ni, ichinen benkyou shimashita.",
        indonesian: "Sebelum datang ke Jepang, saya sudah belajar selama satu tahun.",
      },
      {
        segments: [
          { text: "シャワーを 浴びてから、朝ごはんを 食べます。" },
        ],
        plainJp: "シャワーを あびてから、あさごはんを たべます。",
        romaji: "Shawaa o abite kara, asagohan o tabemasu.",
        indonesian: "Setelah mandi shower, saya makan sarapan.",
      },
    ],
    quizzes: [
      {
        id: "n4q-maeatoremind",
        prompt: "Hati-hati bentuk waktunya! 'Kemarin sebelum tidur, saya menelepon ibu.' → 'きのう ____、ははに でんわしました。'",
        beforeBlank: "きのう ",
        afterBlank: "、ははに でんわしました。",
        options: [
          { id: "a", label: "ねる まえに", isCorrect: true, explanation: "Benar! Sebelum まえに wajib bentuk kamus ねる, meskipun kalimat belakangnya lampau (でんわしました)!" },
          { id: "b", label: "ねた まえに", isCorrect: false, explanation: "ねたまえに tidak gramatikal!" },
          { id: "c", label: "ねて まえに", isCorrect: false, explanation: "まえに tidak memakai bentuk-て." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat sebelum bepergian masa lalu:",
      indonesianHint: "Sebelum berangkat ke sekolah, saya memeriksa tas.",
      tokens: ["がっこうへ", "いく", "まえに", "かばんを しらべました"],
      starIndex: 1,
      explanation: "いく (bentuk kamus) + まえに.",
    },
  },
  {
    id: "n4-noni-koto-desu",
    pattern: "〜ていらっしゃいます / 〜ております",
    titleId: "Bentuk Keigo Dari 〜ている (Sedang Melakukan)",
    summaryId:
      "Bentuk sopan/hormat dari 〜ている: dipakai saat melayani tamu (お待ちになっていらっしゃいます) atau menjawab kabar keluarga sendiri ke atasan (兄は東京に住んでおります).",
    formula: "[Bentuk-て] + いらっしゃいます (Hormat) / おります (Rendah hati)",
    contextHook: "Wajib dikenali di soal Choukai N4 percakapan kantor dan resepsionis!",
    compareNote: {
      otherPattern: "いらっしゃいます vs おります",
      differenceId: "Guru/Tamu sedang menunggu = お待ちになっていらっしゃいます; Saya/perusahaan saya sedang bekerja = 働いております.",
    },
    examples: [
      {
        segments: [
          { text: "お客様が ロビーで お待ちになっていらっしゃいます。" },
        ],
        plainJp: "おきゃくさまが ロビーで おまちになって いらっしゃいます。",
        romaji: "Okyakusama ga robii de omachi ni natte irasshaimasu.",
        indonesian: "Tamu sedang menunggu di lobi.",
      },
      {
        segments: [
          { text: "田中は 今 外出して おります。" },
        ],
        plainJp: "たなかは いま がいしゅつして おります。",
        romaji: "Tanaka wa ima gaishutsu shite orimasu.",
        indonesian: "Tanaka (rekan sekantor kami) saat ini sedang keluar.",
      },
    ],
    quizzes: [
      {
        id: "n4q-orimasu",
        prompt: "Sebagai staf resepsionis, jawab klien tentang rekan sekantor Anda: 'さとうは ただいま かいぎに ____。'",
        beforeBlank: "さとうは ただいま かいぎに ",
        afterBlank: "。",
        options: [
          { id: "a", label: "でております", isCorrect: true, explanation: "Benar! Ketika membicarakan anggota grup/kantor sendiri ke klien luar, pakai Kenjougo 〜ております." },
          { id: "b", label: "でていらっしゃいます", isCorrect: false, explanation: "Jangan meninggikan rekan sekantor sendiri dengan Sonkeigo saat berbicara kepada tamu luar." },
          { id: "c", label: "でていますか", isCorrect: false, explanation: "Bukan kalimat tanya." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat rendah hati tempat tinggal berikut:",
      indonesianHint: "Saat ini saya tinggal di Osaka.",
      tokens: ["いま", "おおさかに", "すんで", "おります"],
      starIndex: 3,
      explanation: "すんで + おります lebih rendah hati dan sopan dari すんでいます.",
    },
  },
  {
    id: "n4-to-tara-toki",
    pattern: "〜とき (Waktu / Saat ...)",
    titleId: "Menyatakan Waktu ('Saat ...') dengan Bentuk Kamus vs Bentuk-た",
    summaryId:
      "Perbedaan nuansa penting pada 〜とき: Bentuk Kamus + とき (sebelum/dalam perjalanan menuju aksi), Bentuk-た + とき (tepat sesudah aksi selesai).",
    formula: "[Kamus / Bentuk-た / い / な+な / KB+の] + とき",
    contextHook: "Kunci beda tipis di N4: '日本へ行くときお土産を買った' (Beli di bandara sebelum terbang ke Jepang) vs '日本へ行ったときカメラを買った' (Beli setelah sampai di Jepang).",
    compareNote: {
      otherPattern: "行くとき vs 行ったとき",
      differenceId: "行くとき = SEBELUM pergi / di jalan mau ke sana. 行ったとき = SESUDAH sampai di tujuan.",
    },
    examples: [
      {
        segments: [
          { text: "日本へ " },
          { text: "行", reading: "い" },
          { text: "くとき、友だちに 会いました。" },
        ],
        plainJp: "にほんへ いくとき、ともだちに あいました。",
        romaji: "Nihon e iku toki, tomodachi ni aimashita.",
        indonesian: "Saat hendak pergi ke Jepang (di perjalanan/sebelum berangkat), saya bertemu teman.",
      },
      {
        segments: [
          { text: "暇", reading: "ひま" },
          { text: "なとき、よく 映画を 見ます。" },
        ],
        plainJp: "ひまなとき、よく えいがを みます。",
        romaji: "Hima na toki, yoku eiga o mimasu.",
        indonesian: "Saat senggang, saya sering menonton film.",
      },
    ],
    quizzes: [
      {
        id: "n4q-toki",
        prompt: "Pilih yang tepat: 'Saat tidur nanti, jangan lupa matikan lampu.' → '____、でんきを けしてください。'",
        beforeBlank: "",
        afterBlank: "、でんきを けしてください。",
        options: [
          { id: "a", label: "ねるとき", isCorrect: true, explanation: "Tepat! Karena lampu dimatikan SEBELUM tertidur, gunakan bentuk kamus ねるとき." },
          { id: "b", label: "ねたとき", isCorrect: false, explanation: "ねたとき berarti setelah tidur (sudah terlelap tidak mungkin mematikan lampu!)." },
          { id: "c", label: "ねるなとき", isCorrect: false, explanation: "Kata kerja tidak memakai な sebelum とき." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat aturan saat tidak paham:",
      indonesianHint: "Saat tidak paham artinya, tanyalah kepada guru.",
      tokens: ["いみが", "わからない", "とき、", "せんせいに きいてください"],
      starIndex: 2,
      explanation: "わからない + とき = saat tidak mengerti.",
    },
  },
  {
    id: "n4-noni-koto-yotei-wrap",
    pattern: "〜ていただけませんか / 〜させていただけませんか",
    titleId: "Puncak Kesopanan Meminta Tolong & Izin Bisnis N4",
    summaryId:
      "Menggabungkan bentuk hormat pasif/potensial untuk meminta tolong (〜ていただけませんか) atau meminta izin melakukannya sendiri (〜させていただけませんか).",
    formula: "Minta tolong: [KK-て] + いただけませんか | Minta izin: [KK-kausatif-て] + いただけませんか",
    contextHook: "Dipakai saat meminta izin cuti kerja, minta brosur gratis, atau meminta konfirmasi ulang.",
    compareNote: {
      otherPattern: "ていただけませんか vs させていただけませんか",
      differenceId: "教えていただけませんか = Tolong ANDA ajari saya. 休ませていただけませんか = Izinkan SAYA beristirahat.",
    },
    examples: [
      {
        segments: [
          { text: "もう一度 ゆっくり " },
          { text: "言", reading: "い" },
          { text: "っていただけませんか。" },
        ],
        plainJp: "もういちど ゆっくり いっていただけませんか。",
        romaji: "Mou ichido yukkuri itte itadakemasen ka.",
        indonesian: "Bisakah Anda tolong mengucapkannya sekali lagi dengan pelan?",
      },
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: " " },
          { text: "会社", reading: "かいしゃ" },
          { text: "を 休ませていただけませんか。" },
        ],
        plainJp: "あした かいしゃを やすませていただけませんか。",
        romaji: "Ashita kaisha o yasumasete itadakemasen ka.",
        indonesian: "Bolehkah saya meminta izin libur dari kantor besok?",
      },
    ],
    quizzes: [
      {
        id: "n4q-politewrap",
        prompt: "Kamu ingin meminta izin kepada dosen untuk memakai kamus di kelas: 'じしょを ____ か。'",
        beforeBlank: "せんせい、じしょを ",
        afterBlank: " か。",
        options: [
          { id: "a", label: "つかわさせていただけません", isCorrect: false, explanation: "つかう → つかわせて, bukan つかわさせて." },
          { id: "b", label: "つかわしていただけません", isCorrect: false, explanation: "Bentuk kausatif つかう adalah つかわせる → つかわせて." },
          { id: "c", label: "つかわしていただきませんか", isCorrect: false, explanation: "Hati-hati perubahan Golongan 1 dan kata kerja もらう." },
          { id: "d", label: "つかわせていただけません", isCorrect: true, explanation: "Benar! つかう (Gol.1) → kausatif-て つかわせて + いただけませんか." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun permintaan mengulang penjelasan secara sopan:",
      indonesianHint: "Bisakah Anda tolong menulisnya di sini?",
      tokens: ["ここに", "お名前を", "かいて", "いただけませんか"],
      starIndex: 2,
      explanation: "かいて + いただけませんか.",
    },
  },
];
