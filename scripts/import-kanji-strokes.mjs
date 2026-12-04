import fs from "node:fs";
import path from "node:path";
import { parseAndScaleKanjiVgPath } from "./svg-stroke-utils.mjs";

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

const N3_KANJI_CHARS = [
  ..."決定約束政治法律権義務責任規則制許可禁認証査判断選挙議案条件守警察罪税",
  ..."経済財資費収支払預貯価値格額算勘商貿易輸営職給労企課係担当株券富貧損得印刷誌",
  ..."情報伝連絡告呼叫笑泣怒悲喜感想願望希期信頼疑相談対応接招辞礼謝褒批評表番",
  ..."識論述記録筆訳典術芸演劇曲拍賞競争勝敗負戦闘武歴史博卒修講育養訓慣念実例仮",
  ..."彼妻夫婦婚恋愛優秀偉老若幼孫祖仲敵隊団群衆官役僚輩君僕皆諸個各共互努",
  ..."現在過去末未頃際瞬刻永久延伸縮増減加除倍率割程均等差越超境域隅端側逆順席並",
  ..."移戻進退逃追迷訪寄迎渡登沈浮流泳滑倒折破壊抜挿抱握投打振触巻結宿泊停駐座",
  ..."改換替整備準構造成功果保存残消滅失探捜捕救助護援絶解管処置積挑",
  ..."環然宇宙星陽影響波震災害険燃焼煙灰炭鉄銅鉱油毒葉枝根植咲枯虫獣",
  ..."美清潔汚複雑単純豊乏満欠密粗濃薄深浅硬軟鋭鈍疲眠酔恐怖驚困幸福栄夢態容",
];

async function fetchKanjiVgStrokes(char) {
  const hex = char.codePointAt(0).toString(16).padStart(5, "0");
  const url = `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${hex}.svg`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Failed KanjiVG fetch for ${char} (${hex}): ${res.status}`);
  }
  const svg = await res.text();
  const matches = [...svg.matchAll(/<path[^>]*\sd="([^"]+)"/g)];
  return matches.map((m) => parseAndScaleKanjiVgPath(m[1]));
}

async function main() {
  const forceAll = process.argv.includes("--force");
  const outDir = path.join(process.cwd(), "src", "data", "generated");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "kanji-strokes.json");

  let existing = {};
  if (fs.existsSync(outPath)) {
    existing = JSON.parse(fs.readFileSync(outPath, "utf8"));
  }

  const extraChars = process.argv.slice(2).filter((arg) => arg !== "--force");
  const targetChars = Array.from(
    new Set([...N5_KANJI_CHARS, ...N4_KANJI_CHARS, ...N3_KANJI_CHARS, ...extraChars].filter((c) => c.trim().length > 0))
  );
  const pending = forceAll ? targetChars : targetChars.filter((c) => !existing[c]);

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
