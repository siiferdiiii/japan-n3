import { KanaSoundModule } from "@/types/learning";

export const KANA_SOUND_MODULES: KanaSoundModule[] = [
  {
    id: "ks-dakuten",
    title: "Dakuten (゛) — Bunyi Bergetar",
    badge: "Tanda Kutip",
    summaryId:
      "Menambahkan dua titik kecil (゛) di kanan atas baris K, S, T, dan H mengubah bunyinya menjadi lebih berat/bergetar (G, Z, D, B).",
    ruleTip:
      "K → G · S → Z (し→じ ji) · T → D (ち→ぢ ji, つ→づ zu) · H → B. Berlaku sama untuk Hiragana dan Katakana!",
    pairs: [
      { base: "か・き・く・け・こ", derived: "が・ぎ・ぐ・げ・ご", romaji: "ga · gi · gu · ge · go" },
      { base: "さ・し・す・せ・そ", derived: "ざ・じ・ず・ぜ・ぞ", romaji: "za · ji · zu · ze · zo", note: "し + ゛ dibaca 'ji', bukan 'zi'" },
      { base: "た・ち・つ・て・と", derived: "だ・ぢ・づ・で・ど", romaji: "da · ji · zu · de · do", note: "だ・で・ど paling sering dipakai" },
      { base: "は・ひ・ふ・へ・ほ", derived: "ば・び・ぶ・べ・ぼ", romaji: "ba · bi · bu · be · bo" },
      { base: "カ・サ・タ・ハ", derived: "ガ・ザ・ダ・バ", romaji: "ga · za · da · ba (Katakana)" },
    ],
    quizzes: [
      {
        id: "ksq-1",
        mode: "listen",
        promptId: "Dengarkan audio. Mana pasangan huruf yang tepat?",
        audioText: "ごはん",
        options: [
          {
            id: "a",
            label: "こはん (kohan)",
            isCorrect: false,
            explanation: "Huruf pertamanya memakai dakuten (゛), jadi bunyinya 'go', bukan 'ko'.",
          },
          {
            id: "b",
            label: "ごはん (gohan — nasi)",
            isCorrect: true,
            explanation: "Tepat! こ + ゛ menjadi ご (go), membentuk kata ごはん (nasi/makanan).",
          },
          {
            id: "c",
            label: "ごぱん (gopan)",
            isCorrect: false,
            explanation: "Huruf は di sini tidak memakai handakuten (゜).",
          },
        ],
      },
      {
        id: "ksq-2",
        mode: "read",
        promptId: "Bagaimana cara membaca kata berikut?",
        promptJp: "かぞく",
        audioText: "かぞく",
        options: [
          {
            id: "a",
            label: "kasoku",
            isCorrect: false,
            explanation: "ぞ memiliki dakuten sehingga S berubah menjadi Z (zo).",
          },
          {
            id: "b",
            label: "kazoku (keluarga)",
            isCorrect: true,
            explanation: "Benar! そ + ゛ = ぞ (zo), sehingga dibaca kazoku.",
          },
          {
            id: "c",
            label: "gazoku",
            isCorrect: false,
            explanation: "Huruf pertama か tidak memiliki tanda dakuten.",
          },
        ],
      },
      {
        id: "ksq-3",
        mode: "read",
        promptId: "Manakah huruf Katakana untuk bunyi 'BI' seperti pada 'ビール' (bir)?",
        promptJp: "＿ール",
        audioText: "ビール",
        options: [
          {
            id: "a",
            label: "ヒ",
            isCorrect: false,
            explanation: "ヒ dibaca 'hi'. Tambahkan dakuten untuk bunyi 'bi'.",
          },
          {
            id: "b",
            label: "ビ",
            isCorrect: true,
            explanation: "Betul! ヒ + ゛ = ビ (bi) → ビール (biiru / bir).",
          },
          {
            id: "c",
            label: "ピ",
            isCorrect: false,
            explanation: "ピ memakai lingkaran kecil (handakuten) dan dibaca 'pi'.",
          },
        ],
      },
    ],
  },
  {
    id: "ks-handakuten",
    title: "Handakuten (゜) — Bunyi P",
    badge: "Lingkaran Kecil",
    summaryId:
      "Menambahkan lingkaran kecil (゜) hanya berlaku pada baris H (は行 / ハ行), mengubah bunyi 'H/F' menjadi 'P' yang tegas.",
    ruleTip: "Ingat rumus mudah: Baris H + lingkaran (゜) = P (pa, pi, pu, pe, po).",
    pairs: [
      { base: "は・ひ・ふ・へ・ほ", derived: "ぱ・ぴ・ぷ・ぺ・ぽ", romaji: "pa · pi · pu · pe · po" },
      { base: "ハ・ヒ・フ・ヘ・ホ", derived: "パ・ピ・プ・ペ・ポ", romaji: "pa · pi · pu · pe · po (Katakana)" },
      { derived: "パン", romaji: "pan (roti)", note: "Contoh kata sehari-hari" },
      { derived: "えんぴつ", romaji: "enpitsu (pensil)", note: "ひ + ゜ = ぴ (pi)" },
      { derived: "てんぷら", romaji: "tenpura (tempura)", note: "ふ + ゜ = ぷ (pu)" },
    ],
    quizzes: [
      {
        id: "ksq-4",
        mode: "read",
        promptId: "Bagaimana cara membaca kata Katakana berikut?",
        promptJp: "パソコン",
        audioText: "パソコン",
        options: [
          {
            id: "a",
            label: "basokon",
            isCorrect: false,
            explanation: "Tanda di kanan atas パ adalah lingkaran (゜), bukan titik dua (゛).",
          },
          {
            id: "b",
            label: "pasokon (komputer/PC)",
            isCorrect: true,
            explanation: "Benar! ハ + ゜ = パ (pa), dibaca pasokon.",
          },
          {
            id: "c",
            label: "hasokon",
            isCorrect: false,
            explanation: "Tanpa tanda baru dibaca 'ha'; dengan lingkaran kecil dibaca 'pa'.",
          },
        ],
      },
      {
        id: "ksq-5",
        mode: "listen",
        promptId: "Dengarkan audio. Manakah penulisan Hiragana yang sesuai?",
        audioText: "さんぽ",
        options: [
          {
            id: "a",
            label: "さんほ (sanho)",
            isCorrect: false,
            explanation: "Huruf terakhir berbunyi 'po', harus memakai lingkaran kecil (゜).",
          },
          {
            id: "b",
            label: "さんぼ (sanbo)",
            isCorrect: false,
            explanation: "ぼ memakai dakuten (゛) dan dibaca 'bo'.",
          },
          {
            id: "c",
            label: "さんぽ (sanpo — jalan-jalan)",
            isCorrect: true,
            explanation: "Tepat! ほ + ゜ = ぽ (po) → さんぽ (jalan santai).",
          },
        ],
      },
    ],
  },
  {
    id: "ks-youon",
    title: "Youon (ゃ・ゅ・ょ) — Bunyi Gabung",
    badge: "Huruf Kecil Y",
    summaryId:
      "Huruf berakhiran vokal 'i' (き, し, ち, に, ひ, み, り + versi dakuten/handakuten) digabung dengan ゃ・ゅ・ょ kecil menjadi 1 suku kata gabungan.",
    ruleTip:
      "Perhatikan ukuran huruf: や besar (kya ❌ / kiya ⭕), sedangkan ゃ kecil melebur langsung menjadi 1 ketukan (きゃ = kya).",
    pairs: [
      { base: "き + ゃ/ゅ/ょ", derived: "きゃ・きゅ・きょ", romaji: "kya · kyu · kyo" },
      { base: "し + ゃ/ゅ/ょ", derived: "しゃ・しゅ・しょ", romaji: "sha · shu · sho" },
      { base: "ち + ゃ/ゅ/ょ", derived: "ちゃ・ちゅ・ちょ", romaji: "cha · chu · cho" },
      { base: "じ + ゃ/ゅ/ょ", derived: "じゃ・じゅ・じょ", romaji: "ja · ju · jo" },
      { base: "シャ・チュ・ジョ", derived: "シャツ・チュー・ジョ", romaji: "sha · chu · jo (Katakana)" },
    ],
    quizzes: [
      {
        id: "ksq-6",
        mode: "read",
        promptId: "Bandingkan dua kata ini. Mana cara baca yang benar untuk 'びょういん'?",
        promptJp: "びょういん",
        audioText: "びょういん",
        options: [
          {
            id: "a",
            label: "biyouin (salon kecantikan)",
            isCorrect: false,
            explanation: "biyouin ditulis びよういん (よ besar), artinya salon kecantikan!",
          },
          {
            id: "b",
            label: "byouin (rumah sakit)",
            isCorrect: true,
            explanation: "Benar! び + ょ kecil = byo + う panjang = byouin (rumah sakit).",
          },
          {
            id: "c",
            label: "pyouin",
            isCorrect: false,
            explanation: "び memakai dakuten (゛), bukan handakuten (゜).",
          },
        ],
      },
      {
        id: "ksq-7",
        mode: "listen",
        promptId: "Dengarkan audio untuk kata 'teh hijau'. Penulisan mana yang benar?",
        audioText: "おちゃ",
        options: [
          {
            id: "a",
            label: "おちや (ochiya)",
            isCorrect: false,
            explanation: "Di sini や harus kecil (ゃ) agar melebur menjadi 'cha'.",
          },
          {
            id: "b",
            label: "おちゃ (ocha)",
            isCorrect: true,
            explanation: "Tepat! ち + ゃ kecil = cha → おちゃ (teh).",
          },
          {
            id: "c",
            label: "おしゃ (osha)",
            isCorrect: false,
            explanation: "Audio berbunyi 'cha' (ちゃ), bukan 'sha' (しゃ).",
          },
        ],
      },
      {
        id: "ksq-8",
        mode: "read",
        promptId: "Apa cara baca kata Katakana 'シャワー'?",
        promptJp: "シャワー",
        audioText: "シャワー",
        options: [
          {
            id: "a",
            label: "shiyawaa",
            isCorrect: false,
            explanation: "ャ adalah ヤ kecil, sehingga melebur dengan シ menjadi 'sha'.",
          },
          {
            id: "b",
            label: "shawaa (shower / mandi pancuran)",
            isCorrect: true,
            explanation: "Benar! シ + ャ = sha + ワ + ー = shawaa.",
          },
          {
            id: "c",
            label: "chawaa",
            isCorrect: false,
            explanation: "シ (shi) + ャ menghasilkan 'sha', bukan 'cha'.",
          },
        ],
      },
    ],
  },
  {
    id: "ks-sokuon",
    title: "Sokuon (っ / ッ) — Jeda Konsonan Ganda",
    badge: "Tsu Kecil",
    summaryId:
      "Huruf っ (Hiragana) atau ッ (Katakana) kecil TIDAK dibaca 'tsu'. Fungsinya menahan napas 1 ketukan sebelum konsonan berikutnya (seperti huruf ganda).",
    ruleTip:
      "Salah panjang jeda bisa mengubah arti total! Contoh: おと (oto = suara) vs おっと (otto = suami), きて (kite = datanglah) vs きって (kitte = prangko).",
    pairs: [
      { base: "きて (kite)", derived: "きって (kitte)", romaji: "Datanglah vs Prangko" },
      { base: "おと (oto)", derived: "おっと (otto)", romaji: "Suara vs Suami" },
      { base: "さか (saka)", derived: "さっか (sakka)", romaji: "Tanjakan vs Penulis" },
      { derived: "コップ", romaji: "koppu (gelas)", note: "ッ menggandakan bunyi 'p'" },
      { derived: "チケット", romaji: "chiketto (tiket)", note: "ッ menggandakan bunyi 't'" },
    ],
    quizzes: [
      {
        id: "ksq-9",
        mode: "listen",
        promptId: "Dengarkan audio untuk kata 'tiket kereta'. Penulisan mana yang tepat?",
        audioText: "きっぷ",
        options: [
          {
            id: "a",
            label: "きつぷ (kitsupu)",
            isCorrect: false,
            explanation: "つ besar dibaca 'tsu', padahal di sini hanya jeda konsonan 'pp'.",
          },
          {
            id: "b",
            label: "きっぷ (kippu)",
            isCorrect: true,
            explanation: "Benar! っ kecil menahan jeda sebelum ぷ menjadi 'kippu'.",
          },
          {
            id: "c",
            label: "きふ (kifu)",
            isCorrect: false,
            explanation: "Audio terdengar jelas ada jeda hentakan dan bunyi 'p'.",
          },
        ],
      },
      {
        id: "ksq-10",
        mode: "read",
        promptId: "Manakah yang berarti 'Majalah' (zasshi)?",
        promptJp: "zasshi",
        audioText: "ざっし",
        options: [
          {
            id: "a",
            label: "ざし",
            isCorrect: false,
            explanation: "ざし dibaca 'zashi' (1 ketukan kurang).",
          },
          {
            id: "b",
            label: "ざっし",
            isCorrect: true,
            explanation: "Tepat! ざ + っ + し = zasshi (majalah).",
          },
          {
            id: "c",
            label: "さっし",
            isCorrect: false,
            explanation: "Huruf pertamanya memakai dakuten (ざ = za), bukan さ (sa).",
          },
        ],
      },
    ],
  },
  {
    id: "ks-chouon",
    title: "Chouon (あいうえお / ー) — Vokal Panjang",
    badge: "Bunyi Panjang",
    summaryId:
      "Dalam bahasa Jepang, panjang-pendek vokal membedakan arti kata! Di Hiragana vokal dipanjangkan dengan huruf vokal/う, di Katakana cukup memakai tanda garis 'ー'.",
    ruleTip:
      "Aturan Hiragana: vokal 'o' paling sering dipanjangkan dengan う (contoh: とうきょう = toukyou). Vokal 'e' sering dipanjangkan dengan い (contoh: せんせい = sensei).",
    pairs: [
      { base: "おばさん (1 ketukan)", derived: "おばあさん (2 ketukan)", romaji: "Bibi vs Nenek", note: "Vokal 'a' panjang pakai あ" },
      { base: "おじさん (1 ketukan)", derived: "おじいさん (2 ketukan)", romaji: "Paman vs Kakek", note: "Vokal 'i' panjang pakai い" },
      { base: "ゆき (salju)", derived: "ゆうき (keberanian)", romaji: "yuki vs yuuki", note: "Vokal 'u' panjang pakai う" },
      { derived: "せんせい", romaji: "sensee (guru)", note: "え + い sering dibaca 'ee' panjang" },
      { derived: "ケーキ / ノート", romaji: "keeki (kue) / nooto (buku catatan)", note: "Katakana pakai strip 'ー'" },
    ],
    quizzes: [
      {
        id: "ksq-11",
        mode: "read",
        promptId: "Manakah kata yang berarti 'Nenek' (bukan 'Bibi')?",
        promptJp: "おばさん vs おばあさん",
        audioText: "おばあさん",
        options: [
          {
            id: "a",
            label: "おばさん (obasan)",
            isCorrect: false,
            explanation: "おばさん (a pendek) berarti bibi/tante.",
          },
          {
            id: "b",
            label: "おばあさん (obaasan)",
            isCorrect: true,
            explanation: "Benar! Tambahan あ memanjangkan bunyi 'a' → obaasan (nenek).",
          },
          {
            id: "c",
            label: "おじいさん (ojiisan)",
            isCorrect: false,
            explanation: "おじいさん berarti kakek.",
          },
        ],
      },
      {
        id: "ksq-12",
        mode: "listen",
        promptId: "Dengarkan audio untuk 'Taksi'. Penulisan Katakana mana yang benar?",
        audioText: "タクシー",
        options: [
          {
            id: "a",
            label: "タクシ (takushi)",
            isCorrect: false,
            explanation: "Akhiran 'i' pada kata serapan 'taxi' dipanjangkan dengan ー.",
          },
          {
            id: "b",
            label: "タクシー (takushii)",
            isCorrect: true,
            explanation: "Tepat! Tanda ー memanjangkan bunyi シ menjadi 'shii'.",
          },
          {
            id: "c",
            label: "タークシ (taakushi)",
            isCorrect: false,
            explanation: "Bunyi panjangnya ada di akhir (シー), bukan di awal.",
          },
        ],
      },
    ],
  },
];
