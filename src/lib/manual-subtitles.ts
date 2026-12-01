import type { RawCaptionLine } from "@/lib/transcript-translate";

function parseClockToSeconds(clock: string): number {
  const normalized = clock.trim().replace(",", ".");
  const parts = normalized.split(":").map((p) => parseFloat(p));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  }
  if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  }
  return parts[0] ?? 0;
}

/**
 * Parses pasted SRT, WebVTT, `[mm:ss] text`, or plain Japanese lines into RawCaptionLine[].
 */
export function parseManualSubtitleText(raw: string): RawCaptionLine[] {
  const cleaned = raw.replace(/\r\n/g, "\n").trim();
  if (!cleaned) return [];

  // 1. Detect SRT / VTT cue blocks containing `-->`
  if (cleaned.includes("-->")) {
    const blocks = cleaned.split(/\n{2,}/);
    const cues: RawCaptionLine[] = [];

    for (const block of blocks) {
      const lines = block
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean);
      const timeLineIdx = lines.findIndex((l) => l.includes("-->"));
      if (timeLineIdx === -1) continue;

      const [rawStart, rawEnd] = lines[timeLineIdx].split("-->");
      const start = parseClockToSeconds(rawStart.split(" ")[0]);
      const end = parseClockToSeconds((rawEnd ?? "").trim().split(" ")[0]);
      const text = lines
        .slice(timeLineIdx + 1)
        .join(" ")
        .replace(/<[^>]+>/g, "")
        .trim();
      if (!text) continue;
      cues.push({
        start,
        end: end > start ? end : start + 3.5,
        jp: text,
      });
    }
    if (cues.length > 0) return cues;
  }

  // 2. Line-by-line: `[0:12] text` or `0:12 text` or plain lines
  const lines = cleaned
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  const parsed: RawCaptionLine[] = [];
  let hasExplicitTimes = false;

  for (let i = 0; i < lines.length; i++) {
    const match = lines[i].match(/^\[?(\d{1,2}:\d{2}(?::\d{2})?(?:[.,]\d+)?)\]?\s+(.+)$/);
    if (match) {
      hasExplicitTimes = true;
      const start = parseClockToSeconds(match[1]);
      parsed.push({ start, end: start + 4, jp: match[2].trim() });
    } else {
      parsed.push({ start: i * 4, end: (i + 1) * 4, jp: lines[i] });
    }
  }

  if (hasExplicitTimes) {
    for (let i = 0; i < parsed.length - 1; i++) {
      if (parsed[i + 1].start > parsed[i].start) {
        parsed[i].end = parsed[i + 1].start;
      }
    }
  }

  return parsed;
}
