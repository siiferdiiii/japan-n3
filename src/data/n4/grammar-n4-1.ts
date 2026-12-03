import { GrammarN5Lesson } from "@/types/learning";

export const GRAMMAR_N4_PART_1: GrammarN5Lesson[] = [
  {
    id: "n4-temiru",
    pattern: "〜てみる",
    titleId: "Mencoba Melakukan Sesuatu",
    summaryId:
      "Digunakan saat ingin mencoba suatu pengalaman atau menguji sesuatu untuk melihat hasilnya ('coba ...').",
    formula: "[Kata Kerja Bentuk-て] + みます / みる",
    contextHook: "Dipakai saat ingin mencoba makanan baru, mencoba pakaian di toko, atau mengetes suatu cara.",
    compareNote: {
      otherPattern: "〜てみる vs みる",
      differenceId: "みる sendiri berarti 'melihat', tetapi setelah bentuk-て (〜てみる) artinya menjadi 'mencoba melakukan ...'.",
    },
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
          { id: "a", label: "はいてみます", isCorrect: true, explanation: "Tepat! はきます → はいて + みます (coba memakai)." },
          { id: "b", label: "はくみます", isCorrect: false, explanation: "Sebelum みます harus memakai bentuk-て, bukan bentuk kamus." },
          { id: "c", label: "はきましたみます", isCorrect: false, explanation: "Bentuk lampau tidak digabung langsung dengan みます." },
        ],
      },
      {
        id: "n4q-1b",
        prompt: "Lengkapi kalimat 'Saya sudah mencoba makan sushi': 'おすしを ____。'",
        beforeBlank: "おすしを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "たべてみました", isCorrect: true, explanation: "Tepat! たべて + みました = sudah mencoba makan." },
          { id: "b", label: "たべみました", isCorrect: false, explanation: "Harus memakai bentuk-て (たべて), bukan akar たべ." },
          { id: "c", label: "たべるみます", isCorrect: false, explanation: "Tidak memakai bentuk kamus sebelum みる." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saya ingin mencoba berbicara bahasa Jepang':",
      indonesianHint: "Saya ingin mencoba berbicara bahasa Jepang.",
      tokens: ["にほんごを", "はなして", "みたい", "です"],
      starIndex: 1,
      explanation: "はなす → bentuk-て (はなして) + みたい + です.",
    },
  },
  {
    id: "n4-teoku",
    pattern: "〜ておく",
    titleId: "Melakukan Sebagai Persiapan Sebelumnya",
    summaryId:
      "Menyatakan melakukan suatu tindakan terlebih dahulu sebagai persiapan sebelum acara/kejadian berikutnya.",
    formula: "[Kata Kerja Bentuk-て] + おきます / おく (kasual: とく)",
    contextHook: "Dipakai saat memesan tiket sebelum liburan, menyiapkan materi sebelum rapat, atau mendinginkan minuman.",
    compareNote: {
      otherPattern: "〜ておく vs 〜てある",
      differenceId: "〜ておく fokus pada tindakan persiapan oleh pelaku ('menyiapkan lebih dulu'); 〜てある fokus pada hasil keadaan benda yang sudah tertata.",
    },
    examples: [
      {
        segments: [
          { text: "旅行", reading: "りょこう" },
          { text: "の まえに ホテルを " },
          { text: "予約", reading: "よやく" },
          { text: "しておきます。" },
        ],
        plainJp: "りょこうの まえに ホテルを よやくしておきます。",
        romaji: "Ryokou no mae ni hoteru o yoyaku shite okimasu.",
        indonesian: "Sebelum wisata saya memesan hotel terlebih dahulu.",
      },
      {
        segments: [
          { text: "会議", reading: "かいぎ" },
          { text: "の " },
          { text: "資料", reading: "しりょう" },
          { text: "を コピーしておきました。" },
        ],
        plainJp: "かいぎの しりょうを コピーしておきました。",
        romaji: "Kaigi no shiryou o kopii shite okimashita.",
        indonesian: "Saya sudah memfotokopi bahan rapat sebelumnya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-oku",
        prompt: "Lengkapi 'Tolong siapkan dokumen terlebih dahulu sebelum rapat':",
        beforeBlank: "かいぎの まえに しりょうを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "じゅんびしておいてください", isCorrect: true, explanation: "Benar! 〜ておいてください = tolong lakukan lebih dulu sebagai persiapan." },
          { id: "b", label: "じゅんびしてあってください", isCorrect: false, explanation: "〜てある tidak bisa dipakai untuk meminta orang bertindak dengan ください." },
          { id: "c", label: "じゅんびしてみてあります", isCorrect: false, explanation: "Kombinasi tata bahasa ini tidak tepat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat persiapan makan malam berikut:",
      indonesianHint: "Saya membeli bahan makanan sebelumnya.",
      tokens: ["ばんごはんの", "ざいりょうを", "かって", "おきます"],
      starIndex: 2,
      explanation: "かう → bentuk-て (かって) + おきます.",
    },
  },
  {
    id: "n4-tearu",
    pattern: "〜てある",
    titleId: "Keadaan Hasil Tindakan Seseorang",
    summaryId:
      "Menunjukkan kondisi saat ini sebagai hasil tindakan sengaja seseorang di masa lalu. Biasanya memakai kata kerja transitif dengan partikel が.",
    formula: "[Objek] + が + [Kata Kerja Transitif Bentuk-て] + あります",
    contextHook: "Dipakai saat melihat jendela sudah terbuka (dibuka seseorang), nama tertulis di papan, atau meja sudah tertata.",
    compareNote: {
      otherPattern: "〜てある vs 〜ている",
      differenceId: "〜てある memakai kata kerja transitif + objek が dan menekankan bahwa seseorang sengaja membuatnya begitu (dengan tujuan).",
    },
    examples: [
      {
        segments: [
          { text: "机", reading: "つくえ" },
          { text: "の 上に " },
          { text: "花", reading: "はな" },
          { text: "が 飾ってあります。" },
        ],
        plainJp: "つくえの うえに はなが かざってあります。",
        romaji: "Tsukue no ue ni hana ga kazatte arimasu.",
        indonesian: "Di atas meja sudah dihiasi bunga.",
      },
      {
        segments: [
          { text: "黒板", reading: "こくばん" },
          { text: "に " },
          { text: "名前", reading: "なまえ" },
          { text: "が " },
          { text: "書", reading: "か" },
          { text: "いてあります。" },
        ],
        plainJp: "こくばんに なまえが かいてあります。",
        romaji: "Kokuban ni namae ga kaite arimasu.",
        indonesian: "Nama sudah tertulis di papan tulis.",
      },
    ],
    quizzes: [
      {
        id: "n4q-aru",
        prompt: "Lengkapi: 'Di kulkas sudah dingin tersedia bir' → 'れいぞうこに ビールが ____。'",
        beforeBlank: "れいぞうこに ビールが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ひやしてあります", isCorrect: true, explanation: "Benar! ひやす (mendinginkan, transitif) + てあります + objek ビールが." },
          { id: "b", label: "ひやしておきます", isCorrect: false, explanation: "Partikelnya ビールが (bukan を) sehingga mendeskripsikan keadaan yang sudah ada (〜てあります)." },
          { id: "c", label: "ひやしてみます", isCorrect: false, explanation: "〜てみる berarti mencoba mendinginkan, bukan keadaan tersedia." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat keadaan kalender berikut:",
      indonesianHint: "Di dinding tergantung kalender.",
      tokens: ["かべに", "カレンダーが", "かけて", "あります"],
      starIndex: 1,
      explanation: "Subjek/objek benda ditandai が sebelum bentuk-て + あります.",
    },
  },
  {
    id: "n4-teshimau",
    pattern: "〜てしまう",
    titleId: "Selesai Tuntas / Penyesalan Tak Sengaja",
    summaryId:
      "Memiliki 2 makna: (1) menyelesaikan sesuatu sampai tuntas seluruhnya, atau (2) penyesalan karena hal tak diinginkan terlanjur terjadi.",
    formula: "[Kata Kerja Bentuk-て] + しまいます (kasual: ちゃう / じゃう)",
    contextHook: "Dipakai saat buku sudah habis dibaca seluruhnya, atau dompet tertinggal di kereta (terlanjur).",
    compareNote: {
      otherPattern: "〜てしまう (tuntas) vs (penyesalan)",
      differenceId: "Konteks kalimat membedakan: dengan 全部 (semua) berarti selesai tuntas; dengan 忘れる/落とす/間違える berarti rasa menyesal ('wah, terlanjur...').",
    },
    examples: [
      {
        segments: [
          { text: "電車", reading: "でんしゃ" },
          { text: "の 中に " },
          { text: "傘", reading: "かさ" },
          { text: "を " },
          { text: "忘", reading: "わす" },
          { text: "れてしまいました。" },
        ],
        plainJp: "でんしゃの なかに かさを わすれてしまいました。",
        romaji: "Densha no naka ni kasa o wasurete shimaimashita.",
        indonesian: "Payung saya terlanjur tertinggal di dalam kereta (sayang sekali).",
      },
      {
        segments: [
          { text: "宿題", reading: "しゅくだい" },
          { text: "を " },
          { text: "全部", reading: "ぜんぶ" },
          { text: " やってしまいました。" },
        ],
        plainJp: "しゅくだいを ぜんぶ やってしまいました。",
        romaji: "Shukudai o zenbu yatte shimaimashita.",
        indonesian: "Saya sudah menyelesaikan seluruh PR sampai tuntas.",
      },
    ],
    quizzes: [
      {
        id: "n4q-shimau",
        prompt: "Pilih ungkapan 'Wah, saya lupa membawa dompet!':",
        beforeBlank: "あっ、さいふを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "わすれてしまいました", isCorrect: true, explanation: "Benar! Bentuk-て + しまいました mengekspresikan penyesalan." },
          { id: "b", label: "わすれてみました", isCorrect: false, explanation: "〜てみる berarti mencoba melupakan (janggal di konteks ini)." },
          { id: "c", label: "わすれておきました", isCorrect: false, explanation: "〜ておく berarti sengaja melupakan sebagai persiapan (tidak masuk akal)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Kue itu terlanjur kumakan habis semua':",
      indonesianHint: "Kuenya sudah kumakan habis semua.",
      tokens: ["ケーキを", "ぜんぶ", "たべて", "しまいました"],
      starIndex: 2,
      explanation: "たべて + しまいました menekankan tuntas habis.",
    },
  },
  {
    id: "n4-tekuru-teiku",
    pattern: "〜てくる / 〜ていく",
    titleId: "Perubahan & Arah Pergerakan Waktu/Ruang",
    summaryId:
      "〜てくる: perubahan/aksi mendekati pembicara atau berlangsung sampai sekarang. 〜ていく: perubahan/aksi menjauh atau berlanjut ke masa depan.",
    formula: "[Kata Kerja Bentuk-て] + きます / いきます",
    contextHook: "Dipakai saat cuaca mulai hangat (暖かくなってきた), pergi membeli sesuatu lalu kembali (買ってくる), atau terus berjuang ke depan (頑張っていく).",
    compareNote: {
      otherPattern: "〜てくる vs 〜ていく",
      differenceId: "くる = arah mendekat ke saat ini / sudut pandang pembicara; いく = arah menjauh ke masa depan.",
    },
    examples: [
      {
        segments: [
          { text: "だんだん " },
          { text: "寒", reading: "さむ" },
          { text: "くなってきましたね。" },
        ],
        plainJp: "だんだん さむくなってきましたね。",
        romaji: "Dandan samuku natte kimashita ne.",
        indonesian: "Lama-lama cuacanya mulai terasa dingin ya.",
      },
      {
        segments: [
          { text: "これから 日本語を " },
          { text: "続", reading: "つづ" },
          { text: "けていきます。" },
        ],
        plainJp: "これから にほんごを つづけていきます。",
        romaji: "Korekara nihongo o tsuzukete ikimasu.",
        indonesian: "Mulai sekarang saya akan terus melanjutkan belajar bahasa Jepang.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kuruiku",
        prompt: "Lengkapi 'Sebentar saya pergi beli minuman lalu balik ke sini':",
        beforeBlank: "ちょっと のみものを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "かってきます", isCorrect: true, explanation: "Tepat! 買ってくる = pergi membeli lalu kembali ke tempat semula." },
          { id: "b", label: "かってあります", isCorrect: false, explanation: "〜てある tidak bermakna pergi dan kembali." },
          { id: "c", label: "かいながら", isCorrect: false, explanation: "〜ながら berarti sambil melakukan dua hal bersamaan." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Langit mulai menjadi gelap':",
      indonesianHint: "Sudah mulai menjadi gelap.",
      tokens: ["そらが", "だんだん", "くらく", "なってきました"],
      starIndex: 2,
      explanation: "くらい → くらく + なってきました (mulai berubah hingga sekarang).",
    },
  },
  {
    id: "n4-nagara",
    pattern: "〜ながら",
    titleId: "Sambil Melakukan Dua Hal Bersamaan",
    summaryId:
      "Menyatakan satu subjek melakukan dua aktivitas secara bersamaan. Aksi kedua adalah aksi utama.",
    formula: "[Akar Kata Kerja ます] + ながら + [Kata Kerja Utama]",
    contextHook: "Dipakai saat makan sambil menonton TV, belajar sambil dengar musik, atau bekerja part-time sambil kuliah.",
    compareNote: {
      otherPattern: "〜ながら vs 〜間に",
      differenceId: "〜ながら untuk 1 subjek yang aktif melakukan 2 aksi sekaligus; 〜間に bisa untuk 2 subjek berbeda atau saat kejadian lain menyela.",
    },
    examples: [
      {
        segments: [
          { text: "音楽", reading: "おんがく" },
          { text: "を " },
          { text: "聞", reading: "き" },
          { text: "きながら、" },
          { text: "勉強", reading: "べんきょう" },
          { text: "します。" },
        ],
        plainJp: "おんがくを ききながら、べんきょうします。",
        romaji: "Ongaku o kikinagara, benkyou shimasu.",
        indonesian: "Saya belajar sambil mendengarkan musik.",
      },
      {
        segments: [
          { text: "コーヒーを " },
          { text: "飲", reading: "の" },
          { text: "みながら、" },
          { text: "話", reading: "はな" },
          { text: "しましょう。" },
        ],
        plainJp: "コーヒーを のみながら、はなしましょう。",
        romaji: "Koohii o nominagara, hanashimashou.",
        indonesian: "Mari mengobrol sambil minum kopi.",
      },
    ],
    quizzes: [
      {
        id: "n4q-nagara",
        prompt: "Pilih bentuk sambung yang tepat: 'Berjalan sambil melihat HP itu berbahaya.'",
        beforeBlank: "スマホを ",
        afterBlank: " あるくのは あぶないです。",
        options: [
          { id: "a", label: "みながら", isCorrect: true, explanation: "Tepat! み(ます) → みながら = sambil melihat." },
          { id: "b", label: "みてながら", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum ながら, melainkan akar kata kerja ます." },
          { id: "c", label: "みるながら", isCorrect: false, explanation: "Bentuk kamus tidak digunakan sebelum ながら." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Ayah makan sambil membaca koran':",
      indonesianHint: "Ayah sarapan sambil membaca koran.",
      tokens: ["ちちは", "しんぶんを", "よみながら", "あさごはんを たべます"],
      starIndex: 2,
      explanation: "よみ(ます) + ながら mendahului aksi utama たべます.",
    },
  },
  {
    id: "n4-bakari",
    pattern: "〜てばかりいる",
    titleId: "Melulu / Terus-menerus Melakukan Hal Sama",
    summaryId:
      "Menyatakan seseorang terus melakukan hal yang sama berulang kali (sering bernada keluhan atau kritik ringan).",
    formula: "[Kata Kerja Bentuk-て] + ばかりいます / [Kata Benda] + ばかり",
    contextHook: "Dipakai saat menegur adik yang main game melulu, atau mengeluh cuaca hujan terus minggu ini.",
    compareNote: {
      otherPattern: "〜てばかりいる vs 〜たばかり",
      differenceId: "Bentuk-て + ばかりいる = melulu berulang-ulang; Bentuk-た + ばかり = baru saja selesai terjadi.",
    },
    examples: [
      {
        segments: [
          { text: "弟", reading: "おとうと" },
          { text: "は ゲームをしてばかりいます。" },
        ],
        plainJp: "おとうとは ゲームをしてばかりいます。",
        romaji: "Otouto wa geemu o shite bakari imasu.",
        indonesian: "Adik laki-laki saya main game melulu.",
      },
      {
        segments: [
          { text: "甘い " },
          { text: "物", reading: "もの" },
          { text: "ばかり " },
          { text: "食", reading: "た" },
          { text: "べてはいけません。" },
        ],
        plainJp: "あまい ものばかり たべてはいけません。",
        romaji: "Amai mono bakari tabete wa ikemasen.",
        indonesian: "Tidak boleh makan makanan manis melulu.",
      },
    ],
    quizzes: [
      {
        id: "n4q-bakari",
        prompt: "Lengkapi 'Belakangan ini hujan turun terus-menerus':",
        beforeBlank: "さいきん あめが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ふってばかりいます", isCorrect: true, explanation: "Benar! ふって + ばかりいます = turun hujan melulu." },
          { id: "b", label: "ふったばかりいます", isCorrect: false, explanation: "〜たばかり bermakna 'baru saja', dan tidak dirangkai dengan います." },
          { id: "c", label: "ふりながらいます", isCorrect: false, explanation: "Bukan pola yang tepat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Kakak saya tidur melulu di hari Minggu':",
      indonesianHint: "Kakak tidur melulu di hari Minggu.",
      tokens: ["あには", "にちようびに", "ねて", "ばかりいます"],
      starIndex: 2,
      explanation: "ねる → ねて + ばかりいます.",
    },
  },
  {
    id: "n4-sugiru",
    pattern: "〜すぎる",
    titleId: "Terlalu / Berlebihan",
    summaryId:
      "Menyatakan jumlah, tingkat, atau sifat melebihi batas wajar ('terlalu ...').",
    formula: "[Akar Kata Kerja ます / Akar Kata Sifat い(tanpa い) / な] + すぎます",
    contextHook: "Dipakai saat makan kekenyangan (食べすぎた), kopi terlalu panas (熱すぎる), atau soal terlalu sulit (難しすぎる).",
    compareNote: {
      otherPattern: "いい → よすぎる",
      differenceId: "Hati-hati pengecualian: いい menjadi よすぎる, dan ない menjadi なさすぎる.",
    },
    examples: [
      {
        segments: [
          { text: "昨日", reading: "きのう" },
          { text: "は お酒を " },
          { text: "飲", reading: "の" },
          { text: "みすぎました。" },
        ],
        plainJp: "きのうは おさけを のみすぎました。",
        romaji: "Kinou wa osake o nomisugimashita.",
        indonesian: "Kemarin saya minum alkohol terlalu banyak.",
      },
      {
        segments: [
          { text: "この カバンは " },
          { text: "高", reading: "たか" },
          { text: "すぎます。" },
        ],
        plainJp: "この カバンは たかすぎます。",
        romaji: "Kono kaban wa takasugimasu.",
        indonesian: "Tas ini terlalu mahal.",
      },
    ],
    quizzes: [
      {
        id: "n4q-sugiru",
        prompt: "Pilih bentuk yang benar untuk 'Ruangan ini terlalu sempit':",
        beforeBlank: "この へやは ",
        afterBlank: "。",
        options: [
          { id: "a", label: "せますぎます", isCorrect: true, explanation: "Tepat! せまい buang い → せま + すぎます." },
          { id: "b", label: "せまいすぎます", isCorrect: false, explanation: "Huruf い pada kata sifat-i harus dibuang sebelum すぎます." },
          { id: "c", label: "せまくてすぎます", isCorrect: false, explanation: "Tidak memakai bentuk-て pada kata sifat." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Karena bekerja berlebihan, badan terasa lelah':",
      indonesianHint: "Karena terlalu banyak bekerja, saya capek.",
      tokens: ["はたらきすぎて、", "からだが", "とても", "つかれました"],
      starIndex: 0,
      explanation: "はたらき(ます) + すぎて menandakan sebab akibat terlalu lelah.",
    },
  },
  {
    id: "n4-yasui-nikui",
    pattern: "〜やすい / 〜にくい",
    titleId: "Mudah untuk ... / Sulit untuk ...",
    summaryId:
      "Menilai kemudahan atau kesulitan melakukan suatu aksi pada suatu benda atau kondisi. Hasilnya berfungsi seperti kata sifat-i.",
    formula: "[Akar Kata Kerja ます] + やすい (mudah) / にくい (sulit)",
    contextHook: "Dipakai saat memuji pulpen enak dipakai menulis (書きやすい) atau jalan licin susah dilalui (歩きにくい).",
    compareNote: {
      otherPattern: "〜やすい/にくい vs 簡単/難しい",
      differenceId: "簡単/難しい menilai tingkat kerumitan umum; 〜やすい/にくい menilai kecenderungan/kenyamanan suatu kata kerja (mudah pecah, mudah dipahami).",
    },
    examples: [
      {
        segments: [
          { text: "この ペンは とても " },
          { text: "書", reading: "か" },
          { text: "きやすいです。" },
        ],
        plainJp: "この ペンは とても かきやすいです。",
        romaji: "Kono pen wa totemo kakiyasui desu.",
        indonesian: "Pulpen ini sangat mudah/enak dipakai menulis.",
      },
      {
        segments: [
          { text: "先生の " },
          { text: "説明", reading: "せつめい" },
          { text: "は " },
          { text: "分", reading: "わ" },
          { text: "かりやすいですが、漢字は " },
          { text: "覚", reading: "おぼ" },
          { text: "えにくいです。" },
        ],
        plainJp: "せんせいの せつめいは わかりやすいですが、かんじは おぼえにくいです。",
        romaji: "Sensei no setsumei wa wakariyasui desu ga, kanji wa oboenikui desu.",
        indonesian: "Penjelasan guru mudah dipahami, tetapi kanji sulit dihafal.",
      },
    ],
    quizzes: [
      {
        id: "n4q-yasuinikui",
        prompt: "Lengkapi 'Karena hurufnya kecil, jadi susah dibaca': 'じが ちいさくて、____。'",
        beforeBlank: "じが ちいさくて、",
        afterBlank: "。",
        options: [
          { id: "a", label: "よみにくいです", isCorrect: true, explanation: "Benar! よみ(ます) + にくいです = susah dibaca." },
          { id: "b", label: "よみやすいです", isCorrect: false, explanation: "よみやすい berarti mudah dibaca (berlawanan dengan konteks huruf kecil)." },
          { id: "c", label: "よむにくいです", isCorrect: false, explanation: "Harus memakai akar kata kerja ます (よみ), bukan kamus." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Sepatu ini sangat nyaman/mudah dipakai berjalan':",
      indonesianHint: "Sepatu ini mudah dipakai berjalan.",
      tokens: ["この", "くつは", "とても", "あるきやすいです"],
      starIndex: 3,
      explanation: "あるき(ます) + やすいです di akhir kalimat.",
    },
  },
  {
    id: "n4-tehoshii",
    pattern: "〜てほしい",
    titleId: "Ingin Orang Lain Melakukan Sesuatu",
    summaryId:
      "Menyatakan keinginan pembicara agar orang lain melakukan (atau tidak melakukan) suatu tindakan.",
    formula: "[Orang] に + [Kata Kerja Bentuk-て] + ほしい / [Bentuk-ない] + でほしい",
    contextHook: "Dipakai saat berharap teman datang tepat waktu atau tidak lupa janjinya.",
    compareNote: {
      otherPattern: "〜たい vs 〜てほしい",
      differenceId: "〜たい = keinginan untuk diri sendiri melakukan; 〜てほしい = keinginan agar ORANG LAIN yang melakukan.",
    },
    examples: [
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: "は " },
          { text: "早", reading: "はや" },
          { text: "く " },
          { text: "来", reading: "き" },
          { text: "てほしいです。" },
        ],
        plainJp: "あしたは はやく きてほしいです。",
        romaji: "Ashita wa hayaku kite hoshii desu.",
        indonesian: "Saya ingin (kamu) datang lebih awal besok.",
      },
      {
        segments: [
          { text: "約束", reading: "やくそく" },
          { text: "を " },
          { text: "忘", reading: "わす" },
          { text: "れないでほしいです。" },
        ],
        plainJp: "やくそくを わすれないでほしいです。",
        romaji: "Yakusoku o wasurenaide hoshii desu.",
        indonesian: "Saya harap kamu tidak melupakan janji kita.",
      },
    ],
    quizzes: [
      {
        id: "n4q-tehoshii",
        prompt: "Lengkapi 'Saya ingin adik membantu pekerjaan rumah': 'おとうとに てつだって ____。'",
        beforeBlank: "おとうとに ",
        afterBlank: "。",
        options: [
          { id: "a", label: "てつだってほしいです", isCorrect: true, explanation: "Benar! Bentuk-て + ほしいです." },
          { id: "b", label: "てつだいたいです", isCorrect: false, explanation: "〜たい berarti saya sendiri yang ingin membantu." },
          { id: "c", label: "てつだうほしいです", isCorrect: false, explanation: "Harus memakai bentuk-て sebelum ほしい." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Saya ingin Anda bicara lebih pelan':",
      indonesianHint: "Saya ingin kamu berbicara lebih pelan.",
      tokens: ["もうすこし", "ゆっくり", "はなして", "ほしいです"],
      starIndex: 2,
      explanation: "はなして (bentuk-て) + ほしいです.",
    },
  },
  {
    id: "n4-younisuru",
    pattern: "〜ようにする",
    titleId: "Berusaha Membiasakan Diri",
    summaryId:
      "Menyatakan usaha sadar pembicara agar suatu kebiasaan atau kondisi terwujud secara konsisten.",
    formula: "[Kata Kerja Bentuk Kamus / Bentuk-ない] + ようにしています",
    contextHook: "Dipakai saat bercerita target sehat (berusaha makan sayur setiap hari, tidak minum kopi malam hari).",
    compareNote: {
      otherPattern: "〜ようにする vs 〜ことにする",
      differenceId: "〜ことにする adalah keputusan sekali pilih ('memutuskan'); 〜ようにする menekankan usaha berkelanjutan/pembiasaan bertahap.",
    },
    examples: [
      {
        segments: [
          { text: "毎日", reading: "まいにち" },
          { text: " 野菜を " },
          { text: "食", reading: "た" },
          { text: "べるようにしています。" },
        ],
        plainJp: "まいにち やさいを たべるようにしています。",
        romaji: "Mainichi yasai o taberu you ni shite imasu.",
        indonesian: "Saya berusaha membiasakan makan sayur setiap hari.",
      },
      {
        segments: [
          { text: "夜遅く " },
          { text: "寝", reading: "ね" },
          { text: "ないようにしています。" },
        ],
        plainJp: "よる おそく ねないようにしています。",
        romaji: "Yoru osoku nenai you ni shite imasu.",
        indonesian: "Saya berusaha untuk tidak tidur terlalu malam.",
      },
    ],
    quizzes: [
      {
        id: "n4q-younisuru",
        prompt: "Lengkapi 'Saya berusaha berbicara bahasa Jepang setiap hari':",
        beforeBlank: "まいにち にほんごを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "はなすようにしています", isCorrect: true, explanation: "Benar! Bentuk kamus はなす + ようにしています." },
          { id: "b", label: "はなしてようにしています", isCorrect: false, explanation: "Sebelum ように harus bentuk kamus atau bentuk-ない, bukan bentuk-て." },
          { id: "c", label: "はなすようになりました", isCorrect: false, explanation: "〜ようになる berarti perubahan kemampuan alami ('menjadi bisa'), bukan usaha kebiasaan." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat usaha hidup sehat berikut:",
      indonesianHint: "Saya berusaha agar tidak terlambat.",
      tokens: ["おくれない", "ように", "きをつけて", "います"],
      starIndex: 1,
      explanation: "Bentuk-ない (おくれない) + ように + 気をつけています.",
    },
  },
  {
    id: "n4-youninaru",
    pattern: "〜ようになる",
    titleId: "Perubahan Kemampuan / Kebiasaan ('Menjadi Bisa / Mulai ...')",
    summaryId:
      "Menunjukkan perubahan bertahap dari keadaan sebelumnya tidak bisa atau tidak dilakukan menjadi bisa/rutin sekarang.",
    formula: "[Kata Kerja Kamus / Potensial / Bentuk-ない] + ようになる",
    contextHook: "Dipakai saat merayakan kemajuan belajar ('Sekarang sudah bisa baca koran Jepang!' / 'Dulu tidak makan natto, sekarang jadi bisa makan').",
    compareNote: {
      otherPattern: "〜ようになる vs 〜ようにする",
      differenceId: "〜ようになる = hasilnya sudah berubah ('jadi bisa / jadi terbiasa'); 〜ようにする = sedang berusaha membiasakan diri.",
    },
    examples: [
      {
        segments: [
          { text: "日本語", reading: "にほんご" },
          { text: "が " },
          { text: "話", reading: "はな" },
          { text: "せるようになりました。" },
        ],
        plainJp: "にほんごが はなせるようになりました。",
        romaji: "Nihongo ga hanaseru you ni narimashita.",
        indonesian: "Saya sudah menjadi bisa berbicara bahasa Jepang.",
      },
      {
        segments: [
          { text: "漢字", reading: "かんじ" },
          { text: "が すこし " },
          { text: "読", reading: "よ" },
          { text: "めるようになりました。" },
        ],
        plainJp: "かんじが すこし よめるようになりました。",
        romaji: "Kanji ga sukoshi yomeru you ni narimashita.",
        indonesian: "Saya mulai bisa sedikit membaca Kanji.",
      },
    ],
    quizzes: [
      {
        id: "n4q-youninaru",
        prompt: "Lengkapi 'Adik perempuan saya sudah bisa berenang': 'いもうとは およげる ____。'",
        beforeBlank: "いもうとは およげる ",
        afterBlank: "。",
        options: [
          { id: "a", label: "ようになりました", isCorrect: true, explanation: "Tepat! Potensial およげる + ようになりました = menjadi bisa berenang." },
          { id: "b", label: "ようにしました", isCorrect: false, explanation: "〜ようにする berarti berusaha, bukan perubahan kemampuan yang tercapai." },
          { id: "c", label: "ことになりました", isCorrect: false, explanation: "〜ことになる berarti suatu aturan/rencana diputuskan pihak luar." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat kemajuan belajar berikut:",
      indonesianHint: "Saya menjadi bisa menulis Kanji dengan lancar.",
      tokens: ["かんじが", "じょうずに", "かけるように", "なりました"],
      starIndex: 2,
      explanation: "かける (potensial menulis) + ように + なりました.",
    },
  },
  {
    id: "n4-tara",
    pattern: "〜たら",
    titleId: "Pengandaian Umum ('Kalau / Setelah ...')",
    summaryId:
      "Bentuk pengandaian paling fleksibel di N4: dipakai untuk syarat masa depan maupun 'ketika/setelah' suatu kejadian selesai.",
    formula: "[Bentuk Lampau Biasa (〜た / 〜かった / 〜だった)] + ら",
    contextHook: "Dipakai dalam percakapan sehari-hari untuk rencana bersyarat ('Kalau ada waktu...', 'Kalau sampai rumah tolong kabari').",
    compareNote: {
      otherPattern: "〜たら vs 〜と",
      differenceId: "〜たら BOLEH diikuti kalimat ajakan, perintah, atau permintaan (〜てください, 〜ましょう); 〜と TIDAK BOLEH.",
    },
    examples: [
      {
        segments: [
          { text: "時間", reading: "じかん" },
          { text: "が あったら、" },
          { text: "映画", reading: "えいが" },
          { text: "を " },
          { text: "見", reading: "み" },
          { text: "ませんか。" },
        ],
        plainJp: "じかんが あったら、えいがを みませんか。",
        romaji: "Jikan ga attara, eiga o mimasen ka.",
        indonesian: "Kalau ada waktu, mau menonton film bersama?",
      },
      {
        segments: [
          { text: "駅", reading: "えき" },
          { text: "に " },
          { text: "着", reading: "つ" },
          { text: "いたら、" },
          { text: "電話", reading: "でんわ" },
          { text: "してください。" },
        ],
        plainJp: "えきに ついたら、でんわしてください。",
        romaji: "Eki ni tsuitara, denwa shite kudasai.",
        indonesian: "Kalau sudah tiba di stasiun, tolong telepon saya.",
      },
    ],
    quizzes: [
      {
        id: "n4q-tara",
        prompt: "Lengkapi 'Kalau murah, saya akan membelinya': '____、かいます。'",
        beforeBlank: "",
        afterBlank: "、かいます。",
        options: [
          { id: "a", label: "やすかったら", isCorrect: true, explanation: "Tepat! やすい → bentuk lampau やすかった + ら = やすかったら." },
          { id: "b", label: "やすいたら", isCorrect: false, explanation: "Harus memakai bentuk lampau (やすかった), bukan やすい." },
          { id: "c", label: "やすと", isCorrect: false, explanation: "Kata sifat-i membutuhkan bentuk kamus + と (やすいと), dan untuk keputusan pribadi lebih alami やすかったら." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat pengandaian berikut:",
      indonesianHint: "Kalau besok hujan, saya tidak pergi.",
      tokens: ["あした", "あめが", "ふったら", "いきません"],
      starIndex: 2,
      explanation: "ふる → ふった + ら = ふったら.",
    },
  },
  {
    id: "n4-ba",
    pattern: "〜ば",
    titleId: "Pengandaian Kondisi / Syarat Logis ('Jika ...')",
    summaryId:
      "Menyatakan syarat hipotetis atau hubungan sebab-akibat logis ('jika A terpenuhi, maka B terjadi'). Sering muncul di pola 'semakin... semakin...' atau nasihat.",
    formula: "Gol.1: -u → -eba (行く→行けば) | Gol.2: -る → -れば | Kata Sifat-i: い → ければ",
    contextHook: "Dipakai saat memberi saran ('Kalau minum obat, akan cepat sembuh') atau menanyakan syarat ('Kalau bagaimana caranya?').",
    compareNote: {
      otherPattern: "〜ば vs 〜たら",
      differenceId: "〜ば fokus pada syarat logis dan biasanya tidak dipakai untuk kejadian satu kali spesifik yang pasti terjadi di masa depan seperti 'ketika tiba di stasiun'.",
    },
    examples: [
      {
        segments: [
          { text: "薬", reading: "くすり" },
          { text: "を " },
          { text: "飲", reading: "の" },
          { text: "めば、すぐ 良くなりますよ。" },
        ],
        plainJp: "くすりを のめば、すぐ よくなりますよ。",
        romaji: "Kusuri o nomeba, sugu yoku narimasu yo.",
        indonesian: "Jika minum obat, sebentar lagi akan membaik kok.",
      },
      {
        segments: [
          { text: "早", reading: "はや" },
          { text: "く " },
          { text: "起", reading: "お" },
          { text: "きれば、" },
          { text: "朝", reading: "あさ" },
          { text: "ごはんを 食べられます。" },
        ],
        plainJp: "はやく おきれば、あさごはんを たべられます。",
        romaji: "Hayaku okireba, asagohan o taberaremasu.",
        indonesian: "Kalau bangun pagi, kamu bisa sempat makan sarapan.",
      },
    ],
    quizzes: [
      {
        id: "n4q-ba",
        prompt: "Ubah '安い' menjadi bentuk pengandaian 〜ば ('Jika murah...'):",
        beforeBlank: "",
        afterBlank: "、かいたいです。",
        options: [
          { id: "a", label: "やすければ", isCorrect: true, explanation: "Tepat! Kata sifat-i buang い tambah ければ (やすければ)." },
          { id: "b", label: "やすいば", isCorrect: false, explanation: "Harus mengubah akhiran い menjadi ければ." },
          { id: "c", label: "やすえば", isCorrect: false, explanation: "Perubahan -えば hanya untuk kata kerja Golongan 1." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat syarat berikut:",
      indonesianHint: "Kalau membaca buku ini, kamu akan mengerti.",
      tokens: ["このほんを", "よめば", "意味が", "わかります"],
      starIndex: 1,
      explanation: "よむ (Gol. 1) → よめば.",
    },
  },
  {
    id: "n4-nara",
    pattern: "〜なら",
    titleId: "Pengandaian Topik Lawan Bicara ('Kalau soal ...')",
    summaryId:
      "Mengambil topik yang baru disebutkan lawan bicara atau konteks pembicaraan lalu memberikan saran/informasi terkait topik tersebut.",
    formula: "[Kata Benda / Kata Sifat / Kata Kerja Biasa] + なら",
    contextHook: "Dipakai saat merekomendasikan tempat atau memberi saran ('Kalau ke Kyoto, bulan November bagus!' / 'Kalau sudah selesai, boleh pulang').",
    compareNote: {
      otherPattern: "〜なら vs 〜たら",
      differenceId: "〜なら merespons topik/keinginan yang sudah ada ('Kalau memang mau ke Jepang, pelajari kanji ini') — urutan aksinya bahkan bisa dilakukan SEBELUM topik utamanya.",
    },
    examples: [
      {
        segments: [
          { text: "日本", reading: "にほん" },
          { text: "へ " },
          { text: "行", reading: "い" },
          { text: "くなら、春が おすすめです。" },
        ],
        plainJp: "にほんへ いくなら、はるが おすすめです。",
        romaji: "Nihon e iku nara, haru ga osusume desu.",
        indonesian: "Kalau mau pergi ke Jepang, musim semi sangat direkomendasikan.",
      },
      {
        segments: [
          { text: "すしなら、駅前の 店が " },
          { text: "安", reading: "やす" },
          { text: "くて おいしいですよ。" },
        ],
        plainJp: "すしなら、えきまえの みせが やすくて おいしいですよ。",
        romaji: "Sushi nara, ekimae no mise ga yasukute oishii desu yo.",
        indonesian: "Kalau soal sushi, toko di depan stasiun murah dan enak lho.",
      },
    ],
    quizzes: [
      {
        id: "n4q-nara",
        prompt: "Lengkapi 'Kalau kamera, Akihabara terkenal': 'カメラ____、あきはばらが ゆうめいです。'",
        beforeBlank: "カメラ",
        afterBlank: "、あきはばらが ゆうめいです。",
        options: [
          { id: "a", label: "なら", isCorrect: true, explanation: "Tepat! Kata benda + なら mengangkat topik kamera lalu memberi rekomendasi." },
          { id: "b", label: "と", isCorrect: false, explanation: "〜と tidak dipakai langsung setelah kata benda sebagai pengandaian topik." },
          { id: "c", label: "ば", isCorrect: false, explanation: "Kata benda memakai なら (atau であれば), bukan langsung ば." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat rekomendasi topik berikut:",
      indonesianHint: "Kalau restoran enak, toko itu bagus.",
      tokens: ["おいしい", "レストランなら", "あのみせが", "いいですよ"],
      starIndex: 1,
      explanation: "Kata benda レストラン + なら menjadi pengantar rekomendasi.",
    },
  },
  {
    id: "n4-to-cond",
    pattern: "〜と (Hasil Otomatis / Kebiasaan)",
    titleId: "Hasil Otomatis / Kepastian Alam",
    summaryId:
      "Menyatakan bahwa setiap kali A terjadi, B PASTI otomatis terjadi (mesin, petunjuk arah jalan, kebiasaan alam).",
    formula: "[Kata Kerja Kamus / Bentuk-ない] + と",
    contextHook: "Dipakai saat memberi petunjuk jalan ('Belok kanan di perempatan, nanti terlihat stasiun') atau cara kerja tombol mesin.",
    compareNote: {
      otherPattern: "Pantangan Pola 〜と",
      differenceId: "Kalimat belakang setelah 〜と TIDAK boleh berisi permintaan (ください), ajakan (ましょう), atau keinginan pembicara (たい). Untuk itu pakai 〜たら.",
    },
    examples: [
      {
        segments: [
          { text: "この ボタンを " },
          { text: "押", reading: "お" },
          { text: "すと、お釣りが " },
          { text: "出", reading: "で" },
          { text: "ます。" },
        ],
        plainJp: "この ボタンを おすと、おつりが でます。",
        romaji: "Kono botan o osu to, otsuri ga demasu.",
        indonesian: "Kalau menekan tombol ini, uang kembaliannya keluar.",
      },
      {
        segments: [
          { text: "まっすぐ " },
          { text: "行", reading: "い" },
          { text: "くと、" },
          { text: "右", reading: "みぎ" },
          { text: "に 銀行が あります。" },
        ],
        plainJp: "まっすぐ いくと、みぎに ぎんこうが あります。",
        romaji: "Massugu iku to, migi ni ginkou ga arimasu.",
        indonesian: "Kalau jalan lurus, di sebelah kanan ada bank.",
      },
    ],
    quizzes: [
      {
        id: "n4q-tocond",
        prompt: "Lengkapi 'Kalau tiba musim dingin, turun salju': 'ふゆに ____、ゆきが ふります。'",
        beforeBlank: "ふゆに ",
        afterBlank: "、ゆきが ふります。",
        options: [
          { id: "a", label: "なると", isCorrect: true, explanation: "Tepat! Hukum alam/siklus pasti memakai bentuk kamus + と." },
          { id: "b", label: "なってと", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum と." },
          { id: "c", label: "なりましたと", isCorrect: false, explanation: "Harus memakai bentuk kamus (なる) untuk kebiasaan/alam." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun petunjuk arah otomatis berikut:",
      indonesianHint: "Kalau belok kiri di sudut itu, ada kantor pos.",
      tokens: ["あのかどを", "ひだりに", "まがると", "ゆうびんきょくが あります"],
      starIndex: 2,
      explanation: "まがる + と menunjukkan hasil pasti terlihat di jalan.",
    },
  },
  {
    id: "n4-nakereba",
    pattern: "〜なければならない",
    titleId: "Kewajiban ('Harus ...')",
    summaryId:
      "Menyatakan keharusan melakukan sesuatu. Dibentuk dari kata kerja bentuk-ない, ganti い menjadi ければならない (sopan: なりません).",
    formula: "[Kata Kerja Bentuk-ない tanpa い] + ければなりません",
    contextHook: "Dipakai saat menjelaskan kewajiban kerja, tugas sekolah, atau aturan yang harus dipatuhi.",
    compareNote: {
      otherPattern: "〜なくてもいいです",
      differenceId: "なければならない = HARUS dilakukan; なくてもいい = TIDAK HARUS (boleh tidak) dilakukan.",
    },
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
          { id: "a", label: "いかなければなりません", isCorrect: true, explanation: "Benar! いかない → いかなければなりません (harus pergi)." },
          { id: "b", label: "いくなければなりません", isCorrect: false, explanation: "Harus memakai akar bentuk-ない (いか), bukan bentuk kamus (いく)." },
          { id: "c", label: "いってみます", isCorrect: false, explanation: "いってみます berarti 'coba pergi', bukan 'harus pergi'." },
        ],
      },
      {
        id: "n4q-2b",
        prompt: "Lengkapi 'Besok saya harus mengembalikan buku': 'あした ほんを ____。'",
        beforeBlank: "あした ほんを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "かえさなければなりません", isCorrect: true, explanation: "Benar! かえす → かえさない → かえさなければなりません." },
          { id: "b", label: "かえらなければなりません", isCorrect: false, explanation: "かえります berarti pulang, sedangkan かえします berarti mengembalikan." },
          { id: "c", label: "かえしてあります", isCorrect: false, explanation: "〜てあります berarti sudah tersedia." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat 'Besok pagi saya harus pergi ke rumah sakit':",
      indonesianHint: "Besok pagi harus pergi ke rumah sakit.",
      tokens: ["あしたのあさ", "びょういんへ", "いかなければ", "なりません"],
      starIndex: 2,
      explanation: "いかない (hilang い) + ければ + なりません = harus pergi.",
    },
  },
  {
    id: "n4-nakuteikemasen",
    pattern: "〜なくてはいけない / 〜ないと",
    titleId: "Kewajiban Sehari-hari ('Mesti ...')",
    summaryId:
      "Variasi ungkapan keharusan yang lebih sering terdengar dalam percakapan sehari-hari dibanding 〜なければならない.",
    formula: "[Bentuk-ない tanpa い] + くてはいけません / ないと(いけない)",
    contextHook: "Dipakai saat sadar waktu ('Sudah jam 8, aku mesti berangkat nih!' / 'Harus belajar untuk ujian').",
    compareNote: {
      otherPattern: "〜なければ vs 〜なくては vs 〜ないと",
      differenceId: "Maknanya sama-sama 'harus'. Tingkat keformalan: なければなりません (paling formal) > なくてはいけません > ないと (paling kasual).",
    },
    examples: [
      {
        segments: [
          { text: "もう 8時だから、" },
          { text: "帰", reading: "かえ" },
          { text: "らなくてはいけません。" },
        ],
        plainJp: "もう はちじだから、かえらなくてはいけません。",
        romaji: "Mou hachiji dakara, kaeranakute wa ikemasen.",
        indonesian: "Karena sudah jam 8, saya harus pulang.",
      },
      {
        segments: [
          { text: "レポートを " },
          { text: "出", reading: "だ" },
          { text: "さないといけません。" },
        ],
        plainJp: "レポートを ださないといけません。",
        romaji: "Repooto o dasanai to ikemasen.",
        indonesian: "Saya harus mengumpulkan laporan.",
      },
    ],
    quizzes: [
      {
        id: "n4q-nakute",
        prompt: "Pilih ungkapan 'Harus menyiapkan paspor':",
        beforeBlank: "パスポートを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "じゅんびしなくてはいけません", isCorrect: true, explanation: "Tepat! し(ない) → しなくてはいけません = harus menyiapkan." },
          { id: "b", label: "じゅんびしなくてもいいです", isCorrect: false, explanation: "〜なくてもいい berarti TIDAK harus." },
          { id: "c", label: "じゅんびしてみてはいけません", isCorrect: false, explanation: "〜てはいけません berarti dilarang." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat kasual sopan 'Saya harus bekerja sekarang':",
      indonesianHint: "Sekarang saya harus pergi bekerja.",
      tokens: ["いまから", "しごとに", "いかないと", "いけません"],
      starIndex: 2,
      explanation: "いかない + と + いけません = harus pergi.",
    },
  },
  {
    id: "n4-nakutemoii",
    pattern: "〜なくてもいい",
    titleId: "Tidak Harus / Boleh Tidak ...",
    summaryId:
      "Menyatakan pembebasan dari kewajiban: seseorang tidak perlu atau tidak harus melakukan suatu tindakan.",
    formula: "[Bentuk-ない tanpa い] + くてもいいです",
    contextHook: "Dipakai saat memberi tahu tamu tidak usah lepas sepatu, atau tidak perlu datang besok karena libur.",
    compareNote: {
      otherPattern: "〜なくてもいい vs 〜てはいけません",
      differenceId: "Jangan tertukar! 〜なくてもいい = boleh tidak (bebas memilih); 〜てはいけません = DILARANG keras.",
    },
    examples: [
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: "は " },
          { text: "来", reading: "こ" },
          { text: "なくてもいいですよ。" },
        ],
        plainJp: "あしたは こなくてもいいですよ。",
        romaji: "Ashita wa konakutemo ii desu yo.",
        indonesian: "Besok kamu tidak harus datang kok.",
      },
      {
        segments: [
          { text: "名前", reading: "なまえ" },
          { text: "は " },
          { text: "書", reading: "か" },
          { text: "かなくてもいいです。" },
        ],
        plainJp: "なまえは かかなくてもいいです。",
        romaji: "Namae wa kakanakutemo ii desu.",
        indonesian: "Nama tidak perlu ditulis.",
      },
    ],
    quizzes: [
      {
        id: "n4q-nakutemoii",
        prompt: "Lengkapi 'Karena tidak panas, AC tidak usah dinyalakan':",
        beforeBlank: "あつくないから、エアコンを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "つけなくてもいいです", isCorrect: true, explanation: "Benar! つけない → つけなくてもいいです (tidak perlu menyalakan)." },
          { id: "b", label: "つけなければなりません", isCorrect: false, explanation: "Berarti 'harus menyalakan' (tidak sesuai konteks tidak panas)." },
          { id: "c", label: "つけてはいけません", isCorrect: false, explanation: "Berarti melarang keras menyalakan AC." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat pembebasan kewajiban berikut:",
      indonesianHint: "Tidak usah terburu-buru kok.",
      tokens: ["そんなに", "いそがなくても", "いい", "ですよ"],
      starIndex: 1,
      explanation: "いそがない → いそがなくても + いいですよ.",
    },
  },
  {
    id: "n4-kotogadekiru",
    pattern: "〜ことができる",
    titleId: "Kemampuan / Bisa Melakukan",
    summaryId:
      "Menyatakan kemampuan atau izin melakukan sesuatu dengan menempelkan ことができます setelah kata kerja bentuk kamus.",
    formula: "[Kata Kerja Bentuk Kamus] + ことができます",
    contextHook: "Dipakai saat wawancara kerja atau bercerita tentang keahlian (bisa menyetir, bisa baca kanji) dan izin.",
    compareNote: {
      otherPattern: "Bentuk Potensial (可能形)",
      differenceId: "〜ことができます lebih formal/tulisan; bentuk potensial (話せる, 読める) lebih singkat dan sering dipakai di percakapan.",
    },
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
          { id: "a", label: "よむことができます", isCorrect: true, explanation: "Tepat! Bentuk kamus よむ + ことができます = bisa membaca." },
          { id: "b", label: "よみますことができます", isCorrect: false, explanation: "Sebelum ことができます harus bentuk kamus (よむ), bukan bentuk ます." },
          { id: "c", label: "よんでことができます", isCorrect: false, explanation: "Bentuk-て tidak dipakai sebelum ことができます." },
        ],
      },
      {
        id: "n4q-3b",
        prompt: "Ubah menjadi bentuk negatif ('Tidak bisa menyetir mobil'): 'くるまを ____。'",
        beforeBlank: "くるまを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "うんてんすることができません", isCorrect: true, explanation: "Betul! Negatif kemampuan menggunakan 〜ことができません." },
          { id: "b", label: "うんてんできませんでした", isCorrect: false, explanation: "Itu adalah bentuk lampau, bukan pernyataan umum saat ini." },
          { id: "c", label: "うんてんしないことがあります", isCorrect: false, explanation: "〜ことがあります berarti 'pernah/kadang-kadang'." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat kemampuan berikut:",
      indonesianHint: "Adik saya bisa memasak masakan Jepang.",
      tokens: ["おとうとは", "にほんりょうりを", "つくることが", "できます"],
      starIndex: 2,
      explanation: "Bentuk kamus つくる + ことができます di akhir kalimat.",
    },
  },
  {
    id: "n4-kanoukei",
    pattern: "可能形 (Bentuk Potensial)",
    titleId: "Kata Kerja Potensial ('Bisa ...')",
    summaryId:
      "Bentuk konjugasi khusus untuk menyatakan kemampuan atau kemungkinan. Objeknya umumnya memakai partikel が.",
    formula: "Gol.1: -u → -eru (書く→書ける) | Gol.2: -る → -られる | する→できる | 来る→こられる",
    contextHook: "Dipakai saat memesan di restoran ('Bisa pakai kartu?') atau bercerita skill ('Bisa makan natto').",
    compareNote: {
      otherPattern: "可能形 (Potensial) vs Pasif (受身)",
      differenceId: "Pada Golongan 2 dan 来る, bentuk Potensial resmi dan Pasif sama-sama berakhir -られる (食べられる, こられる). Pahami dari partikel dan konteks pelakunya!",
    },
    examples: [
      {
        segments: [
          { text: "カードが " },
          { text: "使", reading: "つか" },
          { text: "えますか。" },
        ],
        plainJp: "カードが つかえますか。",
        romaji: "Kaado ga tsukaemasu ka.",
        indonesian: "Apakah kartu bisa digunakan?",
      },
      {
        segments: [
          { text: "辛い " },
          { text: "料理", reading: "りょうり" },
          { text: "が " },
          { text: "食", reading: "た" },
          { text: "べられます。" },
        ],
        plainJp: "からい りょうりが たべられます。",
        romaji: "Karai ryouri ga taberaremasu.",
        indonesian: "Saya bisa makan masakan pedas.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kanou",
        prompt: "Ubah '泳ぐ (およぐ)' ke bentuk potensial sopan ('Bisa berenang'):",
        beforeBlank: "わたしは 千メートル ",
        afterBlank: "。",
        options: [
          { id: "a", label: "およげます", isCorrect: true, explanation: "Tepat! およぐ (Gol. 1: -gu) → およげる → およげます." },
          { id: "b", label: "およぎられます", isCorrect: false, explanation: "Akhiran -られる dipakai untuk Golongan 2, bukan Golongan 1." },
          { id: "c", label: "およがれます", isCorrect: false, explanation: "およがれる adalah bentuk pasif, bukan potensial." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat kemampuan membaca kanji berikut:",
      indonesianHint: "Dari sini gunung Fuji bisa terlihat (memakai potensial/lihat).",
      tokens: ["ひらがなが", "ぜんぶ", "よめるように", "なりました"],
      starIndex: 2,
      explanation: "よむ → よめる (bisa membaca) + ようになりました.",
    },
  },
  {
    id: "n4-ikoukei",
    pattern: "意向形 (〜よう / 〜おう)",
    titleId: "Bentuk Ajakan & Niat Kasual ('Ayo / Kupikir aku mau...')",
    summaryId:
      "Bentuk kasual dari 〜ましょう. Dipakai untuk mengajak teman akrab atau digabung dengan 〜と思っている untuk menyatakan rencana.",
    formula: "Gol.1: -u → -ou (行く→行こう) | Gol.2: -る → -よう | する→しよう | 来る→こよう",
    contextHook: "Dipakai saat mengajak teman makan ('食べよう!') atau menyemangati diri ('頑張ろう!').",
    compareNote: {
      otherPattern: "意向形 saja vs 意向形 + と思っている",
      differenceId: "Sendirian = ajakan 'Ayo!'; diikuti + と思っている = niat rencana pribadi ('Saya berniat ingin...').",
    },
    examples: [
      {
        segments: [
          { text: "そろそろ " },
          { text: "帰", reading: "かえ" },
          { text: "ろうか。" },
        ],
        plainJp: "そろそろ かえろうか。",
        romaji: "Sorosoro kaerou ka.",
        indonesian: "Kita pulang sebentar lagi yuk?",
      },
      {
        segments: [
          { text: "夏休みに " },
          { text: "北海道", reading: "ほっかいどう" },
          { text: "へ " },
          { text: "行", reading: "い" },
          { text: "こうと " },
          { text: "思", reading: "おも" },
          { text: "っています。" },
        ],
        plainJp: "なつやすみに ほっかいどうへ いこうと おもっています。",
        romaji: "Natsuyasumi ni Hokkaidou e ikou to omotte imasu.",
        indonesian: "Saat libur musim panas saya berencana pergi ke Hokkaido.",
      },
    ],
    quizzes: [
      {
        id: "n4q-ikou",
        prompt: "Ubah '休む (やすむ)' ke bentuk ajakan kasual (意向形):",
        beforeBlank: "すこし ",
        afterBlank: "。",
        options: [
          { id: "a", label: "やすもう", isCorrect: true, explanation: "Benar! やすむ (Gol. 1: -mu) → やすもう (ayo istirahat)." },
          { id: "b", label: "やすみよう", isCorrect: false, explanation: "-よう hanya untuk Golongan 2." },
          { id: "c", label: "やすみろう", isCorrect: false, explanation: "Bentuk konjugasi ini salah." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat niat kuliah ke Jepang berikut:",
      indonesianHint: "Saya berniat bekerja di Jepang.",
      tokens: ["にほんの", "かいしゃで", "はたらこうと", "おもっています"],
      starIndex: 2,
      explanation: "はたらく → はたらこう + と思っています.",
    },
  },
  {
    id: "n4-tsumori",
    pattern: "〜つもりだ",
    titleId: "Rencana / Niat Pasti Pribadi",
    summaryId:
      "Menyatakan niat atau rencana yang sudah diputuskan pembicara untuk dilakukan (atau tidak dilakukan) di masa depan.",
    formula: "[Kata Kerja Kamus / Bentuk-ない] + つもりです",
    contextHook: "Dipakai saat menjawab rencana akhir pekan, target kelulusan JLPT, atau keputusan tidak beli barang mahal.",
    compareNote: {
      otherPattern: "〜つもりだ vs 〜予定だ",
      differenceId: "〜つもり menekankan niat pribadi dalam hati ('berniat akan...'); 〜予定 menekankan jadwal resmi/kalender yang sudah diatur.",
    },
    examples: [
      {
        segments: [
          { text: "来年", reading: "らいねん" },
          { text: " N4を " },
          { text: "受", reading: "う" },
          { text: "けるつもりです。" },
        ],
        plainJp: "らいねん エヌよんを うけるつもりです。",
        romaji: "Rainen N4 o ukeru tsumori desu.",
        indonesian: "Tahun depan saya berniat mengikuti ujian N4.",
      },
      {
        segments: [
          { text: "今日は お酒を " },
          { text: "飲", reading: "の" },
          { text: "まないつもりです。" },
        ],
        plainJp: "きょうは おさけを のまないつもりです。",
        romaji: "Kyou wa osake o nomanai tsumori desu.",
        indonesian: "Hari ini saya berniat tidak minum alkohol.",
      },
    ],
    quizzes: [
      {
        id: "n4q-tsumori",
        prompt: "Lengkapi 'Besok saya berniat pergi ke kantor pos': 'あした ゆうびんきょくへ ____。'",
        beforeBlank: "あした ゆうびんきょくへ ",
        afterBlank: "。",
        options: [
          { id: "a", label: "いくつもりです", isCorrect: true, explanation: "Tepat! Bentuk kamus いく + つもりです." },
          { id: "b", label: "いってつもりです", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum つもり." },
          { id: "c", label: "いったつもりです", isCorrect: false, explanation: "Bentuk-た + つもり artinya 'merasa seolah-olah sudah pergi' (berbeda makna)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat niat tidak merokok berikut:",
      indonesianHint: "Saya berniat tidak merokok lagi.",
      tokens: ["もう", "たばこを", "すわない", "つもりです"],
      starIndex: 2,
      explanation: "すわない (bentuk-ない) + つもりです.",
    },
  },
  {
    id: "n4-yotei",
    pattern: "〜予定だ (よていだ)",
    titleId: "Jadwal / Rencana Resmi",
    summaryId:
      "Menyatakan rencana terjadwal seperti keberangkatan pesawat, jadwal rapat, atau agenda resmi yang sudah ditetapkan.",
    formula: "[Kata Kerja Kamus] + 予定です / [Kata Benda] + の 予定です",
    contextHook: "Dipakai saat menanyakan jadwal kepulangan, jadwal rapat klien, atau perkiraan tiba kereta.",
    compareNote: {
      otherPattern: "Kata Kerja vs Kata Benda dengan 予定",
      differenceId: "Setelah Kata Kerja bentuk kamus langsung 予定 (来る予定); setelah Kata Benda harus disisipi の (旅行の予定).",
    },
    examples: [
      {
        segments: [
          { text: "会議", reading: "かいぎ" },
          { text: "は 3時に " },
          { text: "終", reading: "お" },
          { text: "わる予定です。" },
        ],
        plainJp: "かいぎは さんじに おわる よていです。",
        romaji: "Kaigi wa sanji ni owaru yotei desu.",
        indonesian: "Rapat dijadwalkan selesai pada pukul 3.",
      },
      {
        segments: [
          { text: "来月", reading: "らいげつ" },
          { text: " 出張の 予定です。" },
        ],
        plainJp: "らいげつ しゅっちょうの よていです。",
        romaji: "Raigetsu shucchou no yotei desu.",
        indonesian: "Bulan depan ada jadwal dinas luar kota.",
      },
    ],
    quizzes: [
      {
        id: "n4q-yotei",
        prompt: "Lengkapi 'Pesawat dijadwalkan tiba pukul 10': 'ひこうきは 10じに ____。'",
        beforeBlank: "ひこうきは じゅうじに ",
        afterBlank: "。",
        options: [
          { id: "a", label: "つく よていです", isCorrect: true, explanation: "Benar! Bentuk kamus つく + よていです." },
          { id: "b", label: "ついた よていです", isCorrect: false, explanation: "Jadwal mendatang memakai bentuk kamus, bukan lampau ついた." },
          { id: "c", label: "つくの よていです", isCorrect: false, explanation: "Partikel の hanya dipakai setelah Kata Benda, tidak setelah Kata Kerja." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat jadwal wisata berikut:",
      indonesianHint: "Minggu depan saya dijadwalkan pergi ke Osaka.",
      tokens: ["らいしゅう", "おおさかへ", "いく", "よていです"],
      starIndex: 2,
      explanation: "いく (bentuk kamus) + よていです.",
    },
  },
  {
    id: "n4-kotonisuru",
    pattern: "〜ことにする",
    titleId: "Memutuskan Sendiri untuk ...",
    summaryId:
      "Menyatakan keputusan pribadi yang dibuat oleh pembicara setelah mempertimbangkan pilihan (〜ことにした: baru memutuskan; 〜ことにしている: rutin kulakukan sebagai aturan pribadi).",
    formula: "[Kata Kerja Kamus / Bentuk-ない] + ことにします / ことにしています",
    contextHook: "Dipakai saat memutuskan memilih menu makan, mengambil keputusan pindah rumah, atau komitmen rutinitas pribadi.",
    compareNote: {
      otherPattern: "〜ことにする vs 〜ことになる",
      differenceId: "ことにする = AKU yang memutuskan; ことになる = diputuskan oleh pihak luar/aturan/situasi.",
    },
    examples: [
      {
        segments: [
          { text: "今日", reading: "きょう" },
          { text: "は 家で " },
          { text: "休", reading: "やす" },
          { text: "むことにしました。" },
        ],
        plainJp: "きょうは いえで やすむことにしました。",
        romaji: "Kyou wa ie de yasumu koto ni shimashita.",
        indonesian: "Saya memutuskan untuk beristirahat di rumah hari ini.",
      },
      {
        segments: [
          { text: "毎朝", reading: "まいあさ" },
          { text: " 30分 " },
          { text: "歩", reading: "ある" },
          { text: "くことにしています。" },
        ],
        plainJp: "まいあさ さんじゅっぷん あるくことにしています。",
        romaji: "Maiasa sanjuppun aruku koto ni shite imasu.",
        indonesian: "Saya membiasakan keputusan berjalan kaki 30 menit setiap pagi.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kotonisuru",
        prompt: "Lengkapi 'Saya memutuskan tidak pergi ke pesta malam ini':",
        beforeBlank: "こんやの パーティーには ",
        afterBlank: "。",
        options: [
          { id: "a", label: "いかないことにしました", isCorrect: true, explanation: "Benar! Bentuk-ない (いかない) + ことにしました = memutuskan untuk tidak pergi." },
          { id: "b", label: "いかなくてことにしました", isCorrect: false, explanation: "Tidak memakai bentuk-て negatif sebelum こと." },
          { id: "c", label: "いかないことになりました", isCorrect: false, explanation: "ことになる berarti diputuskan oleh pihak lain/situasi." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat keputusan belajar di perpustakaan:",
      indonesianHint: "Saya memutuskan belajar di perpustakaan.",
      tokens: ["としょかんで", "べんきょうする", "ことに", "しました"],
      starIndex: 2,
      explanation: "べんきょうする + ことにしました.",
    },
  },
  {
    id: "n4-kotoninaru",
    pattern: "〜ことになる",
    titleId: "Diputuskan Oleh Aturan / Situasi ('Jadinya ...')",
    summaryId:
      "Menyatakan keputusan, aturan, atau hasil yang ditetapkan oleh perusahaan, sekolah, atau keadaan (bukan semata kehendak pribadi).",
    formula: "[Kata Kerja Kamus / Bentuk-ない] + ことになります / なりました",
    contextHook: "Dipakai saat mengabarkan mutasi kerja ('Saya dipindahtugaskan ke Tokyo'), aturan kampus, atau rapat diundur.",
    compareNote: {
      otherPattern: "〜ことになった vs 〜ことにした",
      differenceId: "Saat berbicara sopan tentang keputusan grup/kantor meski kamu terlibat, orang Jepang sering memakai ことになった agar terdengar lebih rendah hati & objektif.",
    },
    examples: [
      {
        segments: [
          { text: "来月", reading: "らいげつ" },
          { text: "から " },
          { text: "東京", reading: "とうきょう" },
          { text: "で " },
          { text: "働", reading: "はたら" },
          { text: "くことになりました。" },
        ],
        plainJp: "らいげつから とうきょうで はたらくことになりました。",
        romaji: "Raigetsu kara Toukyou de hataraku koto ni narimashita.",
        indonesian: "Sudah diputuskan bahwa mulai bulan depan saya bekerja di Tokyo.",
      },
      {
        segments: [
          { text: "明日", reading: "あした" },
          { text: "の " },
          { text: "会議", reading: "かいぎ" },
          { text: "は " },
          { text: "中止", reading: "ちゅうし" },
          { text: "に なることになりました。" },
        ],
        plainJp: "あしたの かいぎは ちゅうしに なることになりました。",
        romaji: "Ashita no kaigi wa chuushi ni naru koto ni narimashita.",
        indonesian: "Diputuskan rapat besok dibatalkan.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kotoninaru",
        prompt: "Pilih ungkapan keputusan sekolah 'Mulai bulan depan ujian diadakan tiap Jumat':",
        beforeBlank: "らいげつから まいしゅう きんようびに テストが ",
        afterBlank: "。",
        options: [
          { id: "a", label: "あることになりました", isCorrect: true, explanation: "Tepat! Aturan/keputusan institusi memakai 〜ことになりました." },
          { id: "b", label: "あることにしました", isCorrect: false, explanation: "ことにする hanya untuk keputusan pribadi pembicara." },
          { id: "c", label: "あってなりました", isCorrect: false, explanation: "Tidak sesuai struktur bahasa Jepang." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat pengumuman hasil keputusan berikut:",
      indonesianHint: "Diputuskan saya pergi dinas ke Osaka bulan depan.",
      tokens: ["らいげつ", "おおさかへ", "しゅっちょうすること", "になりました"],
      starIndex: 2,
      explanation: "しゅっちょうする + ことになりました.",
    },
  },
  {
    id: "n4-youni-goal",
    pattern: "〜ように (Agar / Supaya)",
    titleId: "Tujuan Keadaan / Harapan ('Agar bisa / Agar tidak')",
    summaryId:
      "Menunjukkan sasaran atau kondisi yang diharapkan tercapai dari aksi sebelumnya. Kata kerja sebelum ように tidak terkontrol langsung (potensial, negatif, paham).",
    formula: "[Kata Kerja Potensial / Bentuk-ない / わかる] + ように + [Aksi]",
    contextHook: "Dipakai saat berbicara keras agar terdengar (聞こえるように), atau pasang alarm agar tidak terlambat (遅れないように).",
    compareNote: {
      otherPattern: "〜ように vs 〜ために",
      differenceId: "〜ように dipakai dengan kata kerja potensial/negatif/keadaan yang diharap terjadi; 〜ために dipakai dengan kata kerja kemauan aktif untuk tujuan langsung.",
    },
    examples: [
      {
        segments: [
          { text: "みんなに " },
          { text: "聞", reading: "き" },
          { text: "こえるように、" },
          { text: "大", reading: "おお" },
          { text: "きい " },
          { text: "声", reading: "こえ" },
          { text: "で 話しました。" },
        ],
        plainJp: "みんなに きこえるように、おおきい こえで はなしました。",
        romaji: "Minna ni kikoeru you ni, ookii koe de hanashimashita.",
        indonesian: "Saya berbicara dengan suara keras agar terdengar oleh semua orang.",
      },
      {
        segments: [
          { text: "忘", reading: "わす" },
          { text: "れないように、メモしておきます。" },
        ],
        plainJp: "わすれないように、メモしておきます。",
        romaji: "Wasurenai you ni, memo shite okimasu.",
        indonesian: "Agar tidak lupa, saya mencatatnya terlebih dahulu.",
      },
    ],
    quizzes: [
      {
        id: "n4q-younigoal",
        prompt: "Lengkapi 'Saya menabung agar bisa membeli mobil': 'くるまが かえる ____、ちょきんしています。'",
        beforeBlank: "くるまが かえる ",
        afterBlank: "、ちょきんしています。",
        options: [
          { id: "a", label: "ように", isCorrect: true, explanation: "Benar! かえる (potensial 'bisa beli') + ように (supaya bisa)." },
          { id: "b", label: "ために", isCorrect: false, explanation: "Setelah bentuk potensial (かえる) selalu memakai ように, bukan ために." },
          { id: "c", label: "のに", isCorrect: false, explanation: "〜のに di tengah berarti 'untuk kegunaan/padahal', bukan target potensial pribadi." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat agar cepat sembuh berikut:",
      indonesianHint: "Saya istirahat di rumah agar cepat sembuh.",
      tokens: ["はやく", "なおるように", "いえで", "やすみます"],
      starIndex: 1,
      explanation: "なおる (sembuh, aksi non-volisional) + ように.",
    },
  },
  {
    id: "n4-tameni",
    pattern: "〜ために (Demi / Untuk / Karena)",
    titleId: "Tujuan Sengaja ('Untuk / Demi ...')",
    summaryId:
      "Menyatakan tujuan sadar dari suatu usaha, atau pihak yang diuntungkan. Bisa juga bermakna 'karena' jika sebelumnya lampau/keadaan.",
    formula: "[Kata Kerja Kamus] + ために | [Kata Benda] + の ために",
    contextHook: "Dipakai saat menyatakan tekad menabung demi masa depan (将来のために) atau belajar keras untuk kuliah di Jepang.",
    compareNote: {
      otherPattern: "〜ために vs 〜ように",
      differenceId: "〜ために butuh subjek yang SAMA antara klausa 1 & 2 serta kata kerja aksi langsung (買うために), sedangkan kata benda memakai のために.",
    },
    examples: [
      {
        segments: [
          { text: "家族", reading: "かぞく" },
          { text: "のために、" },
          { text: "一生懸命", reading: "いっしょうけんめい" },
          { text: " 働きます。" },
        ],
        plainJp: "かぞくのために、いっしょうけんめい はたらきます。",
        romaji: "Kazoku no tame ni, isshoukenmei hatarakimasu.",
        indonesian: "Saya bekerja keras demi keluarga.",
      },
      {
        segments: [
          { text: "自分", reading: "じぶん" },
          { text: "の 店を " },
          { text: "持", reading: "も" },
          { text: "つために、" },
          { text: "貯金", reading: "ちょきん" },
          { text: "しています。" },
        ],
        plainJp: "じぶんの みせを もつために、ちょきんしています。",
        romaji: "Jibun no mise o motsu tame ni, chokin shite imasu.",
        indonesian: "Saya menabung untuk memiliki toko sendiri.",
      },
    ],
    quizzes: [
      {
        id: "n4q-tameni",
        prompt: "Lengkapi 'Untuk kesehatan, setiap hari saya berolahraga': 'けんこう ____、まいにち うんどうします。'",
        beforeBlank: "けんこう",
        afterBlank: "、まいにち うんどうします。",
        options: [
          { id: "a", label: "のために", isCorrect: true, explanation: "Benar! Kata benda けんこう wajib menyisipkan の sebelum ために." },
          { id: "b", label: "ために", isCorrect: false, explanation: "Tanpa の sebelum ために setelah kata benda tidak gramatikal." },
          { id: "c", label: "ように", isCorrect: false, explanation: "Kata benda tidak dirangkai langsung dengan ように." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat tujuan belajar berikut:",
      indonesianHint: "Saya menabung uang untuk berwisata ke Jepang.",
      tokens: ["にほんへ", "りょこうする", "ために", "おかねを ためます"],
      starIndex: 2,
      explanation: "りょこうする (bentuk kamus) + ために + usaha menabung.",
    },
  },
  {
    id: "n4-noni-use",
    pattern: "〜のに (Kegunaan / Diperlukan untuk)",
    titleId: "Fungsi & Kegunaan Alat ('Berguna untuk ...')",
    summaryId:
      "Ketika diikuti 使う (menggunakan), 便利 (praktis), atau かかる (memakan waktu/biaya), 〜のに berarti 'untuk keperluan ...'.",
    formula: "[Kata Kerja Kamus] + のに + 便利 / 使う / 時間がかかる",
    contextHook: "Dipakai saat menjelaskan fungsi aplikasi ('Aplikasi ini praktis untuk menghafal kanji') atau estimasi waktu.",
    compareNote: {
      otherPattern: "〜のに (kegunaan) vs 〜のに (padahal)",
      differenceId: "Kalau klausa kedua berisi 便利, 役に立つ, 使う, atau かかる, artinya 'berguna/perlu untuk...'; kalau kontras kecewa, artinya 'padahal'.",
    },
    examples: [
      {
        segments: [
          { text: "この アプリは 漢字を " },
          { text: "覚", reading: "おぼ" },
          { text: "えるのに 便利です。" },
        ],
        plainJp: "この アプリは かんじを おぼえるのに べんりです。",
        romaji: "Kono apuri wa kanji o oboeru no ni benri desu.",
        indonesian: "Aplikasi ini praktis untuk menghafal Kanji.",
      },
      {
        segments: [
          { text: "引っ越しをするのに 10万円 かかりました。" },
        ],
        plainJp: "ひっこしを するのに じゅうまんえん かかりました。",
        romaji: "Hikkoshi o suru no ni juuman'en kakarimashita.",
        indonesian: "Untuk pindahan rumah memakan biaya 100 ribu yen.",
      },
    ],
    quizzes: [
      {
        id: "n4q-noniuse",
        prompt: "Lengkapi 'Gunting ini berguna untuk memotong kertas': 'この はさみは かみを ____ べんりです。'",
        beforeBlank: "この はさみは かみを ",
        afterBlank: " べんりです。",
        options: [
          { id: "a", label: "きるのに", isCorrect: true, explanation: "Tepat! Bentuk kamus きる + のに + べんりです = praktis untuk memotong." },
          { id: "b", label: "きってのに", isCorrect: false, explanation: "Tidak memakai bentuk-て sebelum のに." },
          { id: "c", label: "きるように", isCorrect: false, explanation: "Dengan kata sifat べんり / いい dipakai のに." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat fungsi barang berikut:",
      indonesianHint: "Tas besar ini praktis untuk wisata.",
      tokens: ["おおきい かばんは", "りょこうを", "するのに", "べんりです"],
      starIndex: 2,
      explanation: "する + のに + べんりです.",
    },
  },
  {
    id: "n4-agemoraukure",
    pattern: "〜てあげる / 〜てもらう / 〜てくれる",
    titleId: "Memberi & Menerima Pertolongan",
    summaryId:
      "Menunjukkan arah kebaikan/bantuan antar pembicara dan lawan bicara: てあげる (aku/kita membantu), てもらう (mendapat bantuan dari), てくれる (orang lain membantu aku/kita).",
    formula: "[Kata Kerja Bentuk-て] + あげます / もらいます / くれます",
    contextHook: "Sangat penting di JLPT N4! Selalu perhatikan partikel は/が (pemberi/penerima) dan に (lawan arah).",
    compareNote: {
      otherPattern: "てもらう vs てくれる",
      differenceId: "Subjek 私は + 友達に + 〜てもらう (Saya menerima bantuan teman); Subjek 友達が + (私に) + 〜てくれる (Teman berbaik hati membantu saya).",
    },
    examples: [
      {
        segments: [
          { text: "田中さんが " },
          { text: "駅", reading: "えき" },
          { text: "まで " },
          { text: "送", reading: "おく" },
          { text: "ってくれました。" },
        ],
        plainJp: "たなかさんが えきまで おくってくれました。",
        romaji: "Tanaka-san ga eki made okutte kuremashita.",
        indonesian: "Tanaka (berbaik hati) mengantar saya sampai ke stasiun.",
      },
      {
        segments: [
          { text: "先生", reading: "せんせい" },
          { text: "に レポートを " },
          { text: "直", reading: "なお" },
          { text: "してもらいました。" },
        ],
        plainJp: "せんせいに レポートを なおしてもらいました。",
        romaji: "Sensei ni repooto o naoshite moraimashita.",
        indonesian: "Saya dibantu guru mengoreksi laporan.",
      },
    ],
    quizzes: [
      {
        id: "n4q-kureru",
        prompt: "Pilih kata kerja tepat: 'あねが わたしに 日本語を おしえて ____。' (Kakak perempuanku mengajariku)",
        beforeBlank: "あねが わたしに にほんごを おしえて ",
        afterBlank: "。",
        options: [
          { id: "a", label: "くれました", isCorrect: true, explanation: "Tepat! Subjek あねが melakukan aksi untuk わたしに → くれました." },
          { id: "b", label: "あげました", isCorrect: false, explanation: "あげる dipakai jika pembicara memberi kepada orang lain, bukan menerima." },
          { id: "c", label: "もらいました", isCorrect: false, explanation: "Jika memakai もらう, subjeknya harus わたしは dan pemberinya memakai に (あねに)." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun kalimat menerima bantuan dari teman:",
      indonesianHint: "Saya dibantu teman membuatkan kopi.",
      tokens: ["ともだちに", "おいしい", "コーヒーを", "つくってもらいました"],
      starIndex: 0,
      explanation: "Pemberi bantuan pada 〜てもらう ditandai partikel に (ともだちに).",
    },
  },
  {
    id: "n4-itadaku-kudasaru",
    pattern: "〜ていただく / 〜てくださる / 〜てやる",
    titleId: "Memberi & Menerima Pertolongan (Sopan & Kasual)",
    summaryId:
      "Bentuk keigo halus dan kasual dari pola pertolongan: ていただく (rendah hati untuk てほしい/もらう), てくださる (hormat untuk てくれる), てやる (untuk adik/hewan/tanaman).",
    formula: "[Bentuk-て] + いただきます / くださいます / やります",
    contextHook: "Dipakai saat berterima kasih kepada atasan/guru (教えてくださってありがとうございます) atau menyiram tanaman (花に水をやる).",
    compareNote: {
      otherPattern: "Kesopanan Tinggi vs Rendah",
      differenceId: "Guru → 教えてくださる; Saya menerima dari guru → 教えていただく; Saya ke kucing/bunga → 食べさせてやる.",
    },
    examples: [
      {
        segments: [
          { text: "先生", reading: "せんせい" },
          { text: "が ていねいに " },
          { text: "説明", reading: "せつめい" },
          { text: "してくださいました。" },
        ],
        plainJp: "せんせいが ていねいに せつめいしてくださいました。",
        romaji: "Sensei ga teinei ni setsumei shite kudasaimashita.",
        indonesian: "Guru berkenan menjelaskan dengan sangat sopan dan jelas.",
      },
      {
        segments: [
          { text: "部長", reading: "ぶちょう" },
          { text: "に " },
          { text: "書類", reading: "しょるい" },
          { text: "を チェックしていただきました。" },
        ],
        plainJp: "ぶちょうに しょるいを チェックしていただきました。",
        romaji: "Buchou ni shorui o chekku shite itadakimashita.",
        indonesian: "Saya mohon/mendapat bantuan Kepala Bagian untuk mengecek dokumen.",
      },
    ],
    quizzes: [
      {
        id: "n4q-itadaku",
        prompt: "Pilih ungkapan sopan meminta atasan mengecek dokumen: 'ぶちょう、これを みて ____。'",
        beforeBlank: "ぶちょう、これを みて ",
        afterBlank: "。",
        options: [
          { id: "a", label: "いただけますか", isCorrect: true, explanation: "Benar! 〜ていただけますか adalah bentuk sopan dari 〜てもらえますか ('Bisakah Anda membantu saya...?')." },
          { id: "b", label: "やりますか", isCorrect: false, explanation: "〜てやる hanya untuk bawahan/hewan/tanaman." },
          { id: "c", label: "あげますか", isCorrect: false, explanation: "あげる berarti saya yang memberi, bukan meminta atasan mengecek." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun ungkapan hormat bantuan guru:",
      indonesianHint: "Guru meminjamkan kamus kepada saya.",
      tokens: ["せんせいが", "わたしに", "じしょを", "かしてくださいました"],
      starIndex: 3,
      explanation: "Subjek yang dihormati (せんせいが) → かしてくださいました.",
    },
  },
  {
    id: "n4-tekureru-req",
    pattern: "〜てくれませんか / 〜てもらえませんか",
    titleId: "Meminta Bantuan Dengan Sopan",
    summaryId:
      "Bentuk tanya negatif-potensial dari てくれる / てもらう untuk meminta tolong dengan lebih halus dan sopan dibanding 〜てください.",
    formula: "[Bentuk-て] + くれませんか / もらえませんか",
    contextHook: "Dipakai saat meminta teman menolong mengangkat barang atau meminta orang asing memfotokan kita di tempat wisata.",
    compareNote: {
      otherPattern: "〜てください vs 〜てもらえませんか",
      differenceId: "〜てください seperti instruksi langsung; 〜てもらえませんか (atau sopannya 〜ていただけませんか) memberi pilihan penolakan dengan halus.",
    },
    examples: [
      {
        segments: [
          { text: "すみません、この " },
          { text: "荷物", reading: "にもつ" },
          { text: "を " },
          { text: "持", reading: "も" },
          { text: "ってくれませんか。" },
        ],
        plainJp: "すみません、この にもつを もってくれませんか。",
        romaji: "Sumimasen, kono nimotsu o motte kuremasen ka.",
        indonesian: "Permisi, maukah Anda membantu membawakan barang ini?",
      },
      {
        segments: [
          { text: "写真を " },
          { text: "撮", reading: "と" },
          { text: "ってもらえませんか。" },
        ],
        plainJp: "しゃしんを とってもらえませんか。",
        romaji: "Shashin o totte moraemasen ka.",
        indonesian: "Bisakah Anda tolong mengambilkan foto saya?",
      },
    ],
    quizzes: [
      {
        id: "n4q-req",
        prompt: "Pilih kalimat halus untuk 'Bisakah tolong ajari cara baca kanji ini?':",
        beforeBlank: "この かんじの よみかたを ",
        afterBlank: "。",
        options: [
          { id: "a", label: "おしえてもらえませんか", isCorrect: true, explanation: "Benar! Bentuk-て + もらえませんか sangat alami untuk meminta tolong." },
          { id: "b", label: "おしえてあげませんか", isCorrect: false, explanation: "あげる berarti 'saya mengajari Anda', terbalik perannya." },
          { id: "c", label: "おしえますか", isCorrect: false, explanation: "Berarti menanyakan 'Apakah kamu mengajar?' secara harfiah." },
        ],
      },
    ],
    scramble: {
      promptId: "Susun permintaan bantuan di tempat wisata:",
      indonesianHint: "Permisi, bisakah tolong mengambilkan foto?",
      tokens: ["すみませんが、", "しゃしんを", "とって", "もらえませんか"],
      starIndex: 2,
      explanation: "とって + もらえませんか adalah frasa meminta tolong paling umum.",
    },
  },
];
