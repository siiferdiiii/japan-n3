"use client";

import React, { useState } from "react";
import { Volume2 } from "lucide-react";
import { FuriganaSegment } from "@/types/learning";
import { ColoredTextSpan } from "@/lib/word-aligner";
import { speakText } from "@/lib/audio";

const HL_BG_VARS = [
  "var(--hl-0)",
  "var(--hl-1)",
  "var(--hl-2)",
  "var(--hl-3)",
  "var(--hl-4)",
];

export function ColoredSpanText({
  spans,
  enabled = true,
  className = "",
}: {
  spans: ColoredTextSpan[];
  enabled?: boolean;
  className?: string;
}) {
  return (
    <span className={className}>
      {spans.map((span, idx) => {
        if (!enabled || span.colorIdx === null) {
          return <React.Fragment key={idx}>{span.text}</React.Fragment>;
        }
        const bg = HL_BG_VARS[span.colorIdx % HL_BG_VARS.length];
        return (
          <span
            key={idx}
            style={{ backgroundColor: bg }}
            className="text-[var(--text-primary)] rounded-[6px] px-1.5 py-0.5 mx-[1px] box-decoration-clone"
          >
            {span.text}
          </span>
        );
      })}
    </span>
  );
}

type ButtonVariant = "primary" | "secondary" | "outline" | "success" | "danger" | "ghost";

export function ActionButton({
  variant = "primary",
  fullWidth = true,
  className = "",
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}) {
  const base =
    "min-h-[48px] px-5 rounded-[12px] text-[15px] font-semibold inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "bg-[var(--accent)] text-white active:bg-[var(--accent-active)]",
    secondary:
      "bg-[var(--bg-surface)] text-[var(--text-primary)] border border-[var(--border-subtle)] active:opacity-80",
    outline:
      "bg-[var(--bg-elevated)] text-[var(--text-primary)] border border-[var(--border-subtle)] hover:border-[var(--accent)]",
    success:
      "bg-[var(--success)] text-white",
    danger:
      "bg-[var(--error)] text-white",
    ghost:
      "bg-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export function JapaneseText({
  segments,
  showFurigana = true,
  showColors = false,
  className = "text-[24px] font-medium",
}: {
  segments: FuriganaSegment[];
  showFurigana?: boolean;
  showColors?: boolean;
  className?: string;
}) {
  // Group consecutive segments that share the same colorIdx into one unified word badge
  const groups: { colorIdx: number | undefined; items: FuriganaSegment[] }[] = [];
  for (const seg of segments) {
    const prev = groups[groups.length - 1];
    if (showColors && prev && seg.colorIdx !== undefined && prev.colorIdx === seg.colorIdx) {
      prev.items.push(seg);
    } else {
      groups.push({ colorIdx: showColors ? seg.colorIdx : undefined, items: [seg] });
    }
  }

  return (
    <span className={`font-jp leading-[1.85] text-[var(--text-primary)] ${className}`}>
      {groups.map((grp, gIdx) => {
        const content = grp.items.map((seg, sIdx) =>
          seg.reading && showFurigana ? (
            <ruby key={sIdx}>
              {seg.text}
              <rp>(</rp>
              <rt>{seg.reading}</rt>
              <rp>)</rp>
            </ruby>
          ) : (
            <React.Fragment key={sIdx}>{seg.text}</React.Fragment>
          )
        );

        if (showColors && grp.colorIdx !== undefined) {
          const bg = HL_BG_VARS[grp.colorIdx % HL_BG_VARS.length];
          return (
            <span
              key={gIdx}
              style={{ backgroundColor: bg }}
              className="text-[var(--text-primary)] rounded-[6px] px-1.5 py-0.5 mx-[1.5px] box-decoration-clone"
            >
              {content}
            </span>
          );
        }

        return <React.Fragment key={gIdx}>{content}</React.Fragment>;
      })}
    </span>
  );
}

export function AudioControls({
  japaneseText,
  indonesianText,
  compact = false,
}: {
  japaneseText: string;
  indonesianText?: string;
  compact?: boolean;
}) {
  const [speakingRate, setSpeakingRate] = useState<number | null>(null);

  const handlePlay = (text: string, lang: "ja-JP" | "id-ID", rate: number) => {
    speakText(text, {
      lang,
      rate,
      onStart: () => setSpeakingRate(lang === "ja-JP" ? rate : -1),
      onEnd: () => setSpeakingRate(null),
    });
  };

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        type="button"
        onClick={() => handlePlay(japaneseText, "ja-JP", 1.0)}
        className={`min-h-[44px] px-4 rounded-[12px] border text-[14px] font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${
          speakingRate === 1.0
            ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
            : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"
        }`}
      >
        <Volume2 className="w-4 h-4" />
        <span>{compact ? "Dengar" : "Putar 1.0x"}</span>
      </button>

      <button
        type="button"
        onClick={() => handlePlay(japaneseText, "ja-JP", 0.75)}
        className={`min-h-[44px] px-3.5 rounded-[12px] border text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
          speakingRate === 0.75
            ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
            : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
        }`}
      >
        <span>0.75x</span>
      </button>

      {indonesianText ? (
        <button
          type="button"
          onClick={() => handlePlay(indonesianText, "id-ID", 1.0)}
          className={`min-h-[44px] px-3.5 rounded-[12px] border text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
            speakingRate === -1
              ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
              : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
          }`}
        >
          <Volume2 className="w-3.5 h-3.5" />
          <span>Arti (ID)</span>
        </button>
      ) : null}
    </div>
  );
}
