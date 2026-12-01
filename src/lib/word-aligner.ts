export interface ColoredTextSpan {
  text: string;
  colorIdx: number | null;
}

export interface WordColorPair {
  jp: string;
  id: string;
  colorIdx: number;
}

const ATTACH_TO_PREV = new Set([
  "は",
  "が",
  "を",
  "に",
  "へ",
  "で",
  "と",
  "も",
  "の",
  "や",
  "か",
  "よ",
  "ね",
  "ぞ",
  "さ",
  "わ",
  "な",
  "ます",
  "まし",
  "ました",
  "ません",
  "でした",
  "です",
  "だ",
  "って",
  "て",
  "た",
  "たい",
  "ない",
  "なかっ",
  "なかった",
  "くだ",
  "さい",
  "ください",
  "れ",
  "られ",
  "せ",
  "させ",
  "みたい",
  "み",
  "から",
  "まで",
  "だけ",
  "ほど",
  "など",
  "ている",
  "ていた",
  "てい",
  "しまう",
  "しまった",
  "しまいます",
  "てる",
  "てた",
  "ではない",
  "では",
  "じゃ",
  "のか",
  "なの",
  "ので",
  "のに",
  "として",
  "には",
  "にも",
]);

const ID_STOP_WORDS = new Set([
  "yang",
  "di",
  "ke",
  "dari",
  "dan",
  "atau",
  "adalah",
  "ini",
  "itu",
  "untuk",
  "dengan",
  "pada",
  "akan",
  "sudah",
  "telah",
  "jika",
  "kalau",
  "bahwa",
  "dalam",
  "saja",
  "nya",
]);

/**
 * Segments a Japanese sentence into clean content phrases using Node/Browser Intl.Segmenter.
 */
export function extractJapaneseSpans(sentence: string): {
  spans: ColoredTextSpan[];
  chunks: { spanIndex: number; text: string; colorIdx: number }[];
} {
  if (!sentence.trim()) {
    return { spans: [], chunks: [] };
  }

  const rawTokens: { text: string; isWord: boolean }[] = [];
  if (typeof Intl !== "undefined" && "Segmenter" in Intl) {
    const segmenter = new Intl.Segmenter("ja", { granularity: "word" });
    for (const seg of segmenter.segment(sentence)) {
      rawTokens.push({ text: seg.segment, isWord: Boolean(seg.isWordLike) });
    }
  } else {
    rawTokens.push({ text: sentence, isWord: true });
  }

  // Merge particles & verb endings onto the preceding word token
  const merged: { text: string; isWord: boolean }[] = [];
  for (const tok of rawTokens) {
    const prev = merged[merged.length - 1];
    if (
      prev &&
      prev.isWord &&
      tok.isWord &&
      (ATTACH_TO_PREV.has(tok.text) || tok.text.length === 1 && /^[ぁ-ん]$/.test(tok.text))
    ) {
      prev.text += tok.text;
    } else {
      merged.push({ ...tok });
    }
  }

  const spans: ColoredTextSpan[] = [];
  const chunks: { spanIndex: number; text: string; colorIdx: number }[] = [];
  let colorCounter = 0;

  for (const item of merged) {
    if (!item.isWord || !item.text.trim()) {
      spans.push({ text: item.text, colorIdx: null });
      continue;
    }
    const colorIdx = colorCounter % 5;
    colorCounter += 1;
    const spanIndex = spans.length;
    spans.push({ text: item.text, colorIdx });
    chunks.push({ spanIndex, text: item.text, colorIdx });
  }

  return { spans, chunks };
}

/**
 * Strips common Indonesian prefixes/suffixes to extract a matchable root stem.
 */
function stripIndonesianAffixes(word: string): string {
  let w = word.toLowerCase().replace(/[^a-z]/g, "");
  w = w.replace(/(nya|ku|mu|lah|kah|kan|an)$/, "");
  w = w.replace(/^(meng|meny|mem|men|me|peng|peny|pem|pen|ber|ter|di|ke|se|pe)/, "");
  return w;
}

/**
 * Aligns each Japanese chunk's Indonesian translation to matching substrings in the full Indonesian sentence.
 */
export function buildAlignedSpans(
  jpSentence: string,
  idSentence: string,
  chunkTranslations: string[]
): {
  jpSpans: ColoredTextSpan[];
  idSpans: ColoredTextSpan[];
  pairs: WordColorPair[];
} {
  const { spans: jpSpans, chunks } = extractJapaneseSpans(jpSentence);
  const pairs: WordColorPair[] = chunks.map((chunk, i) => ({
    jp: chunk.text,
    id: (chunkTranslations[i] ?? "").trim(),
    colorIdx: chunk.colorIdx,
  }));

  if (!idSentence.trim() || pairs.length === 0) {
    return {
      jpSpans,
      idSpans: idSentence ? [{ text: idSentence, colorIdx: null }] : [],
      pairs,
    };
  }

  // Tokenize idSentence into word spans with their character offsets
  const idWordTokens: { word: string; root: string; start: number; end: number }[] = [];
  const tokenRegex = /[A-Za-zÀ-ÿ0-9-]+/g;
  let tokMatch: RegExpExecArray | null;
  while ((tokMatch = tokenRegex.exec(idSentence)) !== null) {
    idWordTokens.push({
      word: tokMatch[0].toLowerCase(),
      root: stripIndonesianAffixes(tokMatch[0]),
      start: tokMatch.index,
      end: tokMatch.index + tokMatch[0].length,
    });
  }

  // Find non-overlapping matches inside idSentence
  const occupied = new Array<boolean>(idSentence.length).fill(false);
  const matchedRegions: { start: number; end: number; colorIdx: number }[] = [];
  const lowerFull = idSentence.toLowerCase();

  for (const pair of pairs) {
    const cleanMeaning = pair.id
      .replace(/[.,!?"']/g, "")
      .trim()
      .toLowerCase();
    if (!cleanMeaning) continue;

    // 1. Try exact multi-word phrase match in idSentence first
    let matched = false;
    if (cleanMeaning.length >= 2) {
      let searchFrom = 0;
      while (searchFrom < lowerFull.length) {
        const idx = lowerFull.indexOf(cleanMeaning, searchFrom);
        if (idx === -1) break;
        const end = idx + cleanMeaning.length;
        const beforeOk = idx === 0 || /[\s.,!?"'()]/.test(lowerFull[idx - 1]);
        const afterOk = end === lowerFull.length || /[\s.,!?"'()]/.test(lowerFull[end]);
        const overlaps = occupied.slice(idx, end).some(Boolean);
        if (beforeOk && afterOk && !overlaps) {
          for (let k = idx; k < end; k++) occupied[k] = true;
          matchedRegions.push({ start: idx, end, colorIdx: pair.colorIdx });
          matched = true;
          break;
        }
        searchFrom = idx + 1;
      }
    }
    if (matched) continue;

    // 2. Try matching individual meaningful words or Indonesian root stems
    const meaningWords = cleanMeaning
      .split(/\s+/)
      .filter((w) => w.length >= 2 && !ID_STOP_WORDS.has(w));

    for (const mw of meaningWords) {
      const mwRoot = stripIndonesianAffixes(mw);
      for (const idTok of idWordTokens) {
        if (occupied.slice(idTok.start, idTok.end).some(Boolean)) continue;
        const exactWord = idTok.word === mw;
        const rootMatch =
          mwRoot.length >= 4 &&
          idTok.root.length >= 4 &&
          (idTok.root === mwRoot ||
            idTok.root.includes(mwRoot) ||
            mwRoot.includes(idTok.root));

        if (exactWord || rootMatch) {
          for (let k = idTok.start; k < idTok.end; k++) occupied[k] = true;
          matchedRegions.push({
            start: idTok.start,
            end: idTok.end,
            colorIdx: pair.colorIdx,
          });
          matched = true;
          break;
        }
      }
      if (matched) break;
    }
  }

  matchedRegions.sort((a, b) => a.start - b.start);

  const idSpans: ColoredTextSpan[] = [];
  let cursor = 0;
  for (const reg of matchedRegions) {
    if (reg.start > cursor) {
      idSpans.push({ text: idSentence.slice(cursor, reg.start), colorIdx: null });
    }
    idSpans.push({ text: idSentence.slice(reg.start, reg.end), colorIdx: reg.colorIdx });
    cursor = reg.end;
  }
  if (cursor < idSentence.length) {
    idSpans.push({ text: idSentence.slice(cursor), colorIdx: null });
  }

  return { jpSpans, idSpans, pairs };
}
