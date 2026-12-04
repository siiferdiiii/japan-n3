const SCALE = 100 / 109;
const SVG_TOKEN_RE = /[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g;

function fmt(num) {
  const rounded = Number(num.toFixed(1));
  return Object.is(rounded, -0) ? "0" : String(rounded);
}

function ptFixed(x, y) {
  const rx = Number(x.toFixed(1));
  const ry = Number(y.toFixed(1));
  return {
    x: Object.is(rx, -0) ? 0 : rx,
    y: Object.is(ry, -0) ? 0 : ry,
  };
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
  return ptFixed(x, y);
}

function quadPoint(p0, p1, p2, t) {
  const mt = 1 - t;
  const x = mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x;
  const y = mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y;
  return ptFixed(x, y);
}

/**
 * Parses a raw KanjiVG path `d` string (109x109 coordinate space),
 * scales all coordinates safely into 0..100 space, emits a clean
 * unambiguous SVG path string, and densely samples valid StrokePoints.
 */
export function parseAndScaleKanjiVgPath(rawD) {
  const tokens = rawD.match(SVG_TOKEN_RE) ?? [];
  const dParts = [];
  const points = [];
  let idx = 0;
  let cur = { x: 0, y: 0 };
  let subStart = { x: 0, y: 0 };
  let lastCubicC2 = null;
  let lastQuadC1 = null;
  let cmd = "";

  const isCmd = (tok) => /^[a-zA-Z]$/.test(tok);
  const nextScaled = () => {
    if (idx >= tokens.length || isCmd(tokens[idx])) {
      throw new Error(`Unexpected token while parsing path "${rawD}" at idx ${idx}`);
    }
    const v = parseFloat(tokens[idx++]);
    if (!Number.isFinite(v)) {
      throw new Error(`Invalid number in path "${rawD}" near idx ${idx - 1}`);
    }
    return v * SCALE;
  };

  while (idx < tokens.length) {
    if (isCmd(tokens[idx])) {
      cmd = tokens[idx++];
      if (cmd === "Z" || cmd === "z") {
        if (Math.hypot(subStart.x - cur.x, subStart.y - cur.y) > 0.1) {
          for (const t of [0.5, 1]) {
            points.push(ptFixed(cur.x + (subStart.x - cur.x) * t, cur.y + (subStart.y - cur.y) * t));
          }
        }
        cur = { ...subStart };
        dParts.push("Z");
        lastCubicC2 = null;
        lastQuadC1 = null;
        continue;
      }
    }

    if (cmd === "M" || cmd === "m") {
      const x = nextScaled();
      const y = nextScaled();
      cur = cmd === "m" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      subStart = { ...cur };
      const p = ptFixed(cur.x, cur.y);
      dParts.push(`M ${fmt(p.x)},${fmt(p.y)}`);
      points.push(p);
      cmd = cmd === "m" ? "l" : "L";
      lastCubicC2 = null;
      lastQuadC1 = null;
    } else if (cmd === "L" || cmd === "l") {
      const x = nextScaled();
      const y = nextScaled();
      const target = cmd === "l" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      const pEnd = ptFixed(target.x, target.y);
      dParts.push(`L ${fmt(pEnd.x)},${fmt(pEnd.y)}`);
      for (const t of [0.33, 0.66, 1]) {
        points.push(ptFixed(cur.x + (target.x - cur.x) * t, cur.y + (target.y - cur.y) * t));
      }
      cur = target;
      lastCubicC2 = null;
      lastQuadC1 = null;
    } else if (cmd === "H" || cmd === "h") {
      const x = nextScaled();
      const target = { x: cmd === "h" ? cur.x + x : x, y: cur.y };
      const pEnd = ptFixed(target.x, target.y);
      dParts.push(`L ${fmt(pEnd.x)},${fmt(pEnd.y)}`);
      for (const t of [0.5, 1]) {
        points.push(ptFixed(cur.x + (target.x - cur.x) * t, target.y));
      }
      cur = target;
      lastCubicC2 = null;
      lastQuadC1 = null;
    } else if (cmd === "V" || cmd === "v") {
      const y = nextScaled();
      const target = { x: cur.x, y: cmd === "v" ? cur.y + y : y };
      const pEnd = ptFixed(target.x, target.y);
      dParts.push(`L ${fmt(pEnd.x)},${fmt(pEnd.y)}`);
      for (const t of [0.5, 1]) {
        points.push(ptFixed(target.x, cur.y + (target.y - cur.y) * t));
      }
      cur = target;
      lastCubicC2 = null;
      lastQuadC1 = null;
    } else if (cmd === "C" || cmd === "c") {
      const x1 = nextScaled();
      const y1 = nextScaled();
      const x2 = nextScaled();
      const y2 = nextScaled();
      const x = nextScaled();
      const y = nextScaled();
      const p1 = cmd === "c" ? { x: cur.x + x1, y: cur.y + y1 } : { x: x1, y: y1 };
      const p2 = cmd === "c" ? { x: cur.x + x2, y: cur.y + y2 } : { x: x2, y: y2 };
      const p3 = cmd === "c" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      dParts.push(
        `C ${fmt(p1.x)},${fmt(p1.y)} ${fmt(p2.x)},${fmt(p2.y)} ${fmt(p3.x)},${fmt(p3.y)}`
      );
      for (const t of [0.25, 0.5, 0.75, 1]) {
        points.push(cubicPoint(cur, p1, p2, p3, t));
      }
      cur = p3;
      lastCubicC2 = p2;
      lastQuadC1 = null;
    } else if (cmd === "S" || cmd === "s") {
      const x2 = nextScaled();
      const y2 = nextScaled();
      const x = nextScaled();
      const y = nextScaled();
      const p1 = lastCubicC2
        ? { x: 2 * cur.x - lastCubicC2.x, y: 2 * cur.y - lastCubicC2.y }
        : { ...cur };
      const p2 = cmd === "s" ? { x: cur.x + x2, y: cur.y + y2 } : { x: x2, y: y2 };
      const p3 = cmd === "s" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      dParts.push(
        `C ${fmt(p1.x)},${fmt(p1.y)} ${fmt(p2.x)},${fmt(p2.y)} ${fmt(p3.x)},${fmt(p3.y)}`
      );
      for (const t of [0.25, 0.5, 0.75, 1]) {
        points.push(cubicPoint(cur, p1, p2, p3, t));
      }
      cur = p3;
      lastCubicC2 = p2;
      lastQuadC1 = null;
    } else if (cmd === "Q" || cmd === "q") {
      const x1 = nextScaled();
      const y1 = nextScaled();
      const x = nextScaled();
      const y = nextScaled();
      const p1 = cmd === "q" ? { x: cur.x + x1, y: cur.y + y1 } : { x: x1, y: y1 };
      const p2 = cmd === "q" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      dParts.push(`Q ${fmt(p1.x)},${fmt(p1.y)} ${fmt(p2.x)},${fmt(p2.y)}`);
      for (const t of [0.25, 0.5, 0.75, 1]) {
        points.push(quadPoint(cur, p1, p2, t));
      }
      cur = p2;
      lastQuadC1 = p1;
      lastCubicC2 = null;
    } else if (cmd === "T" || cmd === "t") {
      const x = nextScaled();
      const y = nextScaled();
      const p1 = lastQuadC1
        ? { x: 2 * cur.x - lastQuadC1.x, y: 2 * cur.y - lastQuadC1.y }
        : { ...cur };
      const p2 = cmd === "t" ? { x: cur.x + x, y: cur.y + y } : { x, y };
      dParts.push(`Q ${fmt(p1.x)},${fmt(p1.y)} ${fmt(p2.x)},${fmt(p2.y)}`);
      for (const t of [0.25, 0.5, 0.75, 1]) {
        points.push(quadPoint(cur, p1, p2, t));
      }
      cur = p2;
      lastQuadC1 = p1;
      lastCubicC2 = null;
    } else {
      throw new Error(`Unsupported SVG command "${cmd}" in path "${rawD}"`);
    }
  }

  return {
    d: dParts.join(" "),
    points,
  };
}
