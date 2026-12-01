import fs from "node:fs";
import path from "node:path";

const SOURCES = [
  {
    level: "n5",
    url: "https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n5.csv",
  },
  {
    level: "n4",
    url: "https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n4.csv",
  },
  {
    level: "n3",
    url: "https://raw.githubusercontent.com/jamsinclair/open-anki-jlpt-decks/main/src/n3.csv",
  },
];

function parseCsvLine(line) {
  const fields = [];
  let cur = "";
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      fields.push(cur);
      cur = "";
    } else {
      cur += ch;
    }
  }
  fields.push(cur);
  return fields;
}

function parseCsv(text) {
  const lines = text.replace(/\r/g, "").split("\n").filter((l) => l.trim().length > 0);
  if (lines.length <= 1) return [];
  const header = parseCsvLine(lines[0]);
  const exprIdx = header.indexOf("expression");
  const readIdx = header.indexOf("reading");
  const meanIdx = header.indexOf("meaning");

  const rows = [];
  for (let i = 1; i < lines.length; i++) {
    const cols = parseCsvLine(lines[i]);
    const expression = (cols[exprIdx] ?? "").trim();
    const reading = (cols[readIdx] ?? "").trim() || expression;
    const meaning = (cols[meanIdx] ?? "").trim();
    if (!expression || !meaning) continue;
    rows.push({ expression, reading, meaning });
  }
  return rows;
}

function classifyCategory(enMeaning, reading) {
  const m = enMeaning.toLowerCase();
  if (/^to\s+|;\s*to\s+/.test(m)) return "Kata Kerja";
  if (
    /(morning|evening|night|today|tomorrow|yesterday|week|month|year|hour|minute|second|time|day|o'clock|calendar|century|season|number|zero|one|two|three|four|five|six|seven|eight|nine|ten|hundred|thousand)/.test(
      m
    )
  ) {
    return "Waktu & Angka";
  }
  if (
    /(person|people|friend|teacher|student|doctor|family|mother|father|brother|sister|child|baby|man|woman|worker|boss|president|customer|guest|neighbor|clerk)/.test(
      m
    )
  ) {
    return "Orang & Profesi";
  }
  if (
    /(station|school|hospital|shop|store|library|university|room|house|home|building|street|road|park|airport|train|bus|car|bicycle|plane|subway|city|town|country|place|office|company|bank)/.test(
      m
    )
  ) {
    return "Tempat & Transportasi";
  }
  if (
    /(eat|food|drink|water|tea|coffee|rice|bread|meat|fish|vegetable|fruit|milk|meal|breakfast|lunch|dinner|restaurant|money|price|yen|buy|sell|cook|sugar|salt)/.test(
      m
    )
  ) {
    return "Makanan & Belanja";
  }
  if (
    /(big|small|large|tall|short|long|wide|narrow|hot|cold|warm|cool|good|bad|new|old|young|fast|slow|easy|difficult|hard|cheap|expensive|safe|dangerous|quiet|noisy|clean|dirty|happy|sad|angry|busy|tired|interesting|delicious|beautiful|red|blue|white|black)/.test(
      m
    ) ||
    reading.endsWith("い")
  ) {
    return "Kata Sifat";
  }
  return "Abstrak & Bisnis";
}

function inferPartOfSpeech(enMeaning, category) {
  if (/^to\s+/.test(enMeaning.toLowerCase())) return "Kata Kerja";
  if (category === "Kata Sifat") return "Kata Sifat";
  return "Kosakata JLPT";
}

async function translateBatchEnToId(texts) {
  if (texts.length === 0) return [];
  const results = new Array(texts.length).fill("");
  const batches = [];

  let i = 0;
  while (i < texts.length) {
    const indices = [];
    const slice = [];
    let chars = 0;
    while (i < texts.length && slice.length < 35 && chars + texts[i].length < 950) {
      indices.push(i);
      // Remove newlines inside glosses so line alignment stays exact
      const clean = texts[i].replace(/\n/g, " ");
      slice.push(clean);
      chars += clean.length + 1;
      i++;
    }
    batches.push({ indices, slice });
  }

  const CONCURRENCY = 8;
  for (let b = 0; b < batches.length; b += CONCURRENCY) {
    const windowBatches = batches.slice(b, b + CONCURRENCY);
    await Promise.all(
      windowBatches.map(async (batch) => {
        try {
          const q = batch.slice.join("\n");
          const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=id&dt=t&q=${encodeURIComponent(
            q
          )}`;
          const res = await fetch(url);
          if (!res.ok) throw new Error("HTTP " + res.status);
          const data = await res.json();
          const full = (data?.[0] ?? []).map((chunk) => chunk[0]).join("");
          const lines = full.split("\n").map((s) => s.trim());
          if (lines.length === batch.slice.length) {
            batch.indices.forEach((origIdx, pos) => {
              results[origIdx] = lines[pos] || batch.slice[pos];
            });
          } else {
            batch.indices.forEach((origIdx, pos) => {
              results[origIdx] = batch.slice[pos];
            });
          }
        } catch {
          batch.indices.forEach((origIdx, pos) => {
            results[origIdx] = batch.slice[pos];
          });
        }
      })
    );
    process.stdout.write(
      `\rTranslating batches: ${Math.min(b + CONCURRENCY, batches.length)}/${batches.length}`
    );
  }
  console.log("");
  return results;
}

async function main() {
  const seenExpressions = new Set();
  const collected = [];

  for (const src of SOURCES) {
    console.log(`Fetching ${src.level.toUpperCase()} from ${src.url}...`);
    const res = await fetch(src.url);
    if (!res.ok) {
      throw new Error(`Failed to fetch ${src.url}: ${res.status}`);
    }
    const csv = await res.text();
    const rows = parseCsv(csv);
    let added = 0;
    for (const row of rows) {
      if (seenExpressions.has(row.expression)) continue;
      seenExpressions.add(row.expression);
      collected.push({ ...row, level: src.level });
      added++;
    }
    console.log(`  Parsed ${rows.length} rows (${added} unique added)`);
  }

  console.log(`Total unique JLPT N5-N3 entries: ${collected.length}`);
  const idMeanings = await translateBatchEnToId(collected.map((c) => c.meaning));

  const cards = collected.map((item, idx) => {
    const category = classifyCategory(item.meaning, item.reading);
    const idMeaning = idMeanings[idx] || item.meaning;
    return {
      id: `jlpt-${item.level}-${idx + 1}`,
      japanese: item.expression,
      reading: item.reading,
      romaji: "",
      indonesian: idMeaning,
      partOfSpeech: inferPartOfSpeech(item.meaning, category),
      level: item.level,
      category,
      exampleJp: "",
      exampleId: "",
      acceptedInputs: [item.expression, item.reading, idMeaning.split(",")[0].trim()],
    };
  });

  const outDir = path.join(process.cwd(), "src", "data", "generated");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "jlpt-vocab.json");
  fs.writeFileSync(outPath, JSON.stringify(cards), "utf8");
  console.log(`Saved ${cards.length} cards to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
