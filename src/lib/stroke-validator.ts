import { StrokeGuide, StrokePoint } from "@/types/learning";

export interface StrokeValidationResult {
  passed: boolean;
  score: number; // 0..100
  feedback: string;
}

function distance(a: StrokePoint, b: StrokePoint): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function resamplePoints(points: StrokePoint[], targetCount = 12): StrokePoint[] {
  if (points.length === 0) return [];
  if (points.length === 1) return Array.from({ length: targetCount }, () => points[0]);

  let totalLength = 0;
  for (let i = 1; i < points.length; i++) {
    totalLength += distance(points[i - 1], points[i]);
  }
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
      const ratio = (step - accumulated) / segLen;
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

function directionCosine(aStart: StrokePoint, aEnd: StrokePoint, bStart: StrokePoint, bEnd: StrokePoint): number {
  const ax = aEnd.x - aStart.x;
  const ay = aEnd.y - aStart.y;
  const bx = bEnd.x - bStart.x;
  const by = bEnd.y - bStart.y;
  const magA = Math.hypot(ax, ay);
  const magB = Math.hypot(bx, by);
  if (magA < 4 || magB < 4) return 0.5;
  return (ax * bx + ay * by) / (magA * magB);
}

/**
 * Validates drawn strokes against expected Kana stroke guides (count, order, direction, and shape proximity).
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

  const maxEndpointDist = strictMode ? 30 : 36;
  const maxMeanPathDist = strictMode ? 24 : 30;

  let totalScore = 0;

  for (let i = 0; i < expectedGuides.length; i++) {
    const drawn = resamplePoints(userStrokes[i], 12);
    const guide = resamplePoints(expectedGuides[i].points, 12);

    const startDist = distance(drawn[0], guide[0]);
    const endDist = distance(drawn[drawn.length - 1], guide[guide.length - 1]);
    const cosine = directionCosine(
      drawn[0],
      drawn[drawn.length - 1],
      guide[0],
      guide[guide.length - 1]
    );

    if (cosine < -0.15) {
      return {
        passed: false,
        score: 40,
        feedback: `Arah goresan ke-${i + 1} terbalik. Perhatikan titik awal dan arah tarikannya.`,
      };
    }

    if (startDist > maxEndpointDist) {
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

    if (meanDist > maxMeanPathDist || endDist > maxEndpointDist + 6) {
      return {
        passed: false,
        score: 52,
        feedback: `Bentuk atau urutan goresan ke-${i + 1} belum tepat. Coba tulis lebih rapi.`,
      };
    }

    const strokeScore = Math.max(60, Math.round(100 - meanDist * 1.4));
    totalScore += strokeScore;
  }

  const avgScore = Math.round(totalScore / expectedGuides.length);
  return {
    passed: avgScore >= 65,
    score: avgScore,
    feedback: avgScore >= 85 ? "Sempurna! Urutan & bentuk goresan tepat." : "Bagus! Goresan sudah terbaca jelas.",
  };
}
