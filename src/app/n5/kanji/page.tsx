"use client";

import React from "react";
import { KANJI_N5_DATA } from "@/data/kanji-n5";
import { useApp } from "@/components/providers/AppProvider";
import { MobileFrame } from "@/components/layout/MobileShell";
import { KanjiLegoView } from "@/components/kanji/KanjiLegoView";

export default function KanjiN5Page() {
  const { state, hydrated, markKanjiN5Mastered } = useApp();

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Kanji N5...</p>
        </div>
      </MobileFrame>
    );
  }

  return (
    <KanjiLegoView
      tier="n5"
      title="Kanji N5 — Mode LEGO"
      backHref="/n5"
      items={KANJI_N5_DATA}
      masteredIds={state.progress.kanjiN5MasteredIds}
      onMarkMastered={markKanjiN5Mastered}
    />
  );
}
