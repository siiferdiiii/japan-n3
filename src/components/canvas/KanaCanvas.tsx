"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Eye, RotateCcw, Undo2 } from "lucide-react";
import { StrokeGuide, StrokePoint } from "@/types/learning";

interface KanaCanvasProps {
  strokesGuide: StrokeGuide[];
  /** Show faint tracing guide behind canvas */
  showGuideDefault?: boolean;
  /** Disable hint toggle during blind exam */
  allowHint?: boolean;
  /** Called whenever strokes change */
  onStrokesChange: (strokes: StrokePoint[][]) => void;
}

export function KanaCanvas({
  strokesGuide,
  showGuideDefault = false,
  allowHint = true,
  onStrokesChange,
}: KanaCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const activeStrokeRef = useRef<StrokePoint[] | null>(null);
  const [showGuide, setShowGuide] = useState(showGuideDefault);
  const [activeHintStroke, setActiveHintStroke] = useState<number | null>(null);

  const redraw = useCallback(
    (allStrokes: StrokePoint[][], current: StrokePoint[] | null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, width, height);

      const strokeColor =
        getComputedStyle(document.documentElement).getPropertyValue("--text-primary").trim() ||
        "#1C1917";

      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = Math.max(7, width * 0.032);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const drawPath = (pts: StrokePoint[]) => {
        if (pts.length === 0) return;
        ctx.beginPath();
        ctx.moveTo((pts[0].x / 100) * width, (pts[0].y / 100) * height);
        if (pts.length === 1) {
          ctx.lineTo((pts[0].x / 100) * width + 0.1, (pts[0].y / 100) * height + 0.1);
        } else {
          for (let i = 1; i < pts.length; i++) {
            ctx.lineTo((pts[i].x / 100) * width, (pts[i].y / 100) * height);
          }
        }
        ctx.stroke();
      };

      allStrokes.forEach(drawPath);
      if (current) drawPath(current);
      ctx.restore();
    },
    []
  );

  useEffect(() => {
    redraw(strokes, activeStrokeRef.current);
  }, [strokes, redraw]);

  const toNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>): StrokePoint => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = toNormalizedPoint(e);
    activeStrokeRef.current = [pt];
    redraw(strokes, activeStrokeRef.current);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!activeStrokeRef.current) return;
    e.preventDefault();
    const pt = toNormalizedPoint(e);
    activeStrokeRef.current.push(pt);
    redraw(strokes, activeStrokeRef.current);
  };

  const finishStroke = () => {
    if (!activeStrokeRef.current) return;
    const finished = activeStrokeRef.current;
    activeStrokeRef.current = null;
    if (finished.length >= 1) {
      const next = [...strokes, finished];
      setStrokes(next);
      onStrokesChange(next);
    }
  };

  const handleUndo = () => {
    if (strokes.length === 0) return;
    const next = strokes.slice(0, -1);
    setStrokes(next);
    onStrokesChange(next);
  };

  const handleClear = () => {
    setStrokes([]);
    activeStrokeRef.current = null;
    onStrokesChange([]);
  };

  const handleToggleHint = () => {
    if (!allowHint) return;
    const nextShow = !showGuide;
    setShowGuide(nextShow);
    if (nextShow) {
      setActiveHintStroke(0);
    } else {
      setActiveHintStroke(null);
    }
  };

  useEffect(() => {
    if (activeHintStroke === null) return;
    const timer = window.setTimeout(() => {
      if (activeHintStroke + 1 < strokesGuide.length) {
        setActiveHintStroke(activeHintStroke + 1);
      } else {
        setActiveHintStroke(null);
      }
    }, 900);
    return () => window.clearTimeout(timer);
  }, [activeHintStroke, strokesGuide.length]);

  return (
    <div className="w-full flex flex-col items-center">
      {/* Square Genkouyoushi Canvas */}
      <div className="relative w-full max-w-[300px] aspect-square rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden select-none">
        {/* Genkouyoushi Crosshair Grid */}
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <line
            x1="50"
            y1="4"
            x2="50"
            y2="96"
            stroke="var(--border-subtle)"
            strokeWidth="0.6"
            strokeDasharray="2.5 2.5"
          />
          <line
            x1="4"
            y1="50"
            x2="96"
            y2="50"
            stroke="var(--border-subtle)"
            strokeWidth="0.6"
            strokeDasharray="2.5 2.5"
          />

          {/* Tracing / Hint Guide */}
          {showGuide &&
            strokesGuide.map((sg, idx) => {
              const isHighlighted = activeHintStroke === idx;
              const startPt = sg.points[0];
              return (
                <g key={idx}>
                  <path
                    d={sg.d}
                    fill="none"
                    stroke={isHighlighted ? "var(--accent)" : "var(--text-muted)"}
                    strokeOpacity={isHighlighted ? 0.85 : 0.25}
                    strokeWidth={isHighlighted ? 5.5 : 4.5}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  {startPt ? (
                    <g>
                      <circle
                        cx={startPt.x}
                        cy={startPt.y}
                        r="4.2"
                        fill={isHighlighted ? "var(--accent)" : "var(--bg-surface)"}
                        stroke={isHighlighted ? "var(--accent)" : "var(--text-muted)"}
                        strokeOpacity={isHighlighted ? 1 : 0.45}
                        strokeWidth="0.8"
                      />
                      <text
                        x={startPt.x}
                        y={startPt.y + 1.5}
                        textAnchor="middle"
                        fontSize="4.5"
                        fontWeight="700"
                        fill={isHighlighted ? "#FFFFFF" : "var(--text-muted)"}
                      >
                        {idx + 1}
                      </text>
                    </g>
                  ) : null}
                </g>
              );
            })}
        </svg>

        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerCancel={finishStroke}
          style={{ touchAction: "none" }}
          className="relative z-10 w-full h-full cursor-crosshair block"
        />
      </div>

      {/* Minimalist Icon Controls right below canvas (PRD 5.2) */}
      <div className="w-full max-w-[300px] mt-2.5 flex items-center justify-between px-1">
        <span className="text-[12px] text-[var(--text-muted)] tabular-nums">
          Goresan: {strokes.length}/{strokesGuide.length}
        </span>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleUndo}
            disabled={strokes.length === 0}
            aria-label="Batalkan goresan terakhir"
            className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] disabled:opacity-35 transition-colors cursor-pointer"
          >
            <Undo2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleClear}
            disabled={strokes.length === 0}
            aria-label="Hapus canvas"
            className="w-10 h-10 rounded-[10px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] disabled:opacity-35 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {allowHint ? (
            <button
              type="button"
              onClick={handleToggleHint}
              aria-label="Tampilkan panduan goresan"
              className={`w-10 h-10 rounded-[10px] flex items-center justify-center transition-colors cursor-pointer ${
                showGuide
                  ? "text-[var(--accent)] bg-[var(--accent-soft)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
              }`}
            >
              <Eye className="w-4 h-4" />
            </button>
          ) : null}
        </div>
      </div>
    </div>
  );
}
