import { CounterModule } from "@/types/learning";

export const COUNTER_MODULES: CounterModule[] = [
  {
    id: "cnt-numbers-yen",
    title: "Angka Dasar & Harga (1–10.000 + 〜円)",
    badge: "Angka & Uang",
    summaryId:
      "Kuasai angka 1–10 sebagai pondasi, lalu gabungkan dengan puluhan (じゅう), ratusan (ひゃく), ribuan (せん), dan puluh-ribuan (まん) serta mata uang Yen (えん).",
    ruleTip:
      "Waspadai perubahan bunyi khusus di ratusan & ribuan: 300 (さんびゃく), 600 (ろっぴゃく), 800 (はっぴゃく), 3.000 (さんぜん), 8.000 (はっせん).",
    items: [
      { valueLabel: "1 · 2 · 3", japanese: "一・二・三", reading: "いち・に・さん", romaji: "ichi · ni · san" },
      { valueLabel: "4 · 5 · 6", japanese: "四・五・六", reading: "よん(し)・ご・ろく", romaji: "yon/shi · go · roku" },
      { valueLabel: "7 · 8 · 9 · 10", japanese: "七・八・九・十", reading: "なな(しち)・はち・きゅう・じゅう", romaji: "nana · hachi · kyuu · juu" },
      { valueLabel: "300 / 600 / 800", japanese: "三百・六百・八百", reading: "さんびゃく・ろっぴゃく・はっぴゃく", romaji: "sanbyaku · roppyaku · happyaku", isIrregular: true, note: "Bunyi berubah!" },
      { valueLabel: "1.000 / 3.000 / 8.000", japanese: "千・三千・八千", reading: "せん・さんぜん・はっせん", romaji: "sen · sanzen · hassen", isIrregular: true, note: "Bunyi berubah!" },
      { valueLabel: "10.000", japanese: "一万", reading: "いちまん", romaji: "ichiman", note: "Bahasa Jepang mengelompokkan tiap 4 nol (10.000 = 1万)" },
    ],
    examples: [
      { japanese: "この ペンは 三百円です。", reading: "この ペンは さんびゃくえんです。", indonesian: "Pulpen ini harganya 300 yen." },
      { japanese: "その かばんは 四千五百円です。", reading: "その かばんは よんせんごひゃくえんです。", indonesian: "Tas itu harganya 4.500 yen." },
    ],
    quizzes: [
      {
        id: "cq-1",
        mode: "read",
        promptId: "Bagaimana cara membaca harga '600円'?",
        promptJp: "600円",
        audioText: "ろっぴゃくえん",
        options: [
          {
            id: "a",
            label: "ろくひゃくえん (rokuhyakuen)",
            isCorrect: false,
            explanation: "Angka 600 mengalami perubahan bunyi khusus menjadi ろっぴゃく.",
          },
          {
            id: "b",
            label: "ろっぴゃくえん (roppyakuen)",
            isCorrect: true,
            explanation: "Benar! 6 (ろく) + 100 (ひゃく) melebur jadi ろっぴゃくえん.",
          },
          {
            id: "c",
            label: "ろっせんえん (rossenen)",
            isCorrect: false,
            explanation: "せん berarti 1.000, bukan 100.",
          },
        ],
      },
      {
        id: "cq-2",
        mode: "listen",
        promptId: "Dengarkan audio harga barang berikut. Berapa harganya?",
        audioText: "さんぜんにひゃくえん",
        options: [
          {
            id: "a",
            label: "320 yen",
            isCorrect: false,
            explanation: "さんぜん berarti 3.000, bukan 300.",
          },
          {
            id: "b",
            label: "3.200 yen",
            isCorrect: true,
            explanation: "Tepat! さんぜん (3.000) + にひゃく (200) + えん = 3.200 yen.",
          },
          {
            id: "c",
            label: "2.300 yen",
            isCorrect: false,
            explanation: "Audio menyebutkan さんぜん (3.000) di awal.",
          },
        ],
      },
      {
        id: "cq-3",
        mode: "read",
        promptId: "Berapa nilai dari '一万二千円'?",
        promptJp: "一万二千円",
        audioText: "いちまんにせんえん",
        options: [
          {
            id: "a",
            label: "1.200 yen",
            isCorrect: false,
            explanation: "1万 (ichiman) saja sudah bernilai 10.000.",
          },
          {
            id: "b",
            label: "12.000 yen",
            isCorrect: true,
            explanation: "Betul! 10.000 (いちまん) + 2.000 (にせん) = 12.000 yen.",
          },
          {
            id: "c",
            label: "102.000 yen",
            isCorrect: false,
            explanation: "100.000 adalah じゅうまん (10万).",
          },
        ],
      },
    ],
  },
  {
    id: "cnt-time",
    title: "Jam & Menit (〜時 ・ 〜分)",
    badge: "Waktu",
    summaryId:
      "Menyatakan pukul menggunakan akhiran 〜時 (じ), sedangkan menit menggunakan 〜分 yang berganti bunyi antara 'fun' dan 'pun'.",
    ruleTip:
      "Jam spesial: 4 (よじ), 7 (しちじ), 9 (くじ). Menit pakai 'pun' pada akhiran 1, 3, 4, 6, 8, 10 (contoh: いっぷん, さんぷん, ごふん, じゅっぷん).",
    items: [
      { valueLabel: "Jam 4 · 7 · 9", japanese: "四時・七時・九時", reading: "よじ・しちじ・くじ", romaji: "yoji · shichiji · kuji", isIrregular: true, note: "Bukan yonji / nanaji / kyuuji" },
      { valueLabel: "1 · 3 · 4 menit", japanese: "一分・三分・四分", reading: "いっぷん・さんぷん・よんぷん", romaji: "ippun · sanpun · yonpun", isIrregular: true },
      { valueLabel: "2 · 5 · 7 · 9 menit", japanese: "二分・五分・七分・九分", reading: "にふん・ごふん・ななふん・きゅうふん", romaji: "nifun · gofun · nanafun · kyuufun" },
      { valueLabel: "6 · 8 · 10 menit", japanese: "六分・八分・十分", reading: "ろっぷん・はっぷん・じゅっぷん", romaji: "roppun · happun · juppun", isIrregular: true },
      { valueLabel: "30 menit / setengah", japanese: "半", reading: "はん", romaji: "han", note: "Jam 7:30 = しちじはん" },
    ],
    examples: [
      { japanese: "今、九時十五分です。", reading: "いま、くじ じゅうごふんです。", indonesian: "Sekarang pukul 09.15." },
      { japanese: "会議は 四時半に 始まります。", reading: "かいぎは よじはんに はじまります。", indonesian: "Rapat dimulai pukul 04.30." },
    ],
    quizzes: [
      {
        id: "cq-4",
        mode: "read",
        promptId: "Bagaimana cara membaca '4:10' dalam bahasa Jepang?",
        promptJp: "4時10分",
        audioText: "よじ じゅっぷん",
        options: [
          {
            id: "a",
            label: "よんじ じゅうふん",
            isCorrect: false,
            explanation: "Jam 4 dibaca よじ (bukan よんじ) dan 10 menit dibaca じゅっぷん.",
          },
          {
            id: "b",
            label: "よじ じゅっぷん",
            isCorrect: true,
            explanation: "Benar! Jam 4 = よじ, 10 menit = じゅっぷん (juppun).",
          },
          {
            id: "c",
            label: "しじ じゅっぷん",
            isCorrect: false,
            explanation: "Jam 4 selalu dibaca よじ, bukan しじ.",
          },
        ],
      },
      {
        id: "cq-5",
        mode: "listen",
        promptId: "Dengarkan audio. Pukul berapa kereta akan berangkat?",
        audioText: "しちじ ごふん",
        options: [
          {
            id: "a",
            label: "07.05",
            isCorrect: true,
            explanation: "Tepat! しちじ (07.00) + ごふん (05 menit) = 07.05.",
          },
          {
            id: "b",
            label: "01.05",
            isCorrect: false,
            explanation: "Jam 1 adalah いちじ, sedangkan audio mengucapkan しちじ (jam 7).",
          },
          {
            id: "c",
            label: "07.50",
            isCorrect: false,
            explanation: "50 menit adalah ごじゅっぷん, bukan ごふん.",
          },
        ],
      },
      {
        id: "cq-6",
        mode: "read",
        promptId: "Apa cara baca yang tepat untuk durasi '30 menit' atau 'setengah jam'?",
        promptJp: "9時30分 (9時半)",
        audioText: "くじはん",
        options: [
          {
            id: "a",
            label: "きゅうじ はん",
            isCorrect: false,
            explanation: "Jam 9 tidak dibaca きゅうじ, melainkan くじ.",
          },
          {
            id: "b",
            label: "くじ はん",
            isCorrect: true,
            explanation: "Betul! Jam 9 = くじ, setengah = はん → くじはん.",
          },
          {
            id: "c",
            label: "くじ ふん",
            isCorrect: false,
            explanation: "Setengah jam memakai はん (han), bukan ふん.",
          },
        ],
      },
    ],
  },
  {
    id: "cnt-calendar",
    title: "Hari & Tanggal (〜曜日 ・ 〜日)",
    badge: "Kalender",
    summaryId:
      "Nama hari (Senin–Minggu) memakai elemen alam + 曜日 (ようび). Tanggal 1–10 dan tanggal 20 memiliki bacaan khusus gaya Jepang asli yang wajib hafal untuk JLPT!",
    ruleTip:
      "Hafalkan tanggal 1–10: tsuitachi, futsuka, mikka, yokka, itsuka, muika, nanoka, youka, kokonoka, tooka. Tanggal 14 & 24 berakhir '-yokka', tanggal 20 adalah 'hatsuka'.",
    items: [
      { valueLabel: "Senin · Selasa · Rabu", japanese: "月・火・水曜日", reading: "げつ・か・すいようび", romaji: "getsu · ka · suiyoubi" },
      { valueLabel: "Kamis · Jumat · Sabtu · Minggu", japanese: "木・金・土・日曜日", reading: "もく・きん・ど・にちようび", romaji: "moku · kin · do · nichiyoubi" },
      { valueLabel: "Tgl 1 · 2 · 3 · 4 · 5", japanese: "1日〜5日", reading: "ついたち・ふつか・みっか・よっか・いつか", romaji: "tsuitachi · futsuka · mikka · yokka · itsuka", isIrregular: true },
      { valueLabel: "Tgl 6 · 7 · 8 · 9 · 10", japanese: "6日〜10日", reading: "むいか・なのか・ようか・ここのか・とおか", romaji: "muika · nanoka · youka · kokonoka · tooka", isIrregular: true },
      { valueLabel: "Tgl 14 · 20 · 24", japanese: "14日・20日・24日", reading: "じゅうよっか・はつか・にじゅうよっか", romaji: "juuyokka · hatsuka · nijuuyokka", isIrregular: true, note: "Sering jadi jebakan Choukai!" },
    ],
    examples: [
      { japanese: "誕生日は 五月五日です。", reading: "たんじょうびは ごがつ いつかです。", indonesian: "Ulang tahun saya tanggal 5 Mei." },
      { japanese: "毎週 水曜日に 日本語を 習います。", reading: "まいしゅう すいようびに にほんごを ならいます。", indonesian: "Setiap hari Rabu saya belajar bahasa Jepang." },
    ],
    quizzes: [
      {
        id: "cq-7",
        mode: "listen",
        promptId: "Dengarkan audio tanggal berikut. Tanggal berapakah yang disebut?",
        audioText: "みっか",
        options: [
          {
            id: "a",
            label: "Tanggal 3 (みっか)",
            isCorrect: true,
            explanation: "Tepat! ついたち (1), ふつか (2), みっか (3).",
          },
          {
            id: "b",
            label: "Tanggal 4 (よっか)",
            isCorrect: false,
            explanation: "Tanggal 4 adalah よっか (yokka).",
          },
          {
            id: "c",
            label: "Tanggal 6 (むいか)",
            isCorrect: false,
            explanation: "Tanggal 6 adalah むいか (muika).",
          },
        ],
      },
      {
        id: "cq-8",
        mode: "read",
        promptId: "Bagaimana cara membaca '20日' (Tanggal 20)?",
        promptJp: "今月の 20日",
        audioText: "はつか",
        options: [
          {
            id: "a",
            label: "にじゅうにち (nijuunichi)",
            isCorrect: false,
            explanation: "Tanggal 20 tidak memakai にじゅうにち, ada kata khususnya sendiri.",
          },
          {
            id: "b",
            label: "はつか (hatsuka)",
            isCorrect: true,
            explanation: "Benar! Tanggal 20 selalu dibaca はつか (hatsuka).",
          },
          {
            id: "c",
            label: "ふつか (futsuka)",
            isCorrect: false,
            explanation: "ふつか adalah tanggal 2, bukan tanggal 20.",
          },
        ],
      },
      {
        id: "cq-9",
        mode: "read",
        promptId: "Hari apakah '木曜日'?",
        promptJp: "木曜日",
        audioText: "もくようび",
        options: [
          {
            id: "a",
            label: "Hari Selasa (火曜日)",
            isCorrect: false,
            explanation: "火 (api) = Selasa (かようび).",
          },
          {
            id: "b",
            label: "Hari Kamis (もくようび)",
            isCorrect: true,
            explanation: "Tepat! 木 (pohon/kayu) + 曜日 = もくようび (Kamis).",
          },
          {
            id: "c",
            label: "Hari Jumat (金曜日)",
            isCorrect: false,
            explanation: "金 (emas/logam) = Jumat (きんようび).",
          },
        ],
      },
    ],
  },
  {
    id: "cnt-objects",
    title: "Kata Bantu Bilangan (〜つ ・ 〜人 ・ 〜枚 ・ 〜本)",
    badge: "Counters",
    summaryId:
      "Dalam bahasa Jepang, menghitung benda memakai akhiran sesuai bentuk bendanya: benda umum (〜つ), orang (〜人), benda tipis (〜枚), dan benda panjang (〜本).",
    ruleTip:
      "Hati-hati untuk 1 & 2 orang: ひとり (1 orang) dan ふたり (2 orang), baru mulai 3 orang pakai angka biasa (さんにん, よにん). Untuk 〜本, angka 1, 3, 6, 8, 10 berubah bunyi!",
    items: [
      { valueLabel: "Benda umum (1–4)", japanese: "一つ・二つ・三つ・四つ", reading: "ひとつ・ふたつ・みっつ・よっつ", romaji: "hitotsu · futatsu · mittsu · yottsu", note: "Dipakai saat memesan makanan / menghitung buah" },
      { valueLabel: "Orang (1–4)", japanese: "一人・二人・三人・四人", reading: "ひとり・ふたり・さんにん・よにん", romaji: "hitori · futari · sannin · yonin", isIrregular: true },
      { valueLabel: "Benda tipis (〜枚)", japanese: "一枚・二枚・三枚", reading: "いちまい・にまい・さんまい", romaji: "ichimai · nimai · sanmai", note: "Kertas, tiket, piring, baju" },
      { valueLabel: "Benda panjang (〜本)", japanese: "一本・二本・三本・六本", reading: "いっぽん・にほん・さんぼん・ろっぽん", romaji: "ippon · nihon · sanbon · roppon", isIrregular: true, note: "Pulpen, botol, payung, pohon" },
    ],
    examples: [
      { japanese: "コーヒーを 二つ ください。", reading: "コーヒーを ふたつ ください。", indonesian: "Tolong berikan dua kopi." },
      { japanese: "切符を 三枚 買いました。", reading: "きっぷを さんまい かいました。", indonesian: "Saya membeli tiga lembar tiket." },
    ],
    quizzes: [
      {
        id: "cq-10",
        mode: "read",
        promptId: "Saat masuk restoran berdua dengan teman, kamu berkata:",
        promptJp: "「____ です。」 (Kami berdua)",
        audioText: "ふたりです",
        options: [
          {
            id: "a",
            label: "ににん (ninin)",
            isCorrect: false,
            explanation: "Untuk 2 orang tidak pernah memakai ににん.",
          },
          {
            id: "b",
            label: "ふたり (futari)",
            isCorrect: true,
            explanation: "Tepat! 1 orang = ひとり, 2 orang = ふたり.",
          },
          {
            id: "c",
            label: "ふたつ (futatsu)",
            isCorrect: false,
            explanation: "ふたつ dipakai untuk 2 buah benda, bukan 2 orang.",
          },
        ],
      },
      {
        id: "cq-11",
        mode: "read",
        promptId: "Counter manakah yang tepat untuk menghitung '3 batang pulpen'?",
        promptJp: "ペンが ____ あります。",
        audioText: "ペンが さんぼん あります",
        options: [
          {
            id: "a",
            label: "さんまい (sanmai)",
            isCorrect: false,
            explanation: "〜まい hanya untuk benda tipis datar (kertas, piring, baju).",
          },
          {
            id: "b",
            label: "さんぼん (sanbon)",
            isCorrect: true,
            explanation: "Benar! Pulpen berbentuk silinder panjang → pakai 〜本, dan angka 3 dibaca さんぼん.",
          },
          {
            id: "c",
            label: "さんにん (sannin)",
            isCorrect: false,
            explanation: "〜にん dipakai untuk menghitung orang.",
          },
        ],
      },
      {
        id: "cq-12",
        mode: "listen",
        promptId: "Dengarkan audio pesanan di kedai. Berapa buah yang dipesan?",
        audioText: "りんごを よっつ ください",
        options: [
          {
            id: "a",
            label: "3 buah apel",
            isCorrect: false,
            explanation: "3 buah adalah みっつ (mittsu).",
          },
          {
            id: "b",
            label: "4 buah apel",
            isCorrect: true,
            explanation: "Tepat! よっつ (yottsu) berarti 4 buah.",
          },
          {
            id: "c",
            label: "8 buah apel",
            isCorrect: false,
            explanation: "8 buah adalah やっつ (yattsu).",
          },
        ],
      },
    ],
  },
];
