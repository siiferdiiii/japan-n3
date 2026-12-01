import fs from "node:fs";
import path from "node:path";

const HIRAGANA_LIST = [
  ["h-a", "あ", "a", "Vokal Hiragana", "Huruf 'A' dengan lengkungan melingkar di bawah."],
  ["h-i", "い", "i", "Vokal Hiragana", "Dua garis tegak melengkung seperti dua huruf 'i'."],
  ["h-u", "う", "u", "Vokal Hiragana", "Seperti telinga menghadap ke kiri dengan titik di atas."],
  ["h-e", "え", "e", "Vokal Hiragana", "Mirip burung flamingo berdiri satu kaki."],
  ["h-o", "お", "o", "Vokal Hiragana", "Pemain golf memukul bola dengan titik di kanan atas."],

  ["h-ka", "か", "ka", "Baris K Hiragana", "Pedang memotong kayu dengan percikan di kanan."],
  ["h-ki", "き", "ki", "Baris K Hiragana", "Bentuknya menyerupai kunci (Key)."],
  ["h-ku", "く", "ku", "Baris K Hiragana", "Paruh burung Kukoo terbuka ke kanan."],
  ["h-ke", "け", "ke", "Baris K Hiragana", "Tong kayu (Keg) berdiri tegak."],
  ["h-ko", "こ", "ko", "Baris K Hiragana", "Dua garis sejajar seperti dua koin."],

  ["h-sa", "さ", "sa", "Baris S Hiragana", "Mirip き dengan satu garis melintang saja."],
  ["h-shi", "し", "shi", "Baris S Hiragana", "Kail pancing melengkung ke atas."],
  ["h-su", "す", "su", "Baris S Hiragana", "Lingkaran kecil yang turun ke bawah (Swing)."],
  ["h-se", "せ", "se", "Baris S Hiragana", "Mulut terbuka lebar mengucapkan 'Se!'."],
  ["h-so", "そ", "so", "Baris S Hiragana", "Jahitan zigzag dari atas ke bawah (Sew)."],

  ["h-ta", "た", "ta", "Baris T Hiragana", "Terlihat seperti huruf 't' dan 'a' berdampingan."],
  ["h-chi", "ち", "chi", "Baris T Hiragana", "Mirip angka 5 yang melengkung."],
  ["h-tsu", "つ", "tsu", "Baris T Hiragana", "Gelombang tsunami yang menggulung ke bawah."],
  ["h-te", "て", "te", "Baris T Hiragana", "Tangan (Te) membentuk lengkungan huruf C."],
  ["h-to", "と", "to", "Baris T Hiragana", "Jari kaki (Toe) dengan duri kecil di atas."],

  ["h-na", "な", "na", "Baris N Hiragana", "Salib kecil di kiri dengan ikatan simpul di kanan."],
  ["h-ni", "に", "ni", "Baris N Hiragana", "Lutut (Knee) dengan dua garis sejajar di kanan."],
  ["h-nu", "ぬ", "nu", "Baris N Hiragana", "Mie (Noodle) yang melingkar dengan simpul ekor."],
  ["h-ne", "ね", "ne", "Baris N Hiragana", "Kucing (Neko) yang meringkuk dengan ekor melingkar."],
  ["h-no", "の", "no", "Baris N Hiragana", "Lingkaran tunggal seperti tanda larangan (No)."],

  ["h-ha", "は", "ha", "Baris H Hiragana", "Mirip huruf 'H' dan 'a' — tertawa 'Ha!'."],
  ["h-hi", "ひ", "hi", "Baris H Hiragana", "Senyum lebar (Hehe) dengan dua ujung atas."],
  ["h-fu", "ふ", "fu", "Baris H Hiragana", "Gunung Fuji dengan awan di atas dan kaki di samping."],
  ["h-he", "へ", "he", "Baris H Hiragana", "Puncak bukit mendaki lalu turun landai."],
  ["h-ho", "ほ", "ho", "Baris H Hiragana", "Mirip は tetapi dengan dua garis mendatar di kanan."],

  ["h-ma", "ま", "ma", "Baris M Hiragana", "Tiang kapal dengan dua layar dan simpul di bawah."],
  ["h-mi", "み", "mi", "Baris M Hiragana", "Angka 21 yang disambung elegan."],
  ["h-mu", "む", "mu", "Baris M Hiragana", "Wajah sapi bersuara 'Muu' dengan tanduk titik."],
  ["h-me", "め", "me", "Baris M Hiragana", "Mirip ぬ tetapi tanpa simpul di ujung bawah."],
  ["h-mo", "も", "mo", "Baris M Hiragana", "Kail pancing (し) dengan dua umpan garis (More)."],

  ["h-ya", "や", "ya", "Baris Y Hiragana", "Kepala yak bertanduk di atas tiang melengkung."],
  ["h-yu", "ゆ", "yu", "Baris Y Hiragana", "Ikan berenang melingkar."],
  ["h-yo", "よ", "yo", "Baris Y Hiragana", "Yo-yo yang tergantung dengan simpul di bawah."],

  ["h-ra", "ら", "ra", "Baris R Hiragana", "Kelinci (Rabbit) duduk dengan telinga di atas."],
  ["h-ri", "り", "ri", "Baris R Hiragana", "Aliran sungai (River) dengan dua garis vertikal."],
  ["h-ru", "る", "ru", "Baris R Hiragana", "Angka 3 dengan lingkaran kecil di ujung (berbeda dengan ろ)."],
  ["h-re", "れ", "re", "Baris R Hiragana", "Mirip ね tetapi ujung kanannya melenting keluar."],
  ["h-ro", "ろ", "ro", "Baris R Hiragana", "Angka 3 polos tanpa lingkaran di ujung."],

  ["h-wa", "わ", "wa", "Baris W & N Hiragana", "Mirip れ dengan lengkungan membulat ke dalam."],
  ["h-wo", "を", "o (wo)", "Baris W & N Hiragana", "Orang melompat rintangan—partikel objek 'o'."],
  ["h-n", "ん", "n", "Baris W & N Hiragana", "Satu goresan mengalir seperti huruf 'n' miring."],
];

const KATAKANA_LIST = [
  ["k-a", "ア", "a", "Vokal Katakana", "Kapak (Axe) tajam mengarah ke kiri."],
  ["k-i", "イ", "i", "Vokal Katakana", "Tiang penyangga (Easel) miring ke kiri."],
  ["k-u", "ウ", "u", "Vokal Katakana", "Payung kotak dengan pegangan di atas."],
  ["k-e", "エ", "e", "Vokal Katakana", "Balok besi berbentuk huruf 'I' kapital."],
  ["k-o", "オ", "o", "Vokal Katakana", "Penari opera mengangkat tangan ke samping."],

  ["k-ka", "カ", "ka", "Baris K Katakana", "Versi bersudut tajam dari Hiragana か."],
  ["k-ki", "キ", "ki", "Baris K Katakana", "Bagian atas kunci (Key) tanpa lengkungan bawah."],
  ["k-ku", "ク", "ku", "Baris K Katakana", "Seperti angka 7 melengkung ke bawah."],
  ["k-ke", "ケ", "ke", "Baris K Katakana", "Huruf 'K' yang berbaring ke samping."],
  ["k-ko", "コ", "ko", "Baris K Katakana", "Sudut kotak menghadap ke kiri."],

  ["k-sa", "サ", "sa", "Baris S Katakana", "Pagar dengan dua tiang vertikal berbeda panjang."],
  ["k-shi", "シ", "shi", "Baris S Katakana", "Wajah tersenyum menghadap ke atas kanan (bandingkan dengan ツ)."],
  ["k-su", "ス", "su", "Baris S Katakana", "Pelari melangkah cepat ke kanan bawah."],
  ["k-se", "セ", "se", "Baris S Katakana", "Versi tegas bersudut dari Hiragana せ."],
  ["k-so", "ソ", "so", "Baris S Katakana", "Dua garis turun mengarah ke bawah kiri (bandingkan dengan ン)."],

  ["k-ta", "タ", "ta", "Baris T Katakana", "Mirip ク dengan garis silang kecil di tengah."],
  ["k-chi", "チ", "chi", "Baris T Katakana", "Pemain baseball (Cheer) bersiap memukul."],
  ["k-tsu", "ツ", "tsu", "Baris T Katakana", "Tiga garis turun dari atas ke bawah kiri."],
  ["k-te", "テ", "te", "Baris T Katakana", "Tiang telepon dengan dua palang atas."],
  ["k-to", "ト", "to", "Baris T Katakana", "Totem tegak dengan cabang di kanan."],

  ["k-na", "ナ", "na", "Baris N Katakana", "Tanda tambah (+) yang melengkung ke kiri bawah."],
  ["k-ni", "ニ", "ni", "Baris N Katakana", "Dua garis sejajar seperti angka 2 dalam kanji (二)."],
  ["k-nu", "ヌ", "nu", "Baris N Katakana", "Sumpit menyilang menjepit mie (Noodle)."],
  ["k-ne", "ネ", "ne", "Baris N Katakana", "Sarang burung (Nest) di atas tiang."],
  ["k-no", "ノ", "no", "Baris N Katakana", "Satu garis miring menyapu ke kiri bawah."],

  ["k-ha", "ハ", "ha", "Baris H Katakana", "Dua sisi gunung/atap terpisah di puncak."],
  ["k-hi", "ヒ", "hi", "Baris H Katakana", "Orang menyeringai dari samping ('Hi!')."],
  ["k-fu", "フ", "fu", "Baris H Katakana", "Siku tajam mengarah ke kiri bawah."],
  ["k-he", "ヘ", "he", "Baris H Katakana", "Bentuknya hampir identik dengan Hiragana へ."],
  ["k-ho", "ホ", "ho", "Baris H Katakana", "Salib suci dengan dua kaki penopang di bawah."],

  ["k-ma", "マ", "ma", "Baris M Katakana", "Sudut tajam seperti paruh burung merpati."],
  ["k-mi", "ミ", "mi", "Baris M Katakana", "Tiga garis sejajar miring (Three -> Mi)."],
  ["k-mu", "ム", "mu", "Baris M Katakana", "Segitiga terbuka di kiri bawah."],
  ["k-me", "メ", "me", "Baris M Katakana", "Tanda silang (X) dengan garis kiri melengkung."],
  ["k-mo", "モ", "mo", "Baris M Katakana", "Versi kaku bersudut dari Hiragana も."],

  ["k-ya", "ヤ", "ya", "Baris Y Katakana", "Versi tajam dari Hiragana や tanpa titik."],
  ["k-yu", "ユ", "yu", "Baris Y Katakana", "Periskop kapal selam di atas garis datar."],
  ["k-yo", "ヨ", "yo", "Baris Y Katakana", "Huruf 'E' terbalik menghadap ke kiri."],

  ["k-ra", "ラ", "ra", "Baris R Katakana", "Kursi goyang kecil menghadap ke kiri."],
  ["k-ri", "リ", "ri", "Baris R Katakana", "Dua garis vertikal seperti Hiragana り."],
  ["k-ru", "ル", "ru", "Baris R Katakana", "Dua kaki melangkah ke arah berlawanan."],
  ["k-re", "レ", "re", "Baris R Katakana", "Garis tunggal naik tajam ke kanan atas."],
  ["k-ro", "ロ", "ro", "Baris R Katakana", "Kotak persegi sempurna seperti mulut (口)."],

  ["k-wa", "ワ", "wa", "Baris W & N Katakana", "Gelas anggur (Wine) dengan satu sisi terbuka."],
  ["k-wo", "ヲ", "o (wo)", "Baris W & N Katakana", "Mirip ラ dengan garis melintang di tengah."],
  ["k-n", "ン", "n", "Baris W & N Katakana", "Satu titik dan sapuan naik ke kanan atas (bandingkan dengan ソ)."],
];

const SCALE = 100 / 109;

function scaleSvgPathD(d) {
  return d.replace(/-?\d+(\.\d+)?/g, (num) => {
    const scaled = parseFloat(num) * SCALE;
    return Number(scaled.toFixed(1)).toString();
  });
}

function cubicPoint(p0, p1, p2, p3, t) {
  const mt = 1 - t;
  const x =
    mt * mt * mt * p0.x +
    3 * mt * mt * t * p1.x +
    3 * mt * t * t * p2.x +
    t * t * t * p3.x;
  const y =
    mt * mt * mt * p0.y +
    3 * mt * mt * t * p1.y +
    3 * mt * t * t * p2.y +
    t * t * t * p3.y;
  return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) };
}

function sampleScaledPath(scaledD) {
  const tokens = scaledD.match(/[a-zA-Z]|-?\d+(\.\d+)?/g) ?? [];
  const points = [];
  let idx = 0;
  let cur = { x: 0, y: 0 };
  let lastC2 = null;
  let cmd = "";

  const nextNum = () => parseFloat(tokens[idx++]);

  while (idx < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[idx])) {
      cmd = tokens[idx++];
    }

    if (cmd === "M" || cmd === "m") {
      const x = nextNum();
      const y = nextNum();
      cur = cmd === "m" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      points.push({ x: Number(cur.x.toFixed(1)), y: Number(cur.y.toFixed(1)) });
      cmd = cmd === "m" ? "l" : "L";
      lastC2 = null;
    } else if (cmd === "L" || cmd === "l") {
      const x = nextNum();
      const y = nextNum();
      const target = cmd === "l" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      const mid = {
        x: Number(((cur.x + target.x) / 2).toFixed(1)),
        y: Number(((cur.y + target.y) / 2).toFixed(1)),
      };
      points.push(mid, { x: Number(target.x.toFixed(1)), y: Number(target.y.toFixed(1)) });
      cur = target;
      lastC2 = null;
    } else if (cmd === "H" || cmd === "h") {
      const x = nextNum();
      const target = { x: cmd === "h" ? cur.x + x : x, y: cur.y };
      points.push({ x: Number(target.x.toFixed(1)), y: Number(target.y.toFixed(1)) });
      cur = target;
      lastC2 = null;
    } else if (cmd === "V" || cmd === "v") {
      const y = nextNum();
      const target = { x: cur.x, y: cmd === "v" ? cur.y + y : y };
      points.push({ x: Number(target.x.toFixed(1)), y: Number(target.y.toFixed(1)) });
      cur = target;
      lastC2 = null;
    } else if (cmd === "C" || cmd === "c") {
      const x1 = nextNum();
      const y1 = nextNum();
      const x2 = nextNum();
      const y2 = nextNum();
      const x = nextNum();
      const y = nextNum();
      const p1 = cmd === "c" ? { x: cur.x + x1, y: cur.y + y1 } : { x: x1, y: y1 };
      const p2 = cmd === "c" ? { x: cur.x + x2, y: cur.y + y2 } : { x: x2, y: y2 };
      const p3 = cmd === "c" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      for (const t of [0.33, 0.66, 1]) {
        points.push(cubicPoint(cur, p1, p2, p3, t));
      }
      cur = p3;
      lastC2 = p2;
    } else if (cmd === "S" || cmd === "s") {
      const x2 = nextNum();
      const y2 = nextNum();
      const x = nextNum();
      const y = nextNum();
      const p1 = lastC2
        ? { x: 2 * cur.x - lastC2.x, y: 2 * cur.y - lastC2.y }
        : { ...cur };
      const p2 = cmd === "s" ? { x: cur.x + x2, y: cur.y + y2 } : { x: x2, y: y2 };
      const p3 = cmd === "s" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      for (const t of [0.33, 0.66, 1]) {
        points.push(cubicPoint(cur, p1, p2, p3, t));
      }
      cur = p3;
      lastC2 = p2;
    } else {
      idx++;
    }
  }

  return points;
}

async function fetchKanjiVgStrokes(char) {
  const hex = char.codePointAt(0).toString(16).padStart(5, "0");
  const url = `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed KanjiVG fetch for ${char} (${hex}): ${res.status}`);
  }
  const svg = await res.text();
  const matches = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)];
  return matches.map((m) => {
    const scaledD = scaleSvgPathD(m[1]);
    return {
      d: scaledD,
      points: sampleScaledPath(scaledD),
    };
  });
}

async function main() {
  const allDefs = [
    ...HIRAGANA_LIST.map((item) => ({ item, script: "hiragana" })),
    ...KATAKANA_LIST.map((item) => ({ item, script: "katakana" })),
  ];

  const output = new Array(allDefs.length);
  const CONCURRENCY = 12;

  for (let i = 0; i < allDefs.length; i += CONCURRENCY) {
    const slice = allDefs.slice(i, i + CONCURRENCY);
    await Promise.all(
      slice.map(async ({ item, script }, offset) => {
        const [id, char, romaji, rowLabel, mnemonic] = item;
        const strokes = await fetchKanjiVgStrokes(char);
        output[i + offset] = {
          id,
          char,
          romaji,
          script,
          rowLabel,
          mnemonic,
          strokes,
        };
      })
    );
    process.stdout.write(
      `\rImported Kana strokes: ${Math.min(i + CONCURRENCY, allDefs.length)}/${allDefs.length}`
    );
  }
  console.log("");

  const outDir = path.join(process.cwd(), "src", "data", "generated");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "kana-92.json");
  fs.writeFileSync(outPath, JSON.stringify(output), "utf8");
  console.log(`Saved ${output.length} Kana characters to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
