import { StrokeGuide, StrokePoint } from "@/types/learning";

export interface StrokeValidationResult {
  passed: boolean;
  score: number; // 0..100
  feedback: string;
}

function distance(a: StrokePoint, b: StrokePoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function sanitizePoints(points: StrokePoint[]): StrokePoint[] {
  return points.filter((p) => Number.isFinite(p?.x) && Number.isFinite(p?.y));
}

function pathLength(points: StrokePoint[]): number {
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += distance(points[i - 1], points[i]);
  }
  return total;
}

function resamplePoints(rawPoints: StrokePoint[], targetCount = 12): StrokePoint[] {
  const points = sanitizePoints(rawPoints);
  if (points.length === 0) return [];
  if (points.length === 1) return Array.from({ length: targetCount }, () => points[0]);

  const totalLength = pathLength(points);
  if (totalLength < 1) {
    return Array.from({ length: targetCount }, () => points[0]);
  }

  const step = totalLength / (targetCount - 1);
  const resampled: StrokePoint[] = [points[0]];
  let accumulated = 0;
  let prev = points[0];

  for (let i = 1; i < points.length; i++) {
    const curr = points[i];
    let segLen = distance(prev, curr);
    while (accumulated + segLen >= step && resampled.length < targetCount) {
      if (segLen < 1e-6) break;
      const ratio = Math.min(1, Math.max(0, (step - accumulated) / segLen));
      const nx = prev.x + ratio * (curr.x - prev.x);
      const ny = prev.y + ratio * (curr.y - prev.y);
      const interpolated = { x: nx, y: ny };
      resampled.push(interpolated);
      prev = interpolated;
      segLen = distance(prev, curr);
      accumulated = 0;
    }
    accumulated += segLen;
    prev = curr;
  }

  while (resampled.length < targetCount) {
    resampled.push(points[points.length - 1]);
  }
  return resampled;
}

/**
 * Computes average tangent cosine alignment along resampled path segments.
 * Unlike a single start->end chord, this stays accurate on curved/looping strokes
 * (e.g. の, あ, を, 乙, 心) while still catching reversed strokes (e.g. シ vs ツ).
 */
function pathTangentAlignment(drawn: StrokePoint[], guide: StrokePoint[]): number {
  let weightedCosSum = 0;
  let totalWeight = 0;

  for (let k = 0; k < guide.length - 1; k++) {
    const ax = drawn[k + 1].x - drawn[k].x;
    const ay = drawn[k + 1].y - drawn[k].y;
    const bx = guide[k + 1].x - guide[k].x;
    const by = guide[k + 1].y - guide[k].y;
    const magA = Math.hypot(ax, ay);
    const magB = Math.hypot(bx, by);
    if (magB < 0.5) continue;

    if (magA < 0.5) {
      totalWeight += magB;
      continue;
    }

    const cos = (ax * bx + ay * by) / (magA * magB);
    weightedCosSum += cos * magB;
    totalWeight += magB;
  }

  if (totalWeight < 1e-3) return 1;
  return weightedCosSum / totalWeight;
}

/**
 * Validates drawn strokes against expected Kana/Kanji stroke guides (count, order, direction, and shape proximity).
 * All coordinates are normalized in 0..100 space.
 */
export function validateKanaStrokes(
  userStrokes: StrokePoint[][],
  expectedGuides: StrokeGuide[],
  strictMode = false
): StrokeValidationResult {
  if (userStrokes.length === 0) {
    return {
      passed: false,
      score: 0,
      feedback: "Canvas masih kosong. Tuliskan hurufnya terlebih dahulu.",
    };
  }

  if (expectedGuides.length === 0) {
    return {
      passed: true,
      score: 100,
      feedback: "Goresan tercatat.",
    };
  }

  if (userStrokes.length !== expectedGuides.length) {
    return {
      passed: false,
      score: 25,
      feedback:
        userStrokes.length < expectedGuides.length
          ? `Goresan kurang (${userStrokes.length}/${expectedGuides.length} goresan).`
          : `Terlalu banyak goresan (${userStrokes.length}/${expectedGuides.length} goresan).`,
    };
  }

  const maxStartDist = strictMode ? 32 : 40;
  const maxEndDist = strictMode ? 36 : 44;
  const maxMeanPathDist = strictMode ? 24 : 32;

  let totalScore = 0;

  for (let i = 0; i < expectedGuides.length; i++) {
    const cleanGuideRaw = sanitizePoints(expectedGuides[i].points);
    const cleanDrawnRaw = sanitizePoints(userStrokes[i]);

    if (cleanGuideRaw.length === 0 || cleanDrawnRaw.length === 0) {
      return {
        passed: false,
        score: 35,
        feedback: `Goresan ke-${i + 1} belum terbaca lengkap. Coba tarik garis sekali lagi.`,
      };
    }

    const drawn = resamplePoints(cleanDrawnRaw, 14);
    const guide = resamplePoints(cleanGuideRaw, 14);
    const guideLen = pathLength(cleanGuideRaw);

    const startDist = distance(drawn[0], guide[0]);
    const endDist = distance(drawn[drawn.length - 1], guide[guide.length - 1]);

    if (guideLen >= 11) {
      const tangentCos = pathTangentAlignment(drawn, guide);
      if (tangentCos < -0.15) {
        return {
          passed: false,
          score: 40,
          feedback: `Arah goresan ke-${i + 1} terbalik. Perhatikan titik awal dan arah tarikannya.`,
        };
      }
    }

    if (startDist > maxStartDist) {
      return {
        passed: false,
        score: 45,
        feedback: `Titik awal goresan ke-${i + 1} terlalu jauh dari posisi seharusnya.`,
      };
    }

    let sumDist = 0;
    for (let k = 0; k < drawn.length; k++) {
      sumDist += distance(drawn[k], guide[k]);
    }
    const meanDist = sumDist / drawn.length;

    if (meanDist > maxMeanPathDist || endDist > maxEndDist) {
      return {
        passed: false,
        score: 52,
        feedback: `Bentuk atau urutan goresan ke-${i + 1} belum tepat. Coba tulis lebih rapi.`,
      };
    }

    const strokeScore = Math.max(66, Math.min(100, Math.round(100 - meanDist * 1.1)));
    totalScore += strokeScore;
  }

  const avgScore = Math.round(totalScore / expectedGuides.length);
  return {
    passed: avgScore >= 65,
    score: avgScore,
    feedback:
      avgScore >= 85
        ? "Sempurna! Urutan & bentuk goresan tepat."
        : "Bagus! Goresan sudah terbaca jelas.",
  };
}
