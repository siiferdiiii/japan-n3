export interface PracticeQuestion {
  id: string;
  promptId: string;
  promptJp?: string;
  audioText?: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface PracticeTaskPack {
  id: string;
  levelBadge: string;
  title: string;
  description: string;
  questions: PracticeQuestion[];
}

export const PRACTICE_TASK_PACKS: PracticeTaskPack[] = [
  {
    id: "task-kana-basic",
    levelBadge: "Dasar / Kana",
    title: "Tugas 1 — Aksara Kana & Salam Dasar",
    description:
      "Latihan mengenal Hiragana, Katakana, bunyi dakuten, youon, sokuon (っ), dan sapaan sehari-hari.",
    questions: [
      {
        id: "tk1-1",
        promptId: "Manakah huruf Katakana untuk bunyi 'SO'?",
        promptJp: "ソ vs ン",
        audioText: "そ",
        options: [
          { id: "a", label: "ソ (goresan turun dari atas)", isCorrect: true },
          { id: "b", label: "ン (goresan naik dari bawah)", isCorrect: false },
          { id: "c", label: "シ (goresan miring ke atas)", isCorrect: false },
          { id: "d", label: "ツ (goresan miring ke bawah)", isCorrect: false },
        ],
        explanation: "ソ adalah Katakana 'so', sedangkan ン adalah 'n'. Perhatikan arah tarikan garisnya.",
      },
      {
        id: "tk1-2",
        promptId: "Bagaimana cara membaca huruf gabung berikut?",
        promptJp: "ぎょうざ",
        audioText: "ぎょうざ",
        options: [
          { id: "a", label: "giyouza", isCorrect: false },
          { id: "b", label: "gyouza", isCorrect: true },
          { id: "c", label: "kyouza", isCorrect: false },
          { id: "d", label: "jouza", isCorrect: false },
        ],
        explanation: "ぎ + ょ kecil = gyo, diikuti う menjadi bunyi panjang 'gyouza'.",
      },
      {
        id: "tk1-3",
        promptId: "Apa fungsi huruf kecil 'っ' dalam kata 'きっぷ' (tiket)?",
        promptJp: "きっぷ",
        audioText: "きっぷ",
        options: [
          { id: "a", label: "Memanjangkan bunyi vokal 'i'", isCorrect: false },
          { id: "b", label: "Memberi jeda / menggandakan konsonan 'p' (kippu)", isCorrect: true },
          { id: "c", label: "Mengubah bunyi menjadi 'tsu'", isCorrect: false },
          { id: "d", label: "Menghilangkan huruf setelahnya", isCorrect: false },
        ],
        explanation: "っ kecil (sokuon) menahan napas sejenak sehingga 'kipu' menjadi 'kippu'.",
      },
      {
        id: "tk1-4",
        promptId: "Kata Katakana manakah yang berarti 'Hotel'?",
        audioText: "ホテル",
        options: [
          { id: "a", label: "テレビ", isCorrect: false },
          { id: "b", label: "ホテル", isCorrect: true },
          { id: "c", label: "カメラ", isCorrect: false },
          { id: "d", label: "パン", isCorrect: false },
        ],
        explanation: "ホ (ho) + テ (te) + ル (ru) = hoteru (hotel).",
      },
      {
        id: "tk1-5",
        promptId: "Ucapan yang tepat saat pulang kembali ke rumah adalah:",
        promptJp: "ただいま！",
        audioText: "ただいま",
        options: [
          { id: "a", label: "ただいま (Saya pulang)", isCorrect: true },
          { id: "b", label: "いただきます (Selamat makan)", isCorrect: false },
          { id: "c", label: "おやすみなさい (Selamat tidur)", isCorrect: false },
          { id: "d", label: "はじめまして (Salam kenal)", isCorrect: false },
        ],
        explanation: "ただいま diucapkan saat seseorang tiba kembali di rumah.",
      },
      {
        id: "tk1-6",
        promptId: "Bagaimana membaca kata serapan 'コーヒー'?",
        promptJp: "コーヒー",
        audioText: "コーヒー",
        options: [
          { id: "a", label: "kohi", isCorrect: false },
          { id: "b", label: "koohii (vokal o dan i panjang)", isCorrect: true },
          { id: "c", label: "kohei", isCorrect: false },
          { id: "d", label: "kofi", isCorrect: false },
        ],
        explanation: "Tanda 'ー' di Katakana memanjangkan bunyi vokal sebelumnya.",
      },
      {
        id: "tk1-7",
        promptId: "Pilih pasangan huruf Hiragana untuk kata 'さくら' (bunga sakura):",
        audioText: "さくら",
        options: [
          { id: "a", label: "さくら", isCorrect: true },
          { id: "b", label: "きくら", isCorrect: false },
          { id: "c", label: "ちくら", isCorrect: false },
          { id: "d", label: "さぐら", isCorrect: false },
        ],
        explanation: "さ (sa) + く (ku) + ら (ra) = sakura.",
      },
      {
        id: "tk1-8",
        promptId: "Apa arti ungkapan 'すみません、わかりません'?",
        promptJp: "すみません、わかりません。",
        audioText: "すみません、わかりません。",
        options: [
          { id: "a", label: "Terima kasih, saya sudah paham", isCorrect: false },
          { id: "b", label: "Maaf, saya tidak mengerti", isCorrect: true },
          { id: "c", label: "Permisi, harganya berapa?", isCorrect: false },
          { id: "d", label: "Sampai jumpa besok pagi", isCorrect: false },
        ],
        explanation: "わかりません (wakarimasen) berarti tidak mengerti / tidak paham.",
      },
    ],
  },
  {
    id: "task-n5-particles",
    levelBadge: "JLPT N5",
    title: "Tugas 2 — Partikel & Kalimat Sehari-hari N5",
    description:
      "Latihan soal memilih partikel (は, を, に, で, へ, と, から), jam, dan konjugasi kata kerja sopan.",
    questions: [
      {
        id: "tk2-1",
        promptId: "Lengkapi partikel alat transportasi: 'じてんしゃ ____ がっこうへ いきます。'",
        promptJp: "じてんしゃ ____ がっこうへ いきます。",
        audioText: "じてんしゃで がっこうへ いきます。",
        options: [
          { id: "a", label: "で", isCorrect: true },
          { id: "b", label: "を", isCorrect: false },
          { id: "c", label: "へ", isCorrect: false },
          { id: "d", label: "は", isCorrect: false },
        ],
        explanation: "Kendaraan atau alat memakai partikel で (じてんしゃで = naik sepeda).",
      },
      {
        id: "tk2-2",
        promptId: "Lengkapi partikel waktu spesifik: 'まいあさ 七時 ____ おきます。'",
        promptJp: "まいあさ 七時 ____ おきます。",
        audioText: "まいあさ しちじに おきます。",
        options: [
          { id: "a", label: "で", isCorrect: false },
          { id: "b", label: "に", isCorrect: true },
          { id: "c", label: "を", isCorrect: false },
          { id: "d", label: "から", isCorrect: false },
        ],
        explanation: "Waktu spesifik dengan angka seperti pukul 7 (七時) memakai partikel に.",
      },
      {
        id: "tk2-3",
        promptId: "Pilih kata tanya jumlah benda: 'りんごを ____ かいましたか。' (Membeli berapa buah?)",
        promptJp: "りんごを ____ かいましたか。",
        options: [
          { id: "a", label: "いくつ", isCorrect: true },
          { id: "b", label: "いくら", isCorrect: false },
          { id: "c", label: "どこ", isCorrect: false },
          { id: "d", label: "だれ", isCorrect: false },
        ],
        explanation: "いくつ dipakai menanyakan jumlah buah/benda kecil, sedangkan いくら untuk harga.",
      },
      {
        id: "tk2-4",
        promptId: "Pilih kata kerja bentuk lampau yang benar: 'きのう うちで テレビを ____。'",
        promptJp: "きのう うちで テレビを ____。",
        audioText: "きのう うちで テレビを みました。",
        options: [
          { id: "a", label: "みます", isCorrect: false },
          { id: "b", label: "みました", isCorrect: true },
          { id: "c", label: "みません", isCorrect: false },
          { id: "d", label: "みています", isCorrect: false },
        ],
        explanation: "Karena waktunya adalah 'きのう' (kemarin), kata kerja harus bentuk lampau 〜ました.",
      },
      {
        id: "tk2-5",
        promptId: "Lengkapi kalimat keberadaan: 'こうえんの なかに いぬ ____ います。'",
        promptJp: "こうえんの なかに いぬ ____ います。",
        options: [
          { id: "a", label: "を", isCorrect: false },
          { id: "b", label: "が", isCorrect: true },
          { id: "c", label: "へ", isCorrect: false },
          { id: "d", label: "で", isCorrect: false },
        ],
        explanation: "Subjek yang ada/hidup dalam pola [Tempat] に [Makhluk] が います memakai が.",
      },
      {
        id: "tk2-6",
        promptId: "Pilih bentuk negatif kata sifat-い: 'この カメラは あまり ____。' (Tidak terlalu mahal)",
        promptJp: "この カメラは あまり ____。",
        audioText: "この カメラは あまり たかくないです。",
        options: [
          { id: "a", label: "たかくないです", isCorrect: true },
          { id: "b", label: "たかいじゃないです", isCorrect: false },
          { id: "c", label: "たかではありません", isCorrect: false },
          { id: "d", label: "たかいです", isCorrect: false },
        ],
        explanation: "Kata sifat-い diubah ke negatif dengan mengganti い menjadi くないです (たかい → たかくないです).",
      },
      {
        id: "tk2-7",
        promptId: "Pilih kalimat ajakan sopan 'Maukah minum teh bersama?':",
        promptJp: "いっしょに おちゃを ____。",
        options: [
          { id: "a", label: "のみませんか", isCorrect: true },
          { id: "b", label: "のまないでください", isCorrect: false },
          { id: "c", label: "のみましたか", isCorrect: false },
          { id: "d", label: "のんでです", isCorrect: false },
        ],
        explanation: "Pola ajakan halus memakai 〜ませんか (いっしょに のみませんか = maukah minum bersama?).",
      },
      {
        id: "tk2-8",
        promptId: "Pilih pasangan partikel 'dari ... sampai ...': '九時 ____ 五時 ____ はたらきます。'",
        promptJp: "九時 ____ 五時 ____ はたらきます。",
        options: [
          { id: "a", label: "から / まで", isCorrect: true },
          { id: "b", label: "まで / から", isCorrect: false },
          { id: "c", label: "に / を", isCorrect: false },
          { id: "d", label: "と / で", isCorrect: false },
        ],
        explanation: "から menandai titik awal ('dari jam 9') dan まで menandai titik akhir ('sampai jam 5').",
      },
    ],
  },
  {
    id: "task-n4-patterns",
    levelBadge: "JLPT N4",
    title: "Tugas 3 — Kanji & Pola Kalimat N4",
    description:
      "Latihan soal tata bahasa N4: pengandaian, pengalaman (~たことがある), mencoba (~てみる), dan kewajiban.",
    questions: [
      {
        id: "tk3-1",
        promptId: "Pilih pola 'Pernah makan makanan Jepang': 'にほんりょうりを ____ ことが あります。'",
        promptJp: "にほんりょうりを ____ ことが あります。",
        options: [
          { id: "a", label: "たべた", isCorrect: true },
          { id: "b", label: "たべる", isCorrect: false },
          { id: "c", label: "たべて", isCorrect: false },
          { id: "d", label: "たべます", isCorrect: false },
        ],
        explanation: "Menyatakan pengalaman hidup memakai bentuk lampau た + ことがあります.",
      },
      {
        id: "tk3-2",
        promptId: "Lengkapi kalimat alasan dengan 〜から: 'あした テストが ____、きょうは はやく ねます。'",
        promptJp: "あした テストが ____、きょうは はやく ねます。",
        options: [
          { id: "a", label: "あるから", isCorrect: true },
          { id: "b", label: "あるながら", isCorrect: false },
          { id: "c", label: "あったのに", isCorrect: false },
          { id: "d", label: "あってみて", isCorrect: false },
        ],
        explanation: "から menjelaskan alasan ('karena besok ada ujian, hari ini tidur lebih awal').",
      },
      {
        id: "tk3-3",
        promptId: "Pilih bentuk 'Sebaiknya minum obat': 'ねつが ありますから、くすりを ____ ほうが いいです。'",
        promptJp: "くすりを ____ ほうが いいです。",
        audioText: "ねつが ありますから、くすりを のんだ ほうが いいです。",
        options: [
          { id: "a", label: "のむ", isCorrect: false },
          { id: "b", label: "のんだ", isCorrect: true },
          { id: "c", label: "のんで", isCorrect: false },
          { id: "d", label: "のみます", isCorrect: false },
        ],
        explanation: "Saran positif 'sebaiknya...' selalu memakai bentuk lampau biasa た + ほうがいいです.",
      },
      {
        id: "tk3-4",
        promptId: "Bagaimana cara baca Kanji '質問'?",
        promptJp: "先生に 質問します。",
        audioText: "せんせいに しつもんします。",
        options: [
          { id: "a", label: "しつもん (shitsumon = bertanya)", isCorrect: true },
          { id: "b", label: "しちもん (shichimon)", isCorrect: false },
          { id: "c", label: "せつめい (setsumei)", isCorrect: false },
          { id: "d", label: "しゅくだい (shukudai)", isCorrect: false },
        ],
        explanation: "質問 dibaca しつもん (pertanyaan).",
      },
      {
        id: "tk3-5",
        promptId: "Pilih pola 'Boleh saya pakai pulpen ini?': 'この ペンを ____ よろしいでしょうか。'",
        promptJp: "この ペンを ____ よろしいでしょうか。",
        options: [
          { id: "a", label: "つかっても", isCorrect: true },
          { id: "b", label: "つかうと", isCorrect: false },
          { id: "c", label: "つかったら", isCorrect: false },
          { id: "d", label: "つかいながら", isCorrect: false },
        ],
        explanation: "〜てもよろしいでしょうか adalah bentuk lebih sopan dari 〜てもいいですか.",
      },
      {
        id: "tk3-6",
        promptId: "Lengkapi 'Sebelum makan, saya mencuci tangan': 'ごはんを ____ まえに、てを あらいます。'",
        promptJp: "ごはんを ____ まえに、てを あらいます。",
        options: [
          { id: "a", label: "たべる", isCorrect: true },
          { id: "b", label: "たべた", isCorrect: false },
          { id: "c", label: "たべて", isCorrect: false },
          { id: "d", label: "たべない", isCorrect: false },
        ],
        explanation: "Pola 'sebelum melakukan' memakai Kata Kerja Bentuk Kamus + まえに (berbeda dengan あとで yang memakai た).",
      },
      {
        id: "tk3-7",
        promptId: "Apa arti kalimat 'でんきが つけてあります'?",
        promptJp: "へやの でんきが つけてあります。",
        options: [
          { id: "a", label: "Lampunya baru saja padam sendiri", isCorrect: false },
          { id: "b", label: "Lampunya sengaja sudah dinyalakan (dipersiapkan)", isCorrect: true },
          { id: "c", label: "Lampunya sedang diperbaiki", isCorrect: false },
          { id: "d", label: "Dilarang menyalakan lampu", isCorrect: false },
        ],
        explanation: "Kata kerja transitif bentuk-て + あります menandakan kondisi hasil tindakan seseorang sebelumnya.",
      },
      {
        id: "tk3-8",
        promptId: "Pilih ungkapan menerima pertolongan dari orang lain: '友だちが にもつを もって ____。'",
        promptJp: "友だちが にもつを もって ____。",
        options: [
          { id: "a", label: "くれました", isCorrect: true },
          { id: "b", label: "あげました", isCorrect: false },
          { id: "c", label: "しまいました", isCorrect: false },
          { id: "d", label: "おきました", isCorrect: false },
        ],
        explanation: "Saat orang lain (teman sebagai subjek が) melakukan kebaikan untuk kita, gunakan 〜てくれました.",
      },
    ],
  },
  {
    id: "task-n3-reading",
    levelBadge: "JLPT N3",
    title: "Tugas 4 — Bacaan & Tata Bahasa N3",
    description:
      "Latihan level menengah N3: membedakan 〜おかげで vs 〜せいで, 〜はず, 〜ばかり, dan pemahaman paragraf singkat.",
    questions: [
      {
        id: "tk4-1",
        promptId: "Pilih pola penyebab hasil buruk: 'でんしゃが おくれた ____、かいぎに まにあわなかった。'",
        promptJp: "でんしゃが おくれた ____、かいぎに まにあわなかった。",
        options: [
          { id: "a", label: "おかげで", isCorrect: false },
          { id: "b", label: "せいで", isCorrect: true },
          { id: "c", label: "ために", isCorrect: false },
          { id: "d", label: "ように", isCorrect: false },
        ],
        explanation: "せいで ('gara-gara...') dipakai untuk akibat yang negatif/merugikan (terlambat rapat).",
      },
      {
        id: "tk4-2",
        promptId: "Lengkapi pola 'Semakin berlatih, semakin mahir': 'れんしゅう ____ ほど、じょうずに なります。'",
        promptJp: "れんしゅう ____ ほど、じょうずに なります。",
        options: [
          { id: "a", label: "すればする", isCorrect: true },
          { id: "b", label: "してした", isCorrect: false },
          { id: "c", label: "するばかり", isCorrect: false },
          { id: "d", label: "したわけ", isCorrect: false },
        ],
        explanation: "Pola proporsional [Bentuk-ば] + [Kamus] + ほど berarti 'semakin... semakin...'.",
      },
      {
        id: "tk4-3",
        promptId: "Pilih arti Kanji '参加' (さんか):",
        promptJp: "イベントに 参加します。",
        audioText: "イベントに さんかします。",
        options: [
          { id: "a", label: "Mengikuti / berpartisipasi", isCorrect: true },
          { id: "b", label: "Membatalkan jadwal", isCorrect: false },
          { id: "c", label: "Mengundang tamu", isCorrect: false },
          { id: "d", label: "Membayar tagihan", isCorrect: false },
        ],
        explanation: "参加 (sanka) berarti ikut serta / berpartisipasi dalam suatu acara.",
      },
      {
        id: "tk4-4",
        promptId: "Lengkapi 'Kunci pintu dalam keadaan terkunci': 'かぎを ____ まま、でかけてしまった。'",
        promptJp: "かぎを ____ まま、でかけてしまった。",
        options: [
          { id: "a", label: "かけない", isCorrect: true },
          { id: "b", label: "かけて", isCorrect: false },
          { id: "c", label: "かける", isCorrect: false },
          { id: "d", label: "かけよう", isCorrect: false },
        ],
        explanation: "まま menempel pada bentuk た atau ない: かけないまま = dalam keadaan tidak mengunci pintu, malah pergi keluar.",
      },
      {
        id: "tk4-5",
        promptId: "Pilih pola 'Menurut perkiraan cuaca, besok cerah': 'てんきよほうに ____、あしたは はれだそうです。'",
        promptJp: "てんきよほうに ____、あしたは はれだそうです。",
        options: [
          { id: "a", label: "よると", isCorrect: true },
          { id: "b", label: "ついて", isCorrect: false },
          { id: "c", label: "たいして", isCorrect: false },
          { id: "d", label: "くらべて", isCorrect: false },
        ],
        explanation: "〜によると berarti 'menurut sumber informasi...' (biasanya diikuti 〜そうです).",
      },
      {
        id: "tk4-6",
        promptId: "Apa makna pola '〜てばかりいる' pada kalimat 'ゲームを してばかりいます'?",
        promptJp: "おとうとは いつも ゲームを してばかりいます。",
        options: [
          { id: "a", label: "Baru saja selesai bermain game", isCorrect: false },
          { id: "b", label: "Kerjanya terus-menerus main game saja (nada mengeluh)", isCorrect: true },
          { id: "c", label: "Bermain game sambil belajar", isCorrect: false },
          { id: "d", label: "Sudah berhenti bermain game selamanya", isCorrect: false },
        ],
        explanation: "〜てばかりいる menunjukkan kebiasaan melakukan hal yang sama terus-menerus.",
      },
      {
        id: "tk4-7",
        promptId: "Pilih bentuk pasif yang tepat: 'Saya dipuji oleh guru': 'わたしは せんせいに ____。'",
        promptJp: "わたしは せんせいに ____。",
        options: [
          { id: "a", label: "ほめられました", isCorrect: true },
          { id: "b", label: "ほめさせました", isCorrect: false },
          { id: "c", label: "ほめました", isCorrect: false },
          { id: "d", label: "ほめておきました", isCorrect: false },
        ],
        explanation: "ほめる (memuji) → pasif ほめられる → lampau sopan ほめられました (dipuji).",
      },
      {
        id: "tk4-8",
        promptId: "Pilih ungkapan 'Tentang budaya Jepang': 'にほんの ぶんかに ____ レポートを かきました。'",
        promptJp: "にほんの ぶんかに ____ レポートを かきました。",
        options: [
          { id: "a", label: "ついて", isCorrect: true },
          { id: "b", label: "とって", isCorrect: false },
          { id: "c", label: "かわりに", isCorrect: false },
          { id: "d", label: "おかげで", isCorrect: false },
        ],
        explanation: "〜について berarti 'mengenai / tentang' suatu topik laporan atau pembicaraan.",
      },
    ],
  },
];
