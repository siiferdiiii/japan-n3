import { DokkaiPassage } from "@/types/learning";

export const DOKKAI_N3_DATA: DokkaiPassage[] = [
  {
    id: "dok-n3-1",
    tier: "n3",
    categoryBadge: "Artikel Opini",
    titleJp: "テレワークの 広がりと これからの 働き方",
    titleId: "Meluasnya Kerja Jarak Jauh & Gaya Kerja Masa Depan",
    sentences: [
      {
        audioText: "さいきん、かいしゃに いかずに いえで はたらく「テレワーク」が ふえてきました。",
        indonesian: "Akhir-akhir ini, 'telework' yaitu bekerja dari rumah tanpa pergi ke kantor semakin bertambah.",
        tokens: [
          { text: "最近、", reading: "さいきん、", romaji: "saikin,", meaningId: "Akhir-akhir ini", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "会社に 行かずに", reading: "かいしゃに いかずに", romaji: "kaisha ni ikazu ni", meaningId: "tanpa pergi ke kantor", grammarNote: "Bentuk-ない (行かない) → 行かずに = tanpa melakukan...", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "家で 働く", reading: "いえで はたらく", romaji: "ie de hataraku", meaningId: "bekerja di rumah", partOfSpeech: "Kata Kerja", colorIdx: 2 },
          { text: "「テレワーク」が", reading: "「テレワーク」が", romaji: "\"terewaaku\" ga", meaningId: "'Telework' (subjek)", partOfSpeech: "Istilah", colorIdx: 3 },
          { text: "増えてきました。", reading: "ふえてきました。", romaji: "fuete kimashita.", meaningId: "semakin bertambah (hingga sekarang)", grammarNote: "〜てくる menandakan tren yang terus berkembang hingga kini", partOfSpeech: "Tata Bahasa N3", colorIdx: 4 },
        ],
      },
      {
        audioText: "つうきんじかんが なくなる おかげで、かぞくと すごす じかんが ふえるという メリットが あります。",
        indonesian: "Berkat hilangnya waktu perjalanan kerja, terdapat keuntungan bahwa waktu bersama keluarga bertambah.",
        tokens: [
          { text: "通勤時間が", reading: "つうきんじかんが", romaji: "tsuukin jikan ga", meaningId: "Waktu komuter / perjalanan ke kantor", partOfSpeech: "Kata Benda", colorIdx: 0 },
          { text: "なくなる おかげで、", reading: "なくなる おかげで、", romaji: "nakunaru okage de,", meaningId: "berkat tidak adanya / hilangnya...", grammarNote: "Pola N3: 〜おかげで = sebab yang membawa akibat positif", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "家族と 過ごす 時間が", reading: "かぞくと すごす じかんが", romaji: "kazoku to sugosu jikan ga", meaningId: "waktu yang dihabiskan bersama keluarga", partOfSpeech: "Frasa KB", colorIdx: 2 },
          { text: "増えるという メリットが あります。", reading: "ふえるという メリットが あります。", romaji: "fueru to iu meritto ga arimasu.", meaningId: "ada kelebihan berupa bertambahnya...", grammarNote: "〜という = definisi/penjelas isi kata benda di belakangnya", partOfSpeech: "Tata Bahasa N3", colorIdx: 3 },
        ],
      },
      {
        audioText: "いっぽうで、どうりょうと ちょくせつ そうだんしにくいという もんだいも あります。",
        indonesian: "Di sisi lain, ada juga masalah berupa sulitnya berdiskusi langsung dengan rekan kerja.",
        tokens: [
          { text: "一方で、", reading: "いっぽうで、", romaji: "ippou de,", meaningId: "Di sisi lain / Sebaliknya", grammarNote: "Penghubung N3 membandingkan sisi berlawanan", partOfSpeech: "Penghubung", colorIdx: 0 },
          { text: "同僚と", reading: "どうりょうと", romaji: "douryou to", meaningId: "dengan rekan kerja", partOfSpeech: "Kata Benda", colorIdx: 1 },
          { text: "直接", reading: "ちょくせつ", romaji: "chokusetsu", meaningId: "secara langsung", partOfSpeech: "Keterangan", colorIdx: 2 },
          { text: "相談しにくいという", reading: "そうだんしにくいという", romaji: "soudan shinikui to iu", meaningId: "yang disebut sulit diajak konsultasi", grammarNote: "KK-ます + にくい = sulit dilakukan", partOfSpeech: "Tata Bahasa N4/N3", colorIdx: 3 },
          { text: "問題も あります。", reading: "もんだいも あります。", romaji: "mondai mo arimasu.", meaningId: "masalah juga ada", partOfSpeech: "Kata Benda", colorIdx: 4 },
        ],
      },
      {
        audioText: "そのため、オンライン かいぎを つうじて、こまめに れんらくを とるように している かいしゃが おおいです。",
        indonesian: "Oleh karena itu, banyak perusahaan yang melalui rapat daring berusaha saling berkomunikasi secara rutin dan teratur.",
        tokens: [
          { text: "そのため、", reading: "そのため、", romaji: "sono tame,", meaningId: "Oleh karena itu", partOfSpeech: "Penghubung", colorIdx: 0 },
          { text: "オンライン会議を 通じて、", reading: "オンラインかいぎを つうじて、", romaji: "onrain kaigi o tsuujite,", meaningId: "melalui rapat online", grammarNote: "Pola N3: 〜を通じて = lewat perantara...", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "こまめに 連絡を", reading: "こまめに れんらくを", romaji: "komame ni renraku o", meaningId: "komunikasi secara sering/telaten", partOfSpeech: "Frasa KK", colorIdx: 2 },
          { text: "とるように している", reading: "とるように している", romaji: "toru you ni shiteiru", meaningId: "berusaha menjaga kebiasaan saling berhubungan", grammarNote: "Pola N3: 〜ようにしている = berusaha membiasakan", partOfSpeech: "Tata Bahasa N3", colorIdx: 3 },
          { text: "会社が 多いです。", reading: "かいしゃが おおいです。", romaji: "kaisha ga ooi desu.", meaningId: "banyak perusahaan (yang melakukan hal itu)", partOfSpeech: "Kata Sifat-i", colorIdx: 4 },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n3-1-q1",
        promptId: "Apa kelebihan telework yang disebutkan dalam bacaan?",
        options: [
          { id: "a", label: "Gaji otomatis naik dua kali lipat setiap bulan", isCorrect: false },
          { id: "b", label: "Waktu bersama keluarga bertambah karena tidak perlu perjalanan ke kantor", isCorrect: true },
          { id: "c", label: "Tidak perlu berkomunikasi sama sekali dengan rekan kerja", isCorrect: false },
        ],
        explanation: "Paragraf menyatakan '通勤時間がなくなるおかげで、家族と過ごす時間が増える'.",
      },
      {
        id: "dok-n3-1-q2",
        promptId: "Upaya apa yang dilakukan perusahaan untuk mengatasi sisi negatif telework?",
        options: [
          { id: "a", label: "Berusaha rutin berkomunikasi melalui rapat online", isCorrect: true },
          { id: "b", label: "Melarang karyawan memiliki keluarga di rumah", isCorrect: false },
          { id: "c", label: "Menghapus semua rapat internal selamanya", isCorrect: false },
        ],
        explanation: "Kalimat terakhir menjelaskan 'オンライン会議を通じて、こまめに連絡をとるようにしている'.",
      },
    ],
  },
  {
    id: "dok-n3-2",
    tier: "n3",
    categoryBadge: "Email Bisnis",
    titleJp: "社内システムの メンテナンスと 提出期限のお願い",
    titleId: "Pemeliharaan Sistem Kantor & Pengingat Batas Dokumen",
    sentences: [
      {
        audioText: "しゃいんの みなさま、おつかれさまです。じょうほうシステムぶの さとみです。",
        indonesian: "Kepada seluruh karyawan, terima kasih atas kerja kerasnya. Saya Satomi dari Departemen Sistem Informasi.",
        tokens: [
          { text: "社員の 皆様、", reading: "しゃいんの みなさま、", romaji: "shain no minasama,", meaningId: "Kepada seluruh karyawan yang terhormat", partOfSpeech: "Sapaan Bisnis", colorIdx: 0 },
          { text: "お疲れ様です。", reading: "おつかれさまです。", romaji: "otsukaresama desu.", meaningId: "Terima kasih atas kerja kerasnya", partOfSpeech: "Salam Kantor", colorIdx: 1 },
          { text: "情報システム部の", reading: "じょうほうシステムぶの", romaji: "jouhou shisutemu-bu no", meaningId: "dari Bagian Sistem Informasi", partOfSpeech: "Departemen", colorIdx: 2 },
          { text: "さとみです。", reading: "さとみです。", romaji: "Satomi desu.", meaningId: "saya Satomi", partOfSpeech: "Nama", colorIdx: 3 },
        ],
      },
      {
        audioText: "こんしゅうの きんようびの よる じゅうじから 翌朝 ごじまで、社内システムの メンテナンスを おこなうことに なりました。",
        indonesian: "Telah ditetapkan bahwa pemeliharaan sistem internal akan dilaksanakan mulai Jumat malam pukul 22.00 hingga keesokan paginya pukul 05.00.",
        tokens: [
          { text: "今週の 金曜日の 夜10時から", reading: "こんしゅうの きんようびの よる じゅうじから", romaji: "konshuu no kinyoubi no yoru juuji kara", meaningId: "Dari Jumat minggu ini pukul 10 malam", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "翌朝5時まで、", reading: "よくあさ ごじまで、", romaji: "yokuasa goji made,", meaningId: "hingga pagi keesokan harinya pukul 5", partOfSpeech: "Waktu", colorIdx: 1 },
          { text: "社内システムの メンテナンスを", reading: "しゃないシステムの メンテナンスを", romaji: "shanai shisutemu no mentenansu o", meaningId: "pemeliharaan sistem internal", partOfSpeech: "Objek", colorIdx: 2 },
          { text: "行うことに なりました。", reading: "おこなうことに なりました。", romaji: "okonau koto ni narimashita.", meaningId: "telah diputuskan akan dilaksanakan", grammarNote: "Pola N3: 〜ことになりました = ketetapan resmi perusahaan", partOfSpeech: "Tata Bahasa N3", colorIdx: 3 },
        ],
      },
      {
        audioText: "その じかんたいは システムを つかうことが できないため、けいひの しんせいは もくようびまでに すませて ください。",
        indonesian: "Karena selama rentang waktu tersebut sistem tidak dapat digunakan, harap selesaikan pengajuan klaim biaya paling lambat hari Kamis.",
        tokens: [
          { text: "その 時間帯は", reading: "その じかんたいは", romaji: "sono jikantai wa", meaningId: "Selama rentang waktu tersebut", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "使うことが できないため、", reading: "つかうことが できないため、", romaji: "tsukau koto ga dekinai tame,", meaningId: "karena tidak dapat digunakan", grammarNote: "〜ため (resmi) = oleh karena alasan...", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "経費の 申請は", reading: "けいひの しんせいは", romaji: "keihi no shinsei wa", meaningId: "pengajuan penggantian biaya kantor", partOfSpeech: "Istilah Bisnis", colorIdx: 2 },
          { text: "木曜日までに", reading: "もくようびまでに", romaji: "mokuyoubi made ni", meaningId: "paling lambat hari Kamis", grammarNote: "までに = batas akhir waktu", partOfSpeech: "Partikel Waktu", colorIdx: 3 },
          { text: "済ませて ください。", reading: "すませて ください。", romaji: "sumasete kudasai.", meaningId: "tolong tuntaskan", grammarNote: "済ませる (transitif) = menuntaskan", partOfSpeech: "Kata Kerja", colorIdx: 4 },
        ],
      },
      {
        audioText: "なお、メンテナンスに かんして ごしつもんが ございましたら、この メールに ごへんしん いただけませんか。",
        indonesian: "Selanjutnya, apabila terdapat pertanyaan terkait pemeliharaan, sudikah Anda membalas ke email ini?",
        tokens: [
          { text: "なお、", reading: "なお、", romaji: "nao,", meaningId: "Sebagai tambahan / Selanjutnya", partOfSpeech: "Penghubung Resmi", colorIdx: 0 },
          { text: "メンテナンスに 関して", reading: "メンテナンスに かんして", romaji: "mentenansu ni kanshite", meaningId: "terkait pemeliharaan", grammarNote: "Pola N3: 〜に関して = berkaitan dengan", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "ご質問が ございましたら、", reading: "ごしつもんが ございましたら、", romaji: "goshitsumon ga gozaimashitara,", meaningId: "apabila Anda memiliki pertanyaan", grammarNote: "ございます = bentuk sangat sopan (Teineigo) dari ある", partOfSpeech: "Keigo N3", colorIdx: 2 },
          { text: "ご返信 いただけませんか。", reading: "ごへんしん いただけませんか。", romaji: "gohenshin itadakemasen ka.", meaningId: "bisakah Anda membalasnya", grammarNote: "Pola N3: ご〜いただけませんか = mohon kesediaan sopan", partOfSpeech: "Keigo N3", colorIdx: 3 },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n3-2-q1",
        promptId: "Kapan karyawan paling lambat harus menyelesaikan pengajuan klaim biaya?",
        options: [
          { id: "a", label: "Hari Kamis sebelum pemeliharaan dimulai", isCorrect: true },
          { id: "b", label: "Hari Jumat pukul 23.00 malam", isCorrect: false },
          { id: "c", label: "Sabtu pagi pukul 05.00", isCorrect: false },
        ],
        explanation: "Tertulis jelas '経費の申請は 木曜日までに 済ませてください'.",
      },
      {
        id: "dok-n3-2-q2",
        promptId: "Mengapa sistem tidak bisa diakses pada Jumat pukul 22.00 hingga Sabtu pukul 05.00?",
        options: [
          { id: "a", label: "Karena kantor tutup selamanya", isCorrect: false },
          { id: "b", label: "Karena ada pemeliharaan sistem internal", isCorrect: true },
          { id: "c", label: "Karena departemen IT sedang berlibur", isCorrect: false },
        ],
        explanation: "Sistem sedang dalam pemeliharaan (メンテナンス) pada rentang waktu itu.",
      },
    ],
  },
  {
    id: "dok-n3-3",
    tier: "n3",
    categoryBadge: "Esai Sosial",
    titleJp: "プラスチックごみを 減らす 小さな 工夫",
    titleId: "Upaya Kecil Mengurangi Sampah Plastik",
    sentences: [
      {
        audioText: "スーパーや コンビニでは、マイバッグを もってくる ひとの かずが だいぶ ふえました。",
        indonesian: "Di supermarket maupun minimarket, jumlah orang yang membawa tas belanja sendiri sudah jauh bertambah.",
        tokens: [
          { text: "スーパーや コンビニでは、", reading: "スーパーや コンビニでは、", romaji: "suupaa ya konbini dewa,", meaningId: "Di supermarket dan konbini", partOfSpeech: "Tempat", colorIdx: 0 },
          { text: "マイバッグを 持ってくる", reading: "マイバッグを もってくる", romaji: "maibaggu o motte kuru", meaningId: "membawa tas pribadi sendiri", partOfSpeech: "Frasa KK", colorIdx: 1 },
          { text: "人の 数が", reading: "ひとの かずが", romaji: "hito no kazu ga", meaningId: "jumlah orang", partOfSpeech: "Kata Benda", colorIdx: 2 },
          { text: "だいぶ 増えました。", reading: "だいぶ ふえました。", romaji: "daibu fuemashita.", meaningId: "sudah cukup banyak bertambah", partOfSpeech: "Keterangan", colorIdx: 3 },
        ],
      },
      {
        audioText: "しかし、レジぶくろ だけでなく、じつは まいにち つかう ペットボトルや ようきの ごみも おおいのです。",
        indonesian: "Akan tetapi, bukan hanya kantong plastik kasir, sesungguhnya sampah botol plastik dan wadah yang dipakai setiap hari juga banyak.",
        tokens: [
          { text: "しかし、", reading: "しかし、", romaji: "shikashi,", meaningId: "Namun / Akan tetapi", partOfSpeech: "Penghubung", colorIdx: 0 },
          { text: "レジ袋 だけでなく、", reading: "レジぶくろ だけでなく、", romaji: "rejibukuro dake de naku,", meaningId: "bukan hanya kantong belanja kasir saja", grammarNote: "Pola N3: 〜だけでなく = tidak hanya X", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "実は 毎日 使う", reading: "じつは まいにち つかう", romaji: "jitsu wa mainichi tsukau", meaningId: "sebenarnya dipakai setiap hari", partOfSpeech: "Frasa", colorIdx: 2 },
          { text: "ペットボトルや 容器の", reading: "ペットボトルや ようきの", romaji: "pettobotoru ya youki no", meaningId: "botol PET dan wadah kemasan", partOfSpeech: "Kata Benda", colorIdx: 3 },
          { text: "ごみも 多いのです。", reading: "ごみも おおいのです。", romaji: "gomi mo ooi no desu.", meaningId: "sampahnya juga sangat banyak", grammarNote: "〜のです memberi penekanan penjelasan latar belakang", partOfSpeech: "Tata Bahasa", colorIdx: 4 },
        ],
      },
      {
        audioText: "むずかしい ことを いきなり やる ことは できなくても、すいとうを もちあるく ことは だれにでも できます。",
        indonesian: "Sekalipun tidak bisa langsung melakukan hal sulit sekaligus, membawa botol minum sendiri bisa dilakukan oleh siapa pun.",
        tokens: [
          { text: "難しい ことを", reading: "むずかしい ことを", romaji: "muzukashii koto o", meaningId: "hal yang sulit", partOfSpeech: "Frasa KB", colorIdx: 0 },
          { text: "いきなり やることは", reading: "いきなり やることは", romaji: "ikinari yaru koto wa", meaningId: "melakukannya secara mendadak/langsung", partOfSpeech: "Keterangan", colorIdx: 1 },
          { text: "できなくても、", reading: "できなくても、", romaji: "dekinakutemo,", meaningId: "walaupun belum bisa", grammarNote: "ても = meskipun...", partOfSpeech: "Tata Bahasa", colorIdx: 2 },
          { text: "水筒を 持ち歩く ことは", reading: "すいとうを もちあるく ことは", romaji: "suitou o mochiaruku koto wa", meaningId: "membawa-bawa botol minum ke mana-mana", partOfSpeech: "Frasa KK", colorIdx: 3 },
          { text: "誰にでも できます。", reading: "だれにでも できます。", romaji: "dare ni demo dekimasu.", meaningId: "bisa dilakukan oleh siapa saja", grammarNote: "Kata tanya + でも = siapa saja/apa saja", partOfSpeech: "Tata Bahasa N3", colorIdx: 4 },
        ],
      },
      {
        audioText: "一人ひとりの 小さな 努力を つづけていくことが、かんきょうを まもることに つながるはずだ。",
        indonesian: "Terus melanjutkan usaha kecil dari setiap individu pastilah terhubung pada menjaga kelestarian lingkungan.",
        tokens: [
          { text: "一人ひとりの 小さな 努力を", reading: "ひとりひとりの ちいさな どりょくを", romaji: "hitorihitori no chiisana doryoku o", meaningId: "usaha kecil masing-masing orang", partOfSpeech: "Frasa KB", colorIdx: 0 },
          { text: "続けていくことが、", reading: "つづけていくことが、", romaji: "tsuzukete iku koto ga,", meaningId: "terus melanjutkan (ke masa depan)", grammarNote: "〜ていく = terus berlanjut ke masa mendatang", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "環境を 守ることに", reading: "かんきょうを まもることに", romaji: "kankyou o mamoru koto ni", meaningId: "pada hal menjaga lingkungan", partOfSpeech: "Frasa KK", colorIdx: 2 },
          { text: "つながるはずだ。", reading: "つながるはずだ。", romaji: "tsunagaru hazu da.", meaningId: "seharusnya/pasti akan berdampak tersambung", grammarNote: "はずだ = keyakinan logis", partOfSpeech: "Tata Bahasa N3", colorIdx: 3 },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n3-3-q1",
        promptId: "Menurut penulis, langkah praktis apa yang bisa langsung dimulai oleh siapa saja?",
        options: [
          { id: "a", label: "Membawa botol minum sendiri (suitoo) saat beraktivitas", isCorrect: true },
          { id: "b", label: "Berhenti berbelanja ke semua minimarket", isCorrect: false },
          { id: "c", label: "Membangun pabrik daur ulang sendiri di rumah", isCorrect: false },
        ],
        explanation: "Paragraf ke-3 menyebut '水筒を持ち歩くことは誰にでもできます'.",
      },
      {
        id: "dok-n3-3-q2",
        promptId: "Pesan utama dari esai ini adalah:",
        options: [
          { id: "a", label: "Usaha kecil tiap orang yang konsisten akan membantu melindungi lingkungan", isCorrect: true },
          { id: "b", label: "Membawa tas belanja pribadi sama sekali tidak ada gunanya", isCorrect: false },
          { id: "c", label: "Sampah plastik tidak berpengaruh terhadap alam", isCorrect: false },
        ],
        explanation: "Kalimat penutup menyimpulkan pentingnya usaha kecil berkelanjutan tiap individu.",
      },
    ],
  },
  {
    id: "dok-n3-4",
    tier: "n3",
    categoryBadge: "Pengumuman Publik",
    titleJp: "市民図書館の 工事による 一時休館について",
    titleId: "Pemberitahuan Penutupan Sementara Perpustakaan Kota",
    sentences: [
      {
        audioText: "いつも しみんとしょかんを ごりよういただき、まことに ありがとうございます。",
        indonesian: "Terima kasih banyak karena Anda selalu menggunakan Perpustakaan Kota.",
        tokens: [
          { text: "いつも 市民図書館を", reading: "いつも しみんとしょかんを", romaji: "itsumo shimin toshokan o", meaningId: "selalu menggunakan Perpustakaan Warga", partOfSpeech: "Objek", colorIdx: 0 },
          { text: "ご利用いただき、", reading: "ごりよういただき、", romaji: "goriyou itadaki,", meaningId: "terima kasih telah berkenan memakai", grammarNote: "Keigo N3: ご + 利用 + いただき", partOfSpeech: "Keigo N3", colorIdx: 1 },
          { text: "誠に ありがとうございます。", reading: "まことに ありがとうございます。", romaji: "makoto ni arigatou gozaimasu.", meaningId: "kami ucapkan terima kasih sebesar-besarnya", partOfSpeech: "Salam Formal", colorIdx: 2 },
        ],
      },
      {
        audioText: "エアコンの 取り替え工事のため、来月 1日から 15日まで きゅうかんと させていただきます。",
        indonesian: "Karena pengerjaan penggantian pendingin udara, mulai tanggal 1 hingga 15 bulan depan kami izin menutup sementara perpustakaan.",
        tokens: [
          { text: "エアコンの 取り替え工事のため、", reading: "エアコンの とりかえこうじのため、", romaji: "eakon no torikae kouji no tame,", meaningId: "karena proyek penggantian AC", grammarNote: "KB + のため = sebab resmi", partOfSpeech: "Tata Bahasa N3", colorIdx: 0 },
          { text: "来月 1日から 15日まで", reading: "らいげつ ついたちから じゅうごにちまで", romaji: "raigetsu tsuitachi kara juugonichi made", meaningId: "dari tanggal 1 sampai 15 bulan depan", partOfSpeech: "Rentang Waktu", colorIdx: 1 },
          { text: "休館と させていただきます。", reading: "きゅうかんと させていただきます。", romaji: "kyuukan to sasete itadakimasu.", meaningId: "kami mohon izin menutup gedung sementara", grammarNote: "Keigo N3: 〜させていただきます", partOfSpeech: "Keigo N3", colorIdx: 2 },
        ],
      },
      {
        audioText: "きゅうかんちゅうも げんかんの ブックポストへ ほんを かえすことは できますが、CDは いれないよう おねがいします。",
        indonesian: "Selama tutup pun Anda dapat mengembalikan buku melalui kotak pengembalian di pintu depan, tetapi harap jangan memasukkan CD.",
        tokens: [
          { text: "休館中も", reading: "きゅうかんちゅうも", romaji: "kyuukanchuu mo", meaningId: "Selama masa tutup pun", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "本を 返すことは できますが、", reading: "ほんを かえすことは できますが、", romaji: "hon o kaesu koto wa dekimasu ga,", meaningId: "bisa mengembalikan buku, tetapi...", partOfSpeech: "Kontras", colorIdx: 1 },
          { text: "CDは 入れないよう お願いします。", reading: "CDは いれないよう おねがいします。", romaji: "CD wa irenai you onegai shimasu.", meaningId: "dimohon agar tidak memasukkan CD", grammarNote: "〜ないよう お願いします = permohonan sopan agar tidak...", partOfSpeech: "Tata Bahasa N3", colorIdx: 2 },
        ],
      },
      {
        audioText: "ごめいわくを おかけして もうしわけありませんが、ごりょうしょうのほど よろしく おねがいいたします。",
        indonesian: "Mohon maaf atas ketidaknyamanan ini, kami harap pengertiannya.",
        tokens: [
          { text: "ご迷惑を おかけして", reading: "ごめいわくを おかけして", romaji: "gomeiwaku o okake shite", meaningId: "telah merepotkan / menimbulkan ketidaknyamanan", partOfSpeech: "Ungkapan Resmi", colorIdx: 0 },
          { text: "申し訳ありませんが、", reading: "もうしわけありませんが、", romaji: "moushiwake arimasen ga,", meaningId: "mohon maaf sebesar-besarnya, tetapi", partOfSpeech: "Permintaan Maaf", colorIdx: 1 },
          { text: "ご了承のほど お願いいたします。", reading: "ごりょうしょうのほど おねがいいたします。", romaji: "goryoushou no hodo onegai itashimasu.", meaningId: "mohon pemakluman dan pengertiannya", partOfSpeech: "Penutup Resmi", colorIdx: 2 },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n3-4-q1",
        promptId: "Apa yang BOLEH dilakukan pengunjung saat perpustakaan tutup tanggal 1–15?",
        options: [
          { id: "a", label: "Memasukkan buku pinjaman ke kotak pengembalian (book post)", isCorrect: true },
          { id: "b", label: "Memasukkan CD ke dalam book post di pintu depan", isCorrect: false },
          { id: "c", label: "Membaca buku di ruang ber-AC selama masa perbaikan", isCorrect: false },
        ],
        explanation: "Buku boleh dikembalikan lewat book post, tetapi CD dilarang dimasukkan ke kotak tersebut.",
      },
      {
        id: "dok-n3-4-q2",
        promptId: "Mengapa perpustakaan ditutup sementara selama 15 hari?",
        options: [
          { id: "a", label: "Pekerjaan penggantian sistem pendingin udara (AC)", isCorrect: true },
          { id: "b", label: "Karena koleksi buku sedang dipindah permanen ke kota lain", isCorrect: false },
          { id: "c", label: "Karena hari libur nasional berturut-turut", isCorrect: false },
        ],
        explanation: "Disebutkan 'エアコンの取り替え工事のため' (karena pengerjaan ganti AC).",
      },
    ],
  },
  {
    id: "dok-n3-5",
    tier: "n3",
    categoryBadge: "Kolom Pengalaman",
    titleJp: "初めての 失敗が 教えてくれたこと",
    titleId: "Hal yang Diajarkan oleh Kegagalan Pertama",
    sentences: [
      {
        audioText: "しんじんの ころ、ぼくは じぶんの やりかただけで しごとを すすめようとして しまった。",
        indonesian: "Saat masih menjadi pegawai baru, saya malah mencoba menjalankan pekerjaan hanya dengan cara saya sendiri.",
        tokens: [
          { text: "新人の ころ、", reading: "しんじんの ころ、", romaji: "shinjin no koro,", meaningId: "Ketika masih karyawan baru", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "自分の やり方だけで", reading: "じぶんの やりかただけで", romaji: "jibun no yarikata dake de", meaningId: "hanya dengan cara sendiri saja", partOfSpeech: "Cara", colorIdx: 1 },
          { text: "仕事を 進めようとして しまった。", reading: "しごとを すすめようとして しまった。", romaji: "shigoto o susumeyou to shite shimatta.", meaningId: "terlanjur berusaha mengerjakan sendiri", grammarNote: "ようとする + てしまう = menyesal sempat berusaha begitu", partOfSpeech: "Tata Bahasa N3", colorIdx: 2 },
        ],
      },
      {
        audioText: "わからない ことが あっても、じょうしに きく まえに「だいじょうぶだろう」と かってに はんだんして しまったのだ。",
        indonesian: "Meski ada hal yang tidak dipahami, sebelum bertanya ke atasan saya malah menyimpulkan sepihak 'pasti beres kok'.",
        tokens: [
          { text: "分からない ことが あっても、", reading: "わからない ことが あっても、", romaji: "wakaranai koto ga attemo,", meaningId: "meskipun ada hal yang tidak dimengerti", partOfSpeech: "Kontras", colorIdx: 0 },
          { text: "上司に 聞く 前に", reading: "じょうしに きく まえに", romaji: "joushi ni kiku mae ni", meaningId: "sebelum bertanya pada atasan", partOfSpeech: "Urutan", colorIdx: 1 },
          { text: "勝手に 判断してしまったのだ。", reading: "かってに はんだんしてしまったのだ。", romaji: "katte ni handan shite shimatta no da.", meaningId: "malah terlanjur memutuskan sepihak semaunya", grammarNote: "勝手に = semaunya tanpa izin/koordinasi", partOfSpeech: "Tata Bahasa N3", colorIdx: 2 },
        ],
      },
      {
        audioText: "その しっぱいを きっかけに、ぼくは ちいさな ことでも すぐ ほうこくと そうだんを する ように なった。",
        indonesian: "Berawal dari kegagalan itu sebagai pemicu, saya mulai menjadi terbiasa cepat melapor dan berkonsultasi meski untuk hal kecil.",
        tokens: [
          { text: "その 失敗を きっかけに、", reading: "その しっぱいを きっかけに、", romaji: "sono shippai o kikkake ni,", meaningId: "dengan kegagalan itu sebagai titik balik", grammarNote: "Pola N3: 〜をきっかけに", partOfSpeech: "Tata Bahasa N3", colorIdx: 0 },
          { text: "小さな ことでも", reading: "ちいさな ことでも", romaji: "chiisana koto demo", meaningId: "meskipun hal kecil sekalipun", partOfSpeech: "Penekanan", colorIdx: 1 },
          { text: "すぐ 報告と 相談を", reading: "すぐ ほうこくと そうだんを", romaji: "sugu houkoku to soudan o", meaningId: "segera melapor dan berdiskusi", partOfSpeech: "Etika Kerja", colorIdx: 2 },
          { text: "する ように なった。", reading: "する ように なった。", romaji: "suru you ni natta.", meaningId: "menjadi terbiasa melakukannya", grammarNote: "Pola N3: 〜ようになった", partOfSpeech: "Tata Bahasa N3", colorIdx: 3 },
        ],
      },
      {
        audioText: "まわりに たよる ことは はずかしい ことではなく、チームで せいこうする ために かかせない ちからなのだ。",
        indonesian: "Mengandalkan orang di sekitar bukanlah hal memalukan, melainkan kekuatan yang tak tergantikan demi sukses bersama tim.",
        tokens: [
          { text: "周りに 頼る ことは", reading: "まわりに たよる ことは", romaji: "mawari ni tayoru koto wa", meaningId: "Mengandalkan orang sekitar", partOfSpeech: "Subjek", colorIdx: 0 },
          { text: "恥ずかしい ことではなく、", reading: "はずかしい ことではなく、", romaji: "hazukashii koto dewa naku,", meaningId: "bukanlah hal yang memalukan, melainkan", partOfSpeech: "Kontras", colorIdx: 1 },
          { text: "チームで 成功する ために", reading: "チームで せいこうする ために", romaji: "chiimu de seikou suru tame ni", meaningId: "demi berhasil sebagai satu tim", partOfSpeech: "Tujuan", colorIdx: 2 },
          { text: "欠かせない 力なのだ。", reading: "かかせない ちからなのだ。", romaji: "kakasenai chikara na no da.", meaningId: "adalah kemampuan yang sangat dibutuhkan", grammarNote: "欠かせない = tak boleh dilewatkan/mutlak ada", partOfSpeech: "Kosakata N3", colorIdx: 3 },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n3-5-q1",
        promptId: "Apa penyebab kegagalan penulis saat masih karyawan baru?",
        options: [
          { id: "a", label: "Memutuskan sendiri tanpa bertanya atau berkonsultasi pada atasan", isCorrect: true },
          { id: "b", label: "Terlalu sering mengganggu atasan dengan ratusan pertanyaan", isCorrect: false },
          { id: "c", label: "Tidak mau datang ke kantor tepat waktu", isCorrect: false },
        ],
        explanation: "Penulis mengambil keputusan sepihak (勝手に判断してしまった) tanpa bertanya ke atasan.",
      },
      {
        id: "dok-n3-5-q2",
        promptId: "Bagaimana perubahan penulis setelah mengalami kegagalan tersebut?",
        options: [
          { id: "a", label: "Menjadi rajin melapor dan berkonsultasi bahkan untuk hal kecil", isCorrect: true },
          { id: "b", label: "Memutuskan keluar dari perusahaan segera", isCorrect: false },
          { id: "c", label: "Merasa malu meminta bantuan rekan satu tim", isCorrect: false },
        ],
        explanation: "Tertulis '小さなことでも すぐ 報告と相談をするようになった'.",
      },
    ],
  },
  {
    id: "dok-n3-6",
    tier: "n3",
    categoryBadge: "Artikel Kesehatan",
    titleJp: "睡眠と スマートフォンの 関係",
    titleId: "Hubungan antara Tidur Berkualitas dan Smartphone",
    sentences: [
      {
        audioText: "よる、ベッドに はいってからも スマホを みつづける ひとが おおいようです。",
        indonesian: "Tampaknya banyak orang yang terus-terusan melihat ponsel meskipun sudah masuk ke dalam tempat tidur di malam hari.",
        tokens: [
          { text: "夜、ベッドに 入ってからも", reading: "よる、ベッドに はいってからも", romaji: "yoru, beddo ni haitte kara mo", meaningId: "Malam hari, bahkan setelah naik ke ranjang pun", partOfSpeech: "Waktu", colorIdx: 0 },
          { text: "スマホを 見続ける 人が", reading: "スマホを みつづける ひとは", romaji: "sumaho o mitsuzukeru hito ga", meaningId: "orang yang terus menonton ponsel", grammarNote: "KK-ます + 続ける = terus melakukan", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "多いようです。", reading: "おおいようです。", romaji: "ooi you desu.", meaningId: "sepertinya banyak", grammarNote: "〜ようだ = tampak berdasarkan pengamatan", partOfSpeech: "Tata Bahasa N3", colorIdx: 2 },
        ],
      },
      {
        audioText: "しかし、あかるい がめんを ねるまえまで みてばかりいると、あたまが やすまらず、ねぶそくに なりがちです。",
        indonesian: "Namun, jika terus melihat layar terang hingga menjelang tidur, otak tidak beristirahat sehingga cenderung kurang tidur.",
        tokens: [
          { text: "明るい 画面を", reading: "あかるい がめんを", romaji: "akarui gamen o", meaningId: "layar yang terang", partOfSpeech: "Objek", colorIdx: 0 },
          { text: "見てばかりいると、", reading: "みてばかりいると、", romaji: "mite bakari iru to,", meaningId: "kalau melulu terus melihat...", grammarNote: "Pola N3: 〜てばかりいる", partOfSpeech: "Tata Bahasa N3", colorIdx: 1 },
          { text: "頭が 休まらず、", reading: "あたまが やすまらず、", romaji: "atama ga yasumarazu,", meaningId: "otak tidak beristirahat dan...", grammarNote: "〜ず = tanpa (versi tertulis dari 〜ないで)", partOfSpeech: "Tata Bahasa N3", colorIdx: 2 },
          { text: "寝不足に なりがちです。", reading: "ねぶそくに なりがちです。", romaji: "nebusoku ni narigachi desu.", meaningId: "cenderung menjadi kurang tidur", grammarNote: "Pola N3: 〜がち = cenderung negatif", partOfSpeech: "Tata Bahasa N3", colorIdx: 3 },
        ],
      },
      {
        audioText: "ある ちょうさによると、ねる いちじかんまえに スマホを おくことで、よく 眠れる ひとが 増えたそうです。",
        indonesian: "Menurut suatu survei, katanya orang yang bisa tidur nyenyak meningkat dengan cara meletakkan ponsel 1 jam sebelum tidur.",
        tokens: [
          { text: "ある 調査によると、", reading: "ある ちょうさによると、", romaji: "aru chousa ni yoru to,", meaningId: "Menurut suatu penelitian/survei", grammarNote: "〜によると + そうだ (kutipan info)", partOfSpeech: "Tata Bahasa N3", colorIdx: 0 },
          { text: "寝る 1時間前に", reading: "ねる いちじかんまえに", romaji: "neru ichijikan mae ni", meaningId: "1 jam sebelum tidur", partOfSpeech: "Waktu", colorIdx: 1 },
          { text: "スマホを 置くことで、", reading: "スマホを おくことで、", romaji: "sumaho o oku koto de,", meaningId: "dengan cara menaruh ponsel", grammarNote: "KK Kamus + ことで = dengan metode...", partOfSpeech: "Tata Bahasa N3", colorIdx: 2 },
          { text: "よく眠れる 人が 増えたそうです。", reading: "よくねむれる ひとも ふえたそうです。", romaji: "yoku nemureru hito ga fueta sou desu.", meaningId: "katanya jumlah orang yang tidur nyenyak bertambah", grammarNote: "〜そうです = kabar/info hasil survei", partOfSpeech: "Tata Bahasa N3", colorIdx: 3 },
        ],
      },
      {
        audioText: "みなさんも きょうから「スマホなし タイム」を つくってみては いかがでしょうか。",
        indonesian: "Bagaimana kalau Anda semua juga mulai mencoba membuat 'waktu bebas smartphone' mulai hari ini?",
        tokens: [
          { text: "皆さんも 今日から", reading: "みなさんも きょうから", romaji: "minasan mo kyou kara", meaningId: "Anda sekalian juga mulai hari ini", partOfSpeech: "Ajakan", colorIdx: 0 },
          { text: "「スマホなしタイム」を", reading: "「スマホなしタイム」を", romaji: "\"sumaho nashi taimu\" o", meaningId: "'waktu tanpa smartphone'", partOfSpeech: "Istilah", colorIdx: 1 },
          { text: "作ってみては いかがでしょうか。", reading: "つくってみては いかがでしょうか。", romaji: "tsukutte mite wa ikaga deshou ka.", meaningId: "bagaimana kalau mencoba membuatnya?", grammarNote: "〜てみてはいかがですか = saran sopan", partOfSpeech: "Tata Bahasa N3", colorIdx: 2 },
        ],
      },
    ],
    questions: [
      {
        id: "dok-n3-6-q1",
        promptId: "Mengapa memakai smartphone sampai larut di ranjang membuat orang kurang tidur?",
        options: [
          { id: "a", label: "Karena layar terang membuat otak tetap aktif dan sulit beristirahat", isCorrect: true },
          { id: "b", label: "Karena suara alarm tidak pernah berbunyi di pagi hari", isCorrect: false },
          { id: "c", label: "Karena aplikasi ponsel otomatis mematikan lampu kamar", isCorrect: false },
        ],
        explanation: "Kalimat kedua menyebut '明るい画面を見てばかりいると、頭が休まらず...'.",
      },
      {
        id: "dok-n3-6-q2",
        promptId: "Saran apakah yang ditawarkan penulis di akhir artikel?",
        options: [
          { id: "a", label: "Membuat waktu bebas smartphone sebelum tidur (misal 1 jam sebelumnya)", isCorrect: true },
          { id: "b", label: "Menjual smartphone agar bisa tidur lebih cepat", isCorrect: false },
          { id: "c", label: "Menonton film dengan kecerahan layar penuh sebelum tidur", isCorrect: false },
        ],
        explanation: "Penulis mengajak mencoba 'スマホなしタイム' dan mengutip cara meletakkan ponsel 1 jam sebelum tidur.",
      },
    ],
  },
];
