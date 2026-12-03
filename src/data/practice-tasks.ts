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
  {
    id: "task-n5-particles-drill",
    levelBadge: "JLPT N5",
    title: "Tugas 5 — Drill Partikel & Kata Sifat N5",
    description:
      "Latihan intensif partikel wajib (は/が/を/に/で/へ/と/から/まで) dan konjugasi kata sifat -い vs -な.",
    questions: [
      {
        id: "tk5-1",
        promptId: "Pilih kalimat yang benar untuk 'Siapakah yang makan roti?':",
        promptJp: "____ パンを たべましたか。",
        options: [
          { id: "a", label: "だれが", isCorrect: true },
          { id: "b", label: "だれは", isCorrect: false },
          { id: "c", label: "だれを", isCorrect: false },
          { id: "d", label: "だれに", isCorrect: false },
        ],
        explanation: "Setelah kata tanya subjek (だれ, なに, どれ) wajib memakai が, bukan は.",
      },
      {
        id: "tk5-2",
        promptId: "Lengkapi 'Di dalam tas ada kunci': 'かばんの なか ____ かぎが あります。'",
        promptJp: "かばんの なか ____ かぎが あります。",
        options: [
          { id: "a", label: "に", isCorrect: true },
          { id: "b", label: "で", isCorrect: false },
          { id: "c", label: "を", isCorrect: false },
          { id: "d", label: "へ", isCorrect: false },
        ],
        explanation: "Lokasi keberadaan benda (あります/います) selalu memakai partikel に.",
      },
      {
        id: "tk5-3",
        promptId: "Ubah '高い' (mahal) ke bentuk lampau ('Kemarin mahal'):",
        promptJp: "きのうの ランチは ____ です。",
        options: [
          { id: "a", label: "たかかった", isCorrect: true },
          { id: "b", label: "たかいでした", isCorrect: false },
          { id: "c", label: "たかくない", isCorrect: false },
          { id: "d", label: "たかかったくない", isCorrect: false },
        ],
        explanation: "Kata sifat -い bentuk lampau mengganti い menjadi かった.",
      },
      {
        id: "tk5-4",
        promptId: "Pilih bentuk negatif sopan dari 'きれい' (bersih):",
        promptJp: "この テーブルは あまり ____。",
        options: [
          { id: "a", label: "きれいじゃありません", isCorrect: true },
          { id: "b", label: "きれくないです", isCorrect: false },
          { id: "c", label: "きれいなじゃありません", isCorrect: false },
          { id: "d", label: "きれいではありませんでした", isCorrect: false },
        ],
        explanation: "きれい adalah kata sifat -な, sehingga negatifnya きれいじゃありません.",
      },
      {
        id: "tk5-5",
        promptId: "Pilih kata yang tepat bersama 'あまり': 'この コーヒーは あまり ____。'",
        promptJp: "この コーヒーは あまり ____。",
        options: [
          { id: "a", label: "あまくないです", isCorrect: true },
          { id: "b", label: "あまいです", isCorrect: false },
          { id: "c", label: "あまかったです", isCorrect: false },
          { id: "d", label: "あまいでした", isCorrect: false },
        ],
        explanation: "Adverbia あまり ('tidak begitu') wajib diikuti predikat bentuk negatif.",
      },
      {
        id: "tk5-6",
        promptId: "Pilih pola izin: 'ここで しゃしんを ____ いいですか。'",
        promptJp: "ここで しゃしんを ____ いいですか。",
        options: [
          { id: "a", label: "とっても", isCorrect: true },
          { id: "b", label: "とっては", isCorrect: false },
          { id: "c", label: "とるも", isCorrect: false },
          { id: "d", label: "とらないで", isCorrect: false },
        ],
        explanation: "Meminta izin memakai Bentuk-て + もいいですか (とってもいいですか).",
      },
      {
        id: "tk5-7",
        promptId: "Lengkapi kalimat alasan: 'あしたは テストが ____、きょう べんきょうします。'",
        promptJp: "あしたは テストが ____、きょう べんきょうします。",
        options: [
          { id: "a", label: "ありますから", isCorrect: true },
          { id: "b", label: "ありますまで", isCorrect: false },
          { id: "c", label: "ありますより", isCorrect: false },
          { id: "d", label: "あったまえに", isCorrect: false },
        ],
        explanation: "Alasan ('karena ada ujian besok') memakai 〜から.",
      },
      {
        id: "tk5-8",
        promptId: "Pilih bentuk ajakan sopan: 'いっしょに ひるごはんを ____。'",
        promptJp: "いっしょに ひるごはんを ____。",
        options: [
          { id: "a", label: "たべませんか", isCorrect: true },
          { id: "b", label: "たべましたか", isCorrect: false },
          { id: "c", label: "たべないでください", isCorrect: false },
          { id: "d", label: "たべています", isCorrect: false },
        ],
        explanation: "〜ませんか adalah cara sopan mengajak seseorang ('Maukah makan siang bersama?').",
      },
    ],
  },
  {
    id: "task-n5-kanji-100",
    levelBadge: "JLPT N5",
    title: "Tugas 6 — Uji Kanji & Angka Lengkap N5",
    description:
      "Latihan membaca kata majemuk dari 108 Kanji N5, waktu, arah, dan kata bantu bilangan.",
    questions: [
      {
        id: "tk6-1",
        promptId: "Bagaimana cara membaca kata '新聞'?",
        promptJp: "毎朝、新聞を 読みます。",
        audioText: "まいあさ、しんぶんを よみます。",
        options: [
          { id: "a", label: "しんぶん (koran)", isCorrect: true },
          { id: "b", label: "あたらぶん", isCorrect: false },
          { id: "c", label: "てがみ (surat)", isCorrect: false },
          { id: "d", label: "じしょ (kamus)", isCorrect: false },
        ],
        explanation: "新聞 dibaca しんぶん (shinbun) = koran.",
      },
      {
        id: "tk6-2",
        promptId: "Bagaimana cara membaca '八百円'?",
        promptJp: "この ノートは 八百円です。",
        audioText: "はっぴゃくえん",
        options: [
          { id: "a", label: "はちひゃくえん", isCorrect: false },
          { id: "b", label: "はっぴゃくえん", isCorrect: true },
          { id: "c", label: "ろっぴゃくえん", isCorrect: false },
          { id: "d", label: "はっせんえん", isCorrect: false },
        ],
        explanation: "800 yen mengalami peluluhan bunyi menjadi はっぴゃくえん.",
      },
      {
        id: "tk6-3",
        promptId: "Apa arti dan cara baca kata '毎週'?",
        promptJp: "毎週 日曜日に テニスを します。",
        audioText: "まいしゅう にちようびに テニスを します。",
        options: [
          { id: "a", label: "まいしゅう (setiap minggu)", isCorrect: true },
          { id: "b", label: "まいにち (setiap hari)", isCorrect: false },
          { id: "c", label: "らいしゅう (minggu depan)", isCorrect: false },
          { id: "d", label: "せんしゅう (minggu lalu)", isCorrect: false },
        ],
        explanation: "毎 (setiap) + 週 (minggu/pekan) = 毎週 (まいしゅう).",
      },
      {
        id: "tk6-4",
        promptId: "Pilih Kanji untuk 'じかん' (Waktu / Jam):",
        options: [
          { id: "a", label: "時間", isCorrect: true },
          { id: "b", label: "日間", isCorrect: false },
          { id: "c", label: "年間", isCorrect: false },
          { id: "d", label: "半間", isCorrect: false },
        ],
        explanation: "時 (jam/waktu) + 間 (selang) = 時間 (じかん).",
      },
      {
        id: "tk6-5",
        promptId: "Apa arti kata '右手' (みぎて)?",
        promptJp: "右手に ペンを 持っています。",
        options: [
          { id: "a", label: "Tangan kiri", isCorrect: false },
          { id: "b", label: "Tangan kanan", isCorrect: true },
          { id: "c", label: "Kaki kanan", isCorrect: false },
          { id: "d", label: "Pintu sebelah kanan", isCorrect: false },
        ],
        explanation: "右 (kanan) + 手 (tangan) = 右手 (みぎて / tangan kanan).",
      },
      {
        id: "tk6-6",
        promptId: "Bagaimana cara membaca kata '買い物'?",
        promptJp: "デパートで 買い物を します。",
        audioText: "かいもの",
        options: [
          { id: "a", label: "かいもの (berbelanja)", isCorrect: true },
          { id: "b", label: "かうもの", isCorrect: false },
          { id: "c", label: "ばいぶつ", isCorrect: false },
          { id: "d", label: "たべもの (makanan)", isCorrect: false },
        ],
        explanation: "買 (beli) + い + 物 (barang) = 買い物 (かいもの = kegiatan berbelanja).",
      },
      {
        id: "tk6-7",
        promptId: "Apa arti kata '午前九時'?",
        promptJp: "学校は 午前九時に 始まります。",
        options: [
          { id: "a", label: "Pukul 9 malam", isCorrect: false },
          { id: "b", label: "Pukul 9 pagi (09.00 AM)", isCorrect: true },
          { id: "c", label: "Pukul 5 sore", isCorrect: false },
          { id: "d", label: "Pukul 4 pagi", isCorrect: false },
        ],
        explanation: "午前 (ごぜん / AM sebelum siang) + 九時 (pukul 9) = pukul 9 pagi.",
      },
      {
        id: "tk6-8",
        promptId: "Pilih pasangan kata yang berarti 'Pintu keluar':",
        options: [
          { id: "a", label: "出口 (でぐち)", isCorrect: true },
          { id: "b", label: "入口 (いりぐち)", isCorrect: false },
          { id: "c", label: "北口 (きたぐち)", isCorrect: false },
          { id: "d", label: "南口 (みなみぐち)", isCorrect: false },
        ],
        explanation: "出 (keluar) + 口 (pintu/mulut) = 出口 (でぐち).",
      },
    ],
  },
  {
    id: "task-n4-interleaved",
    title: "Latihan Campuran Bunpou N4 (Pasif, Kausatif, Pengandaian)",
    description: "Latihan interleaved acak untuk menguji ketepatan pola N4 agar tidak tertukar.",
    levelBadge: "JLPT N4",
    questions: [
      {
        id: "tk7-1",
        promptId: "Pilih bentuk pasif tepat: '昨日、帰り道で 雨に ____。' (Kehujanan)",
        options: [
          { id: "a", label: "降られました", isCorrect: true },
          { id: "b", label: "降りました", isCorrect: false },
          { id: "c", label: "降らせました", isCorrect: false },
          { id: "d", label: "降ってみました", isCorrect: false },
        ],
        explanation: "Pasif penderitaan memakai 雨に降られました.",
      },
      {
        id: "tk7-2",
        promptId: "Pilih pengandaian tepat: '駅に ____、電話してください。'",
        options: [
          { id: "a", label: "着いたら", isCorrect: true },
          { id: "b", label: "着くと", isCorrect: false },
          { id: "c", label: "着けば", isCorrect: false },
          { id: "d", label: "着くなら", isCorrect: false },
        ],
        explanation: "Ada permintaan ください di belakangnya sehingga wajib memakai 〜たら (着いたら).",
      },
      {
        id: "tk7-3",
        promptId: "Lengkapi 'Karena lampu masih menyala dibiarkan begitu saja': '電気を ____ 出かけました。'",
        options: [
          { id: "a", label: "つけたままで / つけたまま", isCorrect: true },
          { id: "b", label: "つけてながら", isCorrect: false },
          { id: "c", label: "つけたり", isCorrect: false },
          { id: "d", label: "つけるばかり", isCorrect: false },
        ],
        explanation: "Bentuk-た + まま menyatakan kondisi dibiarkan tidak berubah.",
      },
      {
        id: "tk7-4",
        promptId: "Lengkapi perbedaan kabar vs kesan visual: '空が 暗いから、今にも 雨が ____。'",
        options: [
          { id: "a", label: "降りそうです", isCorrect: true },
          { id: "b", label: "降るそうです", isCorrect: false },
          { id: "c", label: "降ったそうです", isCorrect: false },
          { id: "d", label: "降りらしいです", isCorrect: false },
        ],
        explanation: "Kesan penglihatan langsung ('kelihatannya sebentar lagi hujan') memakai akar ます + そうです (降りそうです).",
      },
      {
        id: "tk7-5",
        promptId: "Lengkapi pola pertolongan: '山田さんが 私に 地図を ____。' (Yamada memberi tahu/meminjamkan)",
        options: [
          { id: "a", label: "かしてくれました", isCorrect: true },
          { id: "b", label: "かしてあげました", isCorrect: false },
          { id: "c", label: "かしてもらいました", isCorrect: false },
          { id: "d", label: "かしてやりました", isCorrect: false },
        ],
        explanation: "Orang lain berbaik hati ke Saya (私に) memakai 〜てくれました.",
      },
      {
        id: "tk7-6",
        promptId: "Lengkapi kalimat penyesalan: '電車に カバンを ____。'",
        options: [
          { id: "a", label: "忘れてしまいました", isCorrect: true },
          { id: "b", label: "忘れてありました", isCorrect: false },
          { id: "c", label: "忘れてみました", isCorrect: false },
          { id: "d", label: "忘れておきました", isCorrect: false },
        ],
        explanation: "〜てしまいました mengekspresikan penyesalan tas terlanjur tertinggal.",
      },
      {
        id: "tk7-7",
        promptId: "Pilih alasan sopan: '明日 試験 ____、早く 帰ります。'",
        options: [
          { id: "a", label: "なので", isCorrect: true },
          { id: "b", label: "ので", isCorrect: false },
          { id: "c", label: "なのに", isCorrect: false },
          { id: "d", label: "し", isCorrect: false },
        ],
        explanation: "Kata benda 試験 menyisipkan な sebelum ので (試験なので).",
      },
      {
        id: "tk7-8",
        promptId: "Pilih pola persiapan: '会議の前に 部屋を 掃除して ____。'",
        options: [
          { id: "a", label: "おきます", isCorrect: true },
          { id: "b", label: "あります", isCorrect: false },
          { id: "c", label: "いきます", isCorrect: false },
          { id: "d", label: "みます", isCorrect: false },
        ],
        explanation: "Melakukan persiapan lebih dulu memakai 〜ておきます.",
      },
    ],
  },
  {
    id: "task-n4-keigo-kanji",
    title: "Kanji Keisei & Keigo N4",
    description: "Latihan khusus pola bunyi Keisei Kanji N4 dan percakapan sopan Sonkeigo/Kenjougo.",
    levelBadge: "JLPT N4",
    questions: [
      {
        id: "tk8-1",
        promptId: "Kanji 晴 (cerah), 清, 精 semuanya memakai blok bunyi 青. Apa perkiraan Onyomi utamanya?",
        options: [
          { id: "a", label: "セイ (sei)", isCorrect: true },
          { id: "b", label: "キョウ (kyou)", isCorrect: false },
          { id: "c", label: "ドウ (dou)", isCorrect: false },
          { id: "d", label: "カン (kan)", isCorrect: false },
        ],
        explanation: "Blok fonetik 青 membawa bunyi Onyomi セイ!",
      },
      {
        id: "tk8-2",
        promptId: "Bagaimana cara baca jukugo '説明書'?",
        audioText: "せつめいしょ",
        options: [
          { id: "a", label: "せつめいしょ (Buku panduan)", isCorrect: true },
          { id: "b", label: "せつめいがき", isCorrect: false },
          { id: "c", label: "ときあかしょ", isCorrect: false },
          { id: "d", label: "せつめいほん", isCorrect: false },
        ],
        explanation: "説明 (せつめい) + 書 (しょ) = 説明書 (buku petunjuk).",
      },
      {
        id: "tk8-3",
        promptId: "Pilih bentuk hormat (Sonkeigo) untuk 'Guru sudah membaca buku itu':",
        options: [
          { id: "a", label: "お読みになりました", isCorrect: true },
          { id: "b", label: "お読みしました", isCorrect: false },
          { id: "c", label: "拝見しました", isCorrect: false },
          { id: "d", label: "読みましたんです", isCorrect: false },
        ],
        explanation: "Sonkeigo = お + akar ます + になります.",
      },
      {
        id: "tk8-4",
        promptId: "Pilih bentuk rendah hati (Kenjougo) saat berbicara kepada tamu: 'Nama saya Ali':",
        options: [
          { id: "a", label: "アリと申します", isCorrect: true },
          { id: "b", label: "アリとおっしゃいます", isCorrect: false },
          { id: "c", label: "アリと伺います", isCorrect: false },
          { id: "d", label: "アリとご覧になります", isCorrect: false },
        ],
        explanation: "申します (もうします) adalah Kenjougo untuk memperkenalkan nama sendiri.",
      },
      {
        id: "tk8-5",
        promptId: "Apa cara baca yang tepat untuk '交通' dan '通う'?",
        options: [
          { id: "a", label: "こうつう ・ かよう", isCorrect: true },
          { id: "b", label: "こうつう ・ とおる hanya", isCorrect: false },
          { id: "c", label: "ごうつう ・ かよう", isCorrect: false },
          { id: "d", label: "まじつう ・ はこぶ", isCorrect: false },
        ],
        explanation: "交通 = こうつう; 通う (pulang-pergi rutin) = かよう.",
      },
      {
        id: "tk8-6",
        promptId: "Dengarkan audio dan pilih arti kata kerja hormatnya:",
        audioText: "社長は 会議室に いらっしゃいます。",
        options: [
          { id: "a", label: "Direktur sedang berada di ruang rapat", isCorrect: true },
          { id: "b", label: "Direktur sedang makan siang", isCorrect: false },
          { id: "c", label: "Direktur sudah pulang ke rumah", isCorrect: false },
          { id: "d", label: "Direktur membatalkan rapat", isCorrect: false },
        ],
        explanation: "いらっしゃいます adalah bentuk hormat untuk いる / 行く / 来る.",
      },
      {
        id: "tk8-7",
        promptId: "Pilih kata yang memakai radikal 疒 (penyakit):",
        options: [
          { id: "a", label: "病気 ・ 頭痛 (びょうき ・ ずつう)", isCorrect: true },
          { id: "b", label: "旅行 ・ 空港", isCorrect: false },
          { id: "c", label: "図書館 ・ 映画館", isCorrect: false },
          { id: "d", label: "銀行 ・ 郵便局", isCorrect: false },
        ],
        explanation: "病 (sakit) dan 痛 (nyeri) keduanya menggunakan radikal 疒.",
      },
      {
        id: "tk8-8",
        promptId: "Pasangan kata kerja transitif-intransitif yang benar untuk 'Pintu terbuka' (Otomatis):",
        options: [
          { id: "a", label: "ドアが 開きます (あきます)", isCorrect: true },
          { id: "b", label: "ドアが 開けます (あけます)", isCorrect: false },
          { id: "c", label: "ドアを 開きます (あきます)", isCorrect: false },
          { id: "d", label: "ドアに 開けます", isCorrect: false },
        ],
        explanation: "Intransitif memakai が + 開く (あきます).",
      },
    ],
  },
];
