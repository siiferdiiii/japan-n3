import {
  buildAlignedSpans,
  ColoredTextSpan,
  extractJapaneseSpans,
  WordColorPair,
} from "@/lib/word-aligner";

export interface RawCaptionLine {
  start: number;
  end: number;
  jp: string;
}

export interface TranscriptSegment {
  id: string;
  start: number;
  end: number;
  jp: string;
  idText: string;
  jpSpans: ColoredTextSpan[];
  idSpans: ColoredTextSpan[];
  pairs: WordColorPair[];
}

async function translateSingleText(text: string): Promise<string> {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=ja&tl=id&dt=t&q=${encodeURIComponent(
      text
    )}`;
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return "";
    const data = (await res.json()) as Array<Array<[string, string]>>;
    const chunks = data?.[0];
    if (!Array.isArray(chunks)) return "";
    return chunks.map((c) => c[0]).join("").trim();
  } catch {
    return "";
  }
}

export async function translateJapaneseBatch(lines: string[]): Promise<string[]> {
  if (lines.length === 0) return [];
  const translated = new Array<string>(lines.length).fill("");
  const batches: { indices: number[]; texts: string[] }[] = [];

  let i = 0;
  while (i < lines.length) {
    const indices: number[] = [];
    const texts: string[] = [];
    let chars = 0;
    while (
      i < lines.length &&
      texts.length < 36 &&
      chars + lines[i].length < 1600
    ) {
      indices.push(i);
      texts.push(lines[i]);
      chars += lines[i].length + 1;
      i++;
    }
    batches.push({ indices, texts });
  }

  await Promise.all(
    batches.map(async (batch) => {
      const joined = await translateSingleText(batch.texts.join("\n"));
      const splitLines = joined ? joined.split("\n").map((s) => s.trim()) : [];

      if (splitLines.length === batch.texts.length) {
        batch.indices.forEach((origIdx, pos) => {
          translated[origIdx] = splitLines[pos];
        });
      } else if (batch.texts.length <= 15) {
        const individualResults = await Promise.all(
          batch.texts.map((txt) => translateSingleText(txt))
        );
        batch.indices.forEach((origIdx, pos) => {
          translated[origIdx] = individualResults[pos] || "";
        });
      } else {
        batch.indices.forEach((origIdx, pos) => {
          translated[origIdx] = splitLines[pos] ?? "";
        });
      }
    })
  );

  return translated;
}

export async function buildTranslatedSegments(
  videoId: string,
  rawLines: RawCaptionLine[],
  idPrefix = ""
): Promise<TranscriptSegment[]> {
  const limited = rawLines.slice(0, 65);
  const extractedPerLine = limited.map((l) => extractJapaneseSpans(l.jp));
  const flatChunks: string[] = [];
  const lineChunkRanges: { start: number; count: number }[] = [];

  for (const ext of extractedPerLine) {
    const start = flatChunks.length;
    for (const c of ext.chunks) flatChunks.push(c.text);
    lineChunkRanges.push({ start, count: ext.chunks.length });
  }

  const [translations, chunkTranslations] = await Promise.all([
    translateJapaneseBatch(limited.map((l) => l.jp)),
    translateJapaneseBatch(flatChunks),
  ]);

  return limited.map((line, idx) => {
    const idText = translations[idx] || "";
    const range = lineChunkRanges[idx];
    const lineChunkTr = chunkTranslations.slice(
      range.start,
      range.start + range.count
    );
    const aligned = buildAlignedSpans(line.jp, idText, lineChunkTr);
    return {
      id: `${videoId}-${idPrefix}${idx}`,
      start: Number(line.start.toFixed(2)),
      end: Number(line.end.toFixed(2)),
      jp: line.jp,
      idText,
      jpSpans: aligned.jpSpans,
      idSpans: aligned.idSpans,
      pairs: aligned.pairs,
    };
  });
}
