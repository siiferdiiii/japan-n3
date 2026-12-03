import fs from "node:fs";
import path from "node:path";

const N5_KANJI_CHARS = [
  // Angka & Waktu (23)
  "一", "二", "三", "四", "五", "六", "七", "八", "九", "十",
  "百", "千", "万", "円", "日", "月", "年", "時", "分", "半",
  "今", "週", "毎",
  // Alam, Arah & Tempat (24)
  "山", "川", "水", "火", "木", "金", "土", "天", "気", "雨",
  "空", "上", "下", "中", "外", "左", "右", "前", "後", "北",
  "南", "東", "西", "国",
  // Manusia, Keluarga & Tubuh (16)
  "人", "男", "女", "子", "父", "母", "友", "先", "生", "名",
  "目", "耳", "口", "手", "足", "力",
  // Sekolah, Kota & Benda (15)
  "学", "校", "本", "語", "文", "字", "車", "電", "駅", "道",
  "店", "社", "魚", "肉", "茶",
  // Kata Kerja Inti N5 (17)
  "行", "来", "帰", "食", "飲", "見", "聞", "読", "書", "話",
  "買", "立", "休", "入", "出", "会", "言",
  // Kata Sifat & Tanya (13)
  "大", "小", "高", "安", "新", "古", "長", "多", "少", "白",
  "赤", "青", "何",
];

const N4_KANJI_CHARS = [
  // Manusia, Keluarga & Kesehatan (28)
  "兄", "姉", "弟", "妹", "親", "族", "私", "自", "者", "員",
  "客", "医", "師", "世", "界", "顔", "声", "心", "思", "意",
  "体", "首", "頭", "病", "薬", "元", "死", "達",
  // Waktu, Musim & Alam (28)
  "朝", "昼", "夕", "夜", "晩", "春", "夏", "秋", "冬", "曜",
  "昨", "度", "回", "晴", "雲", "風", "雪", "海", "池", "野",
  "地", "島", "林", "森", "光", "犬", "鳥", "牛",
  // Kota, Rumah & Transportasi (34)
  "旅", "町", "村", "市", "京", "都", "県", "区", "場", "所",
  "室", "屋", "家", "庭", "門", "戸", "階", "台", "院", "館",
  "銀", "郵", "便", "局", "寺", "神", "港", "橋", "船", "飛",
  "転", "建", "交", "通",
  // Pekerjaan, Pendidikan & Keseharian (34)
  "仕", "事", "働", "業", "産", "研", "究", "習", "教", "漢",
  "英", "科", "図", "写", "真", "映", "画", "音", "楽", "歌",
  "試", "験", "題", "答", "紙", "物", "品", "料", "理", "味",
  "飯", "酒", "服", "色",
  // Kata Kerja Inti N4 (40)
  "動", "止", "歩", "走", "乗", "降", "運", "送", "届", "発",
  "着", "始", "終", "開", "閉", "使", "作", "持", "待", "洗",
  "貸", "借", "返", "起", "寝", "売", "切", "押", "引", "落",
  "拾", "集", "覚", "忘", "考", "知", "計", "変", "調", "説",
  // Kata Sifat, Arah & Konsep N4 (36)
  "早", "速", "遅", "近", "遠", "広", "重", "軽", "強", "弱",
  "明", "暗", "太", "細", "良", "悪", "正", "危", "痛", "苦",
  "寒", "暑", "暖", "涼", "同", "違", "特", "別", "利", "急",
  "注", "合", "用", "全", "有", "無",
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
  const outDir = path.join(process.cwd(), "src", "data", "generated");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "kanji-strokes.json");

  let existing = {};
  if (fs.existsSync(outPath)) {
    existing = JSON.parse(fs.readFileSync(outPath, "utf8"));
  }

  const extraChars = process.argv.slice(2);
  const targetChars = Array.from(
    new Set([...N5_KANJI_CHARS, ...N4_KANJI_CHARS, ...extraChars].filter((c) => c.trim().length > 0))
  );
  const pending = targetChars.filter((c) => !existing[c]);

  console.log(`Total requested: ${targetChars.length}, already cached: ${targetChars.length - pending.length}, fetching: ${pending.length}`);

  const CONCURRENCY = 12;
  for (let i = 0; i < pending.length; i += CONCURRENCY) {
    const slice = pending.slice(i, i + CONCURRENCY);
    await Promise.all(
      slice.map(async (char) => {
        existing[char] = await fetchKanjiVgStrokes(char);
      })
    );
    process.stdout.write(`\rFetched Kanji strokes: ${Math.min(i + CONCURRENCY, pending.length)}/${pending.length}`);
  }
  if (pending.length > 0) console.log("");

  fs.writeFileSync(outPath, JSON.stringify(existing), "utf8");
  console.log(`Saved ${Object.keys(existing).length} Kanji stroke maps to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
