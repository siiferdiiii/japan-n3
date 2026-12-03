"use client";

import React from "react";
import { GRAMMAR_N5_DATA } from "@/data/grammar-n5";
import { useApp } from "@/components/providers/AppProvider";
import { MobileFrame } from "@/components/layout/MobileShell";
import { GrammarStudioView } from "@/components/grammar/GrammarStudioView";

export default function GrammarN5Page() {
  const { state, hydrated, markGrammarN5Completed } = useApp();

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Tata Bahasa N5...</p>
        </div>
      </MobileFrame>
    );
  }

  return (
    <GrammarStudioView
      title="Tata Bahasa (Bunpou N5)"
      backHref="/n5"
      lessons={GRAMMAR_N5_DATA}
      completedIds={state.progress.grammarN5CompletedIds}
      onMarkCompleted={markGrammarN5Completed}
    />
  );
}
