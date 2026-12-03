import { DokkaiPassage } from "@/types/learning";

export const DOKKAI_N4_DATA: DokkaiPassage[] = [
  {
    id: "dok-n4-1",
    tier: "n4",
    categoryBadge: "Email Kantor",
    titleJp: "来週の 会議の 時間について",
    titleId: "Email: Perubahan Waktu Rapat Minggu Depan",
    sentences: [
      {
        audioText: "やまださん、おつかれさまです。",
        indonesian: "Yamada-san, terima kasih atas kerja kerasnya.",
        tokens: [
          { text: "山田さん", reading: "やまださん", romaji: "Yamada-san", meaningId: "Sdr./Sdri. Yamada", partOfSpeech: "Nama", colorIdx: 0 },
          { text: "、" },
          { text: "お疲れ様です", reading: "おつかれさまです", romaji: "otsukaresama desu", meaningId: "Terima kasih atas kerja kerasnya (salam kantor)", grammarNote: "Salam standar antar rekan kerja di Jepang", partOfSpeech: "Ungkapan", colorIdx: 1 },
          { text: "。" },
        ],
      },
      {
        audioText: "らいしゅうの かいぎの じかんが かわることに なりました。",
        indonesian: "Diputuskan bahwa waktu rapat minggu depan mengalami perubahan.",
        tokens: [
          { text: "来週の", reading: "らいしゅうの", romaji: "raishuu no", meaningId: "Minggu depan (milik)", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "会議の", reading: "かいぎの", romaji: "kaigi no", meaningId: "Rapat", partOfSpeech: "Kata Benda", colorIdx: 1 },
          { text: "時間が", reading: "じかんが", romaji: "jikan ga", meaningId: "Waktu (subjek)", grammarNote: "Partikel が menandai subjek perubahan", partOfSpeech: "Kata Benda", colorIdx: 2 },
          { text: "変わる", reading: "かわる", romaji: "kawaru", meaningId: "Berubah (intransitif)", grammarNote: "変える = mengubah; 変わる = berubah sendiri", partOfSpeech: "KK Gol. 1", colorIdx: 3 },
          { text: "ことに なりました", reading: "ことに なりました", romaji: "koto ni narimashita", meaningId: "Telah diputuskan (oleh kantor/aturan)", grammarNote: "Pola N4: [KK Kamus] + ことになる", partOfSpeech: "Tata Bahasa N4", colorIdx: 4 },
          { text: "。" },
        ],
      },
      {
        audioText: "かようびの ごぜん じゅうじ でしたが、ごご にじに なりました。",
        indonesian: "Sebelumnya hari Selasa jam 10 pagi, namun diubah menjadi jam 2 siang.",
        tokens: [
          { text: "火曜日の", reading: "かようびの", romaji: "kayoubi no", meaningId: "Hari Selasa", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "午前十時", reading: "ごぜんじゅうじ", romaji: "gozen juuji", meaningId: "Pukul 10 pagi", partOfSpeech: "Waktu", colorIdx: 1 },
          { text: "でしたが、", reading: "でしたが、", romaji: "deshita ga,", meaningId: "tadinya..., tetapi", grammarNote: "が menyambungkan keadaan lama vs baru", partOfSpeech: "Penghubung", colorIdx: 2 },
          { text: "午後二時", reading: "ごごにじ", romaji: "gogo niji", meaningId: "Pukul 2 siang", partOfSpeech: "Waktu", colorIdx: 3 },
          { text: "に なりました。", reading: "に なりました。", romaji: "ni narimashita.", meaningId: "telah menjadi", partOfSpeech: "Kata Kerja", colorIdx: 4 },
        ],
      },
      {
        audioText: "かいぎの まえに、あたらしい しりょうを よんでおいて ください。",
        indonesian: "Sebelum rapat, tolong baca dokumen baru itu terlebih dahulu ya.",
        tokens: [
          { text: "会議の まえに、", reading: "かいぎの まえに、", romaji: "kaigi no mae ni,", meaningId: "Sebelum rapat", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "新しい", reading: "あたらしい", romaji: "atarashii", meaningId: "Baru", partOfSpeech: "Kata Sifat-i", colorIdx: 1 },
          { text: "資料を", reading: "しりょうを", romaji: "shiryou o", meaningId: "Dokumen / Materi", partOfSpeech: "Kata Benda", colorIdx: 2 },
          { text: "読んでおいて ください", reading: "よんでおいて ください", romaji: "yonde oite kudasai", meaningId: "Tolong baca lebih dulu sebagai persiapan", grammarNote: "Pola N4: [KK-て] + おく = persiapan sebelumnya", partOfSpeech: "Tata Bahasa N4", colorIdx: 3 },
          { text: "。" },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n4-1-q1",
        promptId: "Jam berapakah rapat minggu depan akhirnya akan diadakan?",
        options: [
          { id: "a", label: "Selasa pukul 10:00 pagi", isCorrect: false },
          { id: "b", label: "Selasa pukul 14:00 siang", isCorrect: true },
          { id: "c", label: "Rabu pukul 14:00 siang", isCorrect: false },
        ],
        explanation: "Jadwal awal adalah jam 10 pagi, lalu berubah menjadi 午後二時 (pukul 2 siang / 14:00).",
      },
      {
        id: "dok-n4-1-q2",
        promptId: "Apa yang diminta pengirim email sebelum rapat dimulai?",
        options: [
          { id: "a", label: "Membaca dokumen baru terlebih dahulu", isCorrect: true },
          { id: "b", label: "Mengirim balasan email pukul 2", isCorrect: false },
          { id: "c", label: "Memfotokopi laporan lama", isCorrect: false },
        ],
        explanation: "'新しい資料を読んでおいてください' = tolong baca dokumen baru sebagai persiapan.",
      },
    ],
  },
  {
    id: "dok-n4-2",
    tier: "n4",
    categoryBadge: "Pengumuman Stasiun",
    titleJp: "電車が 遅れています",
    titleId: "Pengumuman Kereta Mengalami Keterlambatan",
    sentences: [
      {
        audioText: "ただいま おおあめの ために、しんじゅくいきの でんしゃが おくれています。",
        indonesian: "Saat ini akibat hujan deras, kereta tujuan Shinjuku mengalami keterlambatan.",
        tokens: [
          { text: "ただいま", reading: "ただいま", romaji: "tadaima", meaningId: "Saat ini (bahasa resmi)", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "大雨の ために、", reading: "おおあめの ために、", romaji: "ooame no tame ni,", meaningId: "Akibat hujan deras", grammarNote: "[Bencana/Kondisi] + の + ために = akibat", partOfSpeech: "Tata Bahasa N4", colorIdx: 1 },
          { text: "新宿行きの", reading: "しんじゅくゆきの", romaji: "Shinjuku-yuki no", meaningId: "Tujuan Shinjuku", partOfSpeech: "Rute", colorIdx: 2 },
          { text: "電車が", reading: "でんしゃが", romaji: "densha ga", meaningId: "Kereta listrik", partOfSpeech: "Kata Benda", colorIdx: 3 },
          { text: "遅れています", reading: "おくれて います", romaji: "okurete imasu", meaningId: "Sedang terlambat", partOfSpeech: "KK Gol. 2", colorIdx: 4 },
          { text: "。" },
        ],
      },
      {
        audioText: "あと じゅっぷんぐらいで、さんばんせんに でんしゃが くる よていです。",
        indonesian: "Sekitar 10 menit lagi, kereta dijadwalkan tiba di peron jalur 3.",
        tokens: [
          { text: "あと 十分ぐらいで、", reading: "あと じゅっぷんぐらいで、", romaji: "ato juppun gurai de,", meaningId: "Dalam waktu sekitar 10 menit lagi", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "三番線に", reading: "さんばんせんに", romaji: "sanbansen ni", meaningId: "Di jalur peron 3", partOfSpeech: "Tempat", colorIdx: 1 },
          { text: "電車が", reading: "でんしゃが", romaji: "densha ga", meaningId: "Kereta", partOfSpeech: "Kata Benda", colorIdx: 2 },
          { text: "来る 予定です", reading: "くる よていです", romaji: "kuru yotei desu", meaningId: "Dijadwalkan datang", grammarNote: "Pola N4: [KK Kamus] + 予定です", partOfSpeech: "Tata Bahasa N4", colorIdx: 3 },
          { text: "。" },
        ],
      },
      {
        audioText: "お急ぎの かたは、ちかてつを ごりよう ください。",
        indonesian: "Bagi penumpang yang terburu-buru, silakan menggunakan kereta bawah tanah.",
        tokens: [
          { text: "お急ぎの 方は、", reading: "おいそぎの かたは、", romaji: "oisogi no kata wa,", meaningId: "Bagi Bapak/Ibu yang sedang buru-buru", grammarNote: "方 (かた) adalah bentuk sopan dari 人 (hito)", partOfSpeech: "Keigo N4", colorIdx: 0 },
          { text: "地下鉄を", reading: "ちかてつを", romaji: "chikatetsu o", meaningId: "Kereta bawah tanah", partOfSpeech: "Kata Benda", colorIdx: 1 },
          { text: "ご利用 ください", reading: "ごりよう ください", romaji: "goriyou kudasai", meaningId: "Silakan menggunakan (hormat)", grammarNote: "ご + [Kata Benda Kerja] + ください = keigo instruksi", partOfSpeech: "Keigo N4", colorIdx: 2 },
          { text: "。" },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n4-2-q1",
        promptId: "Mengapa kereta tujuan Shinjuku terlambat?",
        options: [
          { id: "a", label: "Karena hujan deras", isCorrect: true },
          { id: "b", label: "Karena ada salju lebat", isCorrect: false },
          { id: "c", label: "Karena pintu kereta rusak", isCorrect: false },
        ],
        explanation: "'大雨のために' berarti akibat hujan deras (大雨).",
      },
      {
        id: "dok-n4-2-q2",
        promptId: "Apa saran petugas bagi penumpang yang sedang tergesa-gesa?",
        options: [
          { id: "a", label: "Menunggu di jalur 3 selama 30 menit", isCorrect: false },
          { id: "b", label: "Menggunakan kereta bawah tanah (chikatetsu)", isCorrect: true },
          { id: "c", label: "Berjalan kaki menuju Shinjuku", isCorrect: false },
        ],
        explanation: "Pengumuman menyebutkan: 'お急ぎの方は、地下鉄をご利用ください'.",
      },
    ],
  },
  {
    id: "dok-n4-3",
    tier: "n4",
    categoryBadge: "Catatan Wisata",
    titleJp: "京都への 初めての 旅行",
    titleId: "Pertama Kalinya Berwisata ke Kyoto",
    sentences: [
      {
        audioText: "せんしゅう、ともだちと きょうとへ りょこうに いきました。",
        indonesian: "Minggu lalu saya pergi berwisata ke Kyoto bersama teman.",
        tokens: [
          { text: "先週、", reading: "せんしゅう、", romaji: "senshuu,", meaningId: "Minggu lalu", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "友達と", reading: "ともだちと", romaji: "tomodachi to", meaningId: "Bersama teman", partOfSpeech: "Kata Benda", colorIdx: 1 },
          { text: "京都へ", reading: "きょうとへ", romaji: "Kyouto e", meaningId: "Ke Kyoto", partOfSpeech: "Tempat", colorIdx: 2 },
          { text: "旅行に 行きました", reading: "りょこうに いきました", romaji: "ryokou ni ikimashita", meaningId: "Pergi berwisata", grammarNote: "[KB Aktivitas] + に 行く = pergi untuk ...", partOfSpeech: "Tata Bahasa", colorIdx: 3 },
          { text: "。" },
        ],
      },
      {
        audioText: "おおきい おてらを みたり、おいしい おちゃを のんだり しました。",
        indonesian: "Kami melakukan hal seperti melihat kuil besar dan minum teh yang lezat.",
        tokens: [
          { text: "大きい お寺を", reading: "おおきい おてらを", romaji: "ookii otera o", meaningId: "Kuil Buddha yang besar", partOfSpeech: "Objek", colorIdx: 0 },
          { text: "見たり、", reading: "みたり、", romaji: "mitari,", meaningId: "melihat-lihat (antara lain)", grammarNote: "Pola 〜たり〜たりする untuk mendaftar contoh aktivitas", partOfSpeech: "Tata Bahasa N4", colorIdx: 1 },
          { text: "美味しい お茶を", reading: "おいしい おちゃを", romaji: "oishii ocha o", meaningId: "Teh yang lezat", partOfSpeech: "Objek", colorIdx: 2 },
          { text: "飲んだり しました", reading: "のんだり しました", romaji: "nondari shimashita", meaningId: "minum dan lain-lain", partOfSpeech: "Tata Bahasa N4", colorIdx: 3 },
          { text: "。" },
        ],
      },
      {
        audioText: "きょうとの けしきが とても きれいだったので、しゃしんを たくさん とりました。",
        indonesian: "Karena pemandangan Kyoto sangat indah, saya mengambil banyak foto.",
        tokens: [
          { text: "京都の 景色が", reading: "きょうとの けしきが", romaji: "Kyouto no keshiki ga", meaningId: "Pemandangan Kyoto", partOfSpeech: "Kata Benda", colorIdx: 0 },
          { text: "とても きれいだったので、", reading: "とても きれいだったので、", romaji: "totemo kirei datta node,", meaningId: "karena sangat indah", grammarNote: "Lampau sifat-na: きれいだった + ので", partOfSpeech: "Tata Bahasa N4", colorIdx: 1 },
          { text: "写真を", reading: "しゃしんを", romaji: "shashin o", meaningId: "Foto", partOfSpeech: "Kata Benda", colorIdx: 2 },
          { text: "たくさん 撮りました", reading: "たくさん とりました", romaji: "takusan torimashita", meaningId: "banyak mengambil (foto)", partOfSpeech: "Kata Kerja", colorIdx: 3 },
          { text: "。" },
        ],
      },
      {
        audioText: "みちを あるきすぎて あしが いたく なりましたが、とても たのしかったです。",
        indonesian: "Meski kaki menjadi sakit karena terlalu banyak berjalan, perjalanan itu sangat menyenangkan.",
        tokens: [
          { text: "道を", reading: "みちを", romaji: "michi o", meaningId: "Jalan", partOfSpeech: "Kata Benda", colorIdx: 0 },
          { text: "歩きすぎて", reading: "あるきすぎて", romaji: "arukisugite", meaningId: "terlalu banyak berjalan", grammarNote: "あるき(ます) + すぎる = terlalu banyak jalan", partOfSpeech: "Tata Bahasa N4", colorIdx: 1 },
          { text: "足が 痛く なりましたが、", reading: "あしが いたく なりましたが、", romaji: "ashi ga itaku narimashita ga,", meaningId: "kaki menjadi sakit tetapi", partOfSpeech: "Sebab-Akibat", colorIdx: 2 },
          { text: "とても 楽しかったです", reading: "とても たのしかったです", romaji: "totemo tanoshikatta desu", meaningId: "sangat menyenangkan", partOfSpeech: "Kata Sifat-i", colorIdx: 3 },
          { text: "。" },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n4-3-q1",
        promptId: "Mengapa kaki penulis menjadi terasa sakit saat berwisata di Kyoto?",
        options: [
          { id: "a", label: "Karena terlalu banyak berjalan kaki", isCorrect: true },
          { id: "b", label: "Karena jatuh di tangga kuil", isCorrect: false },
          { id: "c", label: "Karena cuaca sangat dingin", isCorrect: false },
        ],
        explanation: "Tertulis '道を歩きすぎて足が痛くなりました' = sakit kaki karena terlalu banyak jalan kaki.",
      },
      {
        id: "dok-n4-3-q2",
        promptId: "Apa yang dilakukan penulis karena pemandangan Kyoto indah?",
        options: [
          { id: "a", label: "Mengambil banyak foto", isCorrect: true },
          { id: "b", label: "Membeli oleh-oleh untuk keluarga", isCorrect: false },
          { id: "c", label: "Menginap seminggu lagi", isCorrect: false },
        ],
        explanation: "'景色がとてもきれいだったので、写真をたくさん撮りました' = karena indah, mengambil banyak foto.",
      },
    ],
  },
  {
    id: "dok-n4-4",
    tier: "n4",
    categoryBadge: "Klinik & Obat",
    titleJp: "風邪を 引いた とき",
    titleId: "Instruksi Dokter Saat Masuk Angin",
    sentences: [
      {
        audioText: "きのうから のどが いたくて ねつも あるので、びょういんへ いきました。",
        indonesian: "Karena sejak kemarin tenggorokan sakit dan ada demam juga, saya pergi ke rumah sakit.",
        tokens: [
          { text: "昨日から", reading: "きのうから", romaji: "kinou kara", meaningId: "Sejak kemarin", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "のどが 痛くて", reading: "のどが いたくて", romaji: "nodo ga itakute", meaningId: "tenggorokan sakit dan", partOfSpeech: "Kata Sifat-i", colorIdx: 1 },
          { text: "熱も あるので、", reading: "ねつも あるので、", romaji: "netsu mo aru node,", meaningId: "karena ada demam juga", grammarNote: "〜ので menyatakan alasan objektif ke klinik", partOfSpeech: "Tata Bahasa N4", colorIdx: 2 },
          { text: "病院へ 行きました", reading: "びょういんへ いきました", romaji: "byouin e ikimashita", meaningId: "pergi ke rumah sakit", partOfSpeech: "Kata Kerja", colorIdx: 3 },
          { text: "。" },
        ],
      },
      {
        audioText: "おいしゃさんに 「この くすりを ごはんの あとで のんで ください」と いわれました。",
        indonesian: "Dokter berkata kepada saya: 'Tolong minum obat ini setelah makan'.",
        tokens: [
          { text: "お医者さんに", reading: "おいしゃさんに", romaji: "oisha-san ni", meaningId: "Oleh/Kepada dokter", grammarNote: "Bentuk pasif 言われる menandai sumber ucapan dengan に", partOfSpeech: "Tata Bahasa N4", colorIdx: 0 },
          { text: "「この 薬を", reading: "「この くすりを", romaji: "'kono kusuri o", meaningId: "Obat ini", partOfSpeech: "Kata Benda", colorIdx: 1 },
          { text: "ごはんの あとで", reading: "ごはんの あとで", romaji: "gohan no ato de", meaningId: "setelah makan", grammarNote: "[KB] + の あとで = setelah...", partOfSpeech: "Tata Bahasa N4", colorIdx: 2 },
          { text: "飲んで ください」", reading: "のんで ください」", romaji: "nonde kudasai'", meaningId: "tolong minum", partOfSpeech: "Permintaan", colorIdx: 3 },
          { text: "と 言われました", reading: "と いわれました", romaji: "to iwaremashita", meaningId: "diberitahu / dikatakan (pasif)", partOfSpeech: "Pasif N4", colorIdx: 4 },
          { text: "。" },
        ],
      },
      {
        audioText: "おふろには はいらなくても いいですが、きょうは はやく ねたほうが いいです。",
        indonesian: "Hari ini tidak harus berendam mandi, tetapi sebaiknya Anda tidur lebih awal.",
        tokens: [
          { text: "お風呂には", reading: "おふろには", romaji: "ofuro ni wa", meaningId: "Masuk bak mandi", partOfSpeech: "Kata Benda", colorIdx: 0 },
          { text: "入らなくても いいですが、", reading: "はいらなくても いいですが、", romaji: "hairanakutemo ii desu ga,", meaningId: "tidak harus mandi namun", grammarNote: "Pola N4: [Bentuk-ない] + くてもいい = tidak perlu", partOfSpeech: "Tata Bahasa N4", colorIdx: 1 },
          { text: "今日は", reading: "きょうは", romaji: "kyou wa", meaningId: "hari ini", partOfSpeech: "Waktu", colorIdx: 2 },
          { text: "早く 寝たほうが いいです", reading: "はやく ねたほうが いいです", romaji: "hayaku neta hou ga ii desu", meaningId: "sebaiknya tidur cepat", grammarNote: "Pola N4: [KK-た] + ほうがいい = saran", partOfSpeech: "Tata Bahasa N4", colorIdx: 3 },
          { text: "。" },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n4-4-q1",
        promptId: "Kapan obat dari dokter harus diminum?",
        options: [
          { id: "a", label: "Sebelum makan pagi saja", isCorrect: false },
          { id: "b", label: "Setelah makan", isCorrect: true },
          { id: "c", label: "Tepat sebelum mandi", isCorrect: false },
        ],
        explanation: "'ごはんの あとで 飲んでください' = tolong minum setelah makan.",
      },
      {
        id: "dok-n4-4-q2",
        promptId: "Manakah pernyataan yang sesuai dengan saran dokter?",
        options: [
          { id: "a", label: "Dilarang keras tidur sebelum jam 11", isCorrect: false },
          { id: "b", label: "Harus mandi air dingin agar demam turun", isCorrect: false },
          { id: "c", label: "Tidak harus mandi dan sebaiknya tidur lebih awal", isCorrect: true },
        ],
        explanation: "入らなくてもいい = tidak harus masuk bak mandi; 早く寝たほうがいい = sebaiknya cepat tidur.",
      },
    ],
  },
  {
    id: "dok-n4-5",
    tier: "n4",
    categoryBadge: "Memo Diskon Toko",
    titleJp: "スーパーの セールの お知(し)らせ",
    titleId: "Pengumuman Diskon Supermarket",
    sentences: [
      {
        audioText: "こんしゅうの どようびは、やさいと くだものが にじゅっぱーせんと やすくなります。",
        indonesian: "Sabtu minggu ini, sayuran dan buah-buahan akan menjadi lebih murah 20 persen.",
        tokens: [
          { text: "今週の 土曜日は、", reading: "こんしゅうの どようびは、", romaji: "konshuu no doyoubi wa,", meaningId: "Sabtu minggu ini", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "野菜と 果物が", reading: "やさいと くだものが", romaji: "yasai to kudamono ga", meaningId: "Sayuran dan buah-buahan", partOfSpeech: "Kata Benda", colorIdx: 1 },
          { text: "20% 安く なります", reading: "にじゅっぱーせんと やすく なります", romaji: "nijuppaasento yasuku narimasu", meaningId: "menjadi murah 20%", grammarNote: "安い → 安くなる", partOfSpeech: "Perubahan", colorIdx: 2 },
          { text: "。" },
        ],
      },
      {
        audioText: "ただし、あさ じゅうじから じゅうにじまでしか やすく なりません。",
        indonesian: "Namun, harga diskonnya hanya berlaku dari jam 10 pagi sampai jam 12 siang saja.",
        tokens: [
          { text: "ただし、", reading: "ただし、", romaji: "tadashi,", meaningId: "Akan tetapi / Dengan catatan", partOfSpeech: "Penghubung", colorIdx: 0 },
          { text: "朝 十時から 十二時まで", reading: "あさ じゅうじから じゅうにじまで", romaji: "asa juuji kara juuniji made", meaningId: "dari jam 10 pagi hingga 12 siang", partOfSpeech: "Waktu", colorIdx: 1 },
          { text: "しか", reading: "しか", romaji: "shika", meaningId: "hanya (wajib diikuti negatif)", grammarNote: "Pola N4: 〜しか〜ない = hanya terbatas segini", partOfSpeech: "Tata Bahasa N4", colorIdx: 2 },
          { text: "安く なりません", reading: "やすく なりません", romaji: "yasuku narimasen", meaningId: "tidak menjadi murah (pasangan しか)", partOfSpeech: "Negatif", colorIdx: 3 },
          { text: "。" },
        ],
      },
      {
        audioText: "ぜひ はやめに おみせへ おこしください。",
        indonesian: "Silakan datang ke toko lebih awal sebelum kehabisan.",
        tokens: [
          { text: "ぜひ", reading: "ぜひ", romaji: "zehi", meaningId: "Pastikan / Sangat diharapkan", partOfSpeech: "Keterangan", colorIdx: 0 },
          { text: "早めに", reading: "はやめに", romaji: "hayame ni", meaningId: "Lebih awal sedikit", partOfSpeech: "Keterangan", colorIdx: 1 },
          { text: "お店へ", reading: "おみせへ", romaji: "omise e", meaningId: "Ke toko", partOfSpeech: "Tempat", colorIdx: 2 },
          { text: "お越しください", reading: "おこしください", romaji: "okoshi kudasai", meaningId: "Silakan datang berkunjung (hormat)", grammarNote: "Keigo hormat untuk 来てください di iklan toko", partOfSpeech: "Keigo N4", colorIdx: 3 },
          { text: "。" },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n4-5-q1",
        promptId: "Jam berapakah pelanggan bisa mendapatkan diskon 20% sayuran?",
        options: [
          { id: "a", label: "Sepanjang hari Sabtu", isCorrect: false },
          { id: "b", label: "Hanya pukul 10:00–12:00 siang", isCorrect: true },
          { id: "c", label: "Setelah pukul 12:00 siang hingga malam", isCorrect: false },
        ],
        explanation: "'朝十時から十二時までしか安くなりません' = hanya diskon pada jam 10–12 saja.",
      },
    ],
  },
  {
    id: "dok-n4-6",
    tier: "n4",
    categoryBadge: "Dialog Part-Time",
    titleJp: "アルバイトの 面接の 前(まえ)に",
    titleId: "Dialog Persiapan Wawancara Kerja Paruh Waktu",
    sentences: [
      {
        audioText: "「あした、コンビニの アルバイトの めんせつを うけるんです。」",
        indonesian: "'Besok saya akan mengikuti wawancara kerja part-time di minimarket.'",
        tokens: [
          { text: "「明日、", reading: "「あした、", romaji: "'Ashita,", meaningId: "Besok", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "コンビニの アルバイトの", reading: "コンビニの アルバイトの", romaji: "konbini no arubaito no", meaningId: "kerja paruh waktu minimarket", partOfSpeech: "Kata Benda", colorIdx: 1 },
          { text: "面接を", reading: "めんせつを", romaji: "mensetsu o", meaningId: "wawancara", partOfSpeech: "Kata Benda", colorIdx: 2 },
          { text: "受けるんです」", reading: "うけるんです」", romaji: "ukeru ndesu'", meaningId: "akan mengikuti (menjelaskan situasi)", grammarNote: "〜んです memberi tahu latar belakang kabar", partOfSpeech: "Tata Bahasa N4", colorIdx: 3 },
        ],
      },
      {
        audioText: "「そうですか。けんしょうや ていねいな ことばも すこし おぼえておいたほうが いいですよ。」",
        indonesian: "'Oh ya? Sebaiknya kamu juga menghafal sedikit ungkapan hormat dan kata-kata sopan terlebih dahulu lho.'",
        tokens: [
          { text: "「そうですか。", reading: "「そうですか。", romaji: "'Sou desu ka.", meaningId: "Oh begitu ya.", partOfSpeech: "Respons", colorIdx: 0 },
          { text: "丁寧な 言葉も", reading: "ていねいな ことばも", romaji: "teinei na kotoba mo", meaningId: "kata-kata yang sopan juga", partOfSpeech: "Kata Benda", colorIdx: 1 },
          { text: "少し", reading: "すこし", romaji: "sukoshi", meaningId: "sedikit", partOfSpeech: "Keterangan", colorIdx: 2 },
          { text: "覚えておいたほうが いいですよ」", reading: "おぼえておいたほうが いいですよ」", romaji: "oboete oita hou ga ii desu yo'", meaningId: "sebaiknya dihafal lebih dulu", grammarNote: "Gabungan 〜ておく (persiapan) + 〜たほうがいい (saran)", partOfSpeech: "Tata Bahasa N4", colorIdx: 3 },
        ],
      },
      {
        audioText: "「はい、しんぱいですが、がんばってみます！」",
        indonesian: "'Baik, meski khawatir, saya akan mencoba berjuang sebaik mungkin!'",
        tokens: [
          { text: "「はい、", reading: "「はい、", romaji: "'Hai,", meaningId: "Baik", partOfSpeech: "Respons", colorIdx: 0 },
          { text: "心配ですが、", reading: "しんぱいですが、", romaji: "shinpai desu ga,", meaningId: "meski khawatir, tetapi", partOfSpeech: "Kata Sifat-na", colorIdx: 1 },
          { text: "頑張ってみます」", reading: "がんばってみます」", romaji: "ganbatte mimasu'", meaningId: "akan mencoba berusaha", grammarNote: "〜てみる = mencoba melakukan", partOfSpeech: "Tata Bahasa N4", colorIdx: 2 },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n4-6-q1",
        promptId: "Apa saran teman sebelum pembicara mengikuti wawancara kerja?",
        options: [
          { id: "a", label: "Sebaiknya menghafal kata-kata sopan lebih dulu", isCorrect: true },
          { id: "b", label: "Sebaiknya tidak usah bekerja paruh waktu", isCorrect: false },
          { id: "c", label: "Sebaiknya membawa kamera ke minimarket", isCorrect: false },
        ],
        explanation: "'丁寧な言葉も少し覚えておいたほうがいいですよ' = sebaiknya hafalkan sedikit kata-kata sopan terlebih dahulu.",
      },
    ],
  },
];
