"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  Volume2,
} from "lucide-react";
import { DokkaiPassage, DokkaiSentence, DokkaiToken, VocabCard } from "@/types/learning";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton, AudioControls } from "@/components/ui/Primitives";
import { speakText } from "@/lib/audio";

const HL_BG_VARS = [
  "var(--hl-0)",
  "var(--hl-1)",
  "var(--hl-2)",
  "var(--hl-3)",
  "var(--hl-4)",
];

interface DokkaiStudioViewProps {
  title: string;
  backHref: string;
  passages: DokkaiPassage[];
}

export function DokkaiStudioView({ title, backHref, passages }: DokkaiStudioViewProps) {
  const { state, saveCustomVocabCard, markDokkaiCompleted } = useApp();

  const [activeId, setActiveId] = useState<string | null>(null);
  const [step, setStep] = useState<"read" | "quiz">("read");
  const [showFurigana, setShowFurigana] = useState(true);
  const [showColors, setShowColors] = useState(true);
  const [showTranslation, setShowTranslation] = useState(false);
  const [inspected, setInspected] = useState<{
    token: DokkaiToken;
    sentence: DokkaiSentence;
  } | null>(null);

  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const completedSet = useMemo(
    () => new Set(state.progress.dokkaiCompletedIds ?? []),
    [state.progress.dokkaiCompletedIds]
  );

  const savedSet = useMemo(
    () => new Set(state.customVocabCards.map((c) => c.japanese)),
    [state.customVocabCards]
  );

  const activePassage = passages.find((p) => p.id === activeId) ?? null;

  const openPassage = (id: string) => {
    setActiveId(id);
    setStep("read");
    setShowTranslation(false);
    setInspected(null);
    setQuizIdx(0);
    setSelectedOpt(null);
    setSubmitted(false);
  };

  if (!activePassage) {
    return (
      <MobileFrame>
        <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
          <Link
            href={backHref}
            className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-[18px] font-bold text-[var(--text-primary)]">{title}</h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              {completedSet.size}/{passages.length} bacaan selesai · Ketuk kata untuk arti instan
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-3.5">
          {passages.map((p) => {
            const done = completedSet.has(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => openPassage(p.id)}
                className="w-full p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-left flex items-center justify-between gap-3 cursor-pointer transition-colors"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                      {p.categoryBadge}
                    </span>
                    <span className="text-[11px] text-[var(--text-muted)]">
                      {p.sentences.length} kalimat · {p.questions.length} soal
                    </span>
                  </div>
                  <div className="text-[15px] font-bold text-[var(--text-primary)] mt-1.5">
                    {p.titleId}
                  </div>
                  <div className="font-jp text-[13px] text-[var(--text-muted)] mt-0.5">
                    {p.titleJp}
                  </div>
                </div>
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                ) : (
                  <BookOpen className="w-5 h-5 text-[var(--accent)] shrink-0" />
                )}
              </button>
            );
          })}
        </main>
      </MobileFrame>
    );
  }

  const fullAudio = activePassage.sentences.map((s) => s.audioText).join(" ");
  const totalSteps = 1 + activePassage.questions.length;
  const currentStepNum = step === "read" ? 1 : 2 + quizIdx;
  const quiz = activePassage.questions[quizIdx] ?? activePassage.questions[0];
  const isLastQuiz = quizIdx + 1 >= activePassage.questions.length;
  const selectedOptObj = quiz.options.find((o) => o.id === selectedOpt);

  const handleSaveToken = (token: DokkaiToken, sentence: DokkaiSentence) => {
    const cleanJp = token.text.trim();
    if (!cleanJp || savedSet.has(cleanJp)) return;
    const card: VocabCard = {
      id: `dok-${activePassage.id}-${cleanJp}`,
      japanese: cleanJp,
      reading: token.reading ?? cleanJp,
      romaji: token.romaji ?? "",
      indonesian: token.meaningId ?? token.grammarNote ?? cleanJp,
      partOfSpeech: token.partOfSpeech ?? "Dari Bacaan",
      level: activePassage.tier,
      category: "Dari Video",
      kanjiNote: token.grammarNote,
      exampleJp: sentence.audioText,
      exampleId: sentence.indonesian,
      acceptedInputs: [cleanJp, token.reading ?? cleanJp, token.romaji ?? ""].filter(Boolean),
    };
    saveCustomVocabCard(card);
  };

  return (
    <FocusShell
      onCloseClick={() => setActiveId(null)}
      progressPercent={(currentStepNum / totalSteps) * 100}
      counterLabel={`${currentStepNum}/${totalSteps}`}
      centerStage={
        step === "read" ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                  {activePassage.categoryBadge}
                </span>
                <h2 className="text-[16px] font-bold text-[var(--text-primary)]">
                  {activePassage.titleId}
                </h2>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowFurigana((v) => !v)}
                  className={`h-8 px-2.5 rounded-[8px] border text-[11px] font-semibold cursor-pointer ${
                    showFurigana
                      ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                      : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  Furigana
                </button>
                <button
                  type="button"
                  onClick={() => setShowColors((v) => !v)}
                  className={`h-8 px-2.5 rounded-[8px] border text-[11px] font-semibold cursor-pointer ${
                    showColors
                      ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                      : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  Warna
                </button>
              </div>
            </div>

            {/* Interactive Tappable Passage */}
            <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
              <div className="font-jp text-[20px] leading-[1.95] text-[var(--text-primary)] space-y-2.5">
                {activePassage.sentences.map((sent, sIdx) => (
                  <p key={sIdx}>
                    {sent.tokens.map((tok, tIdx) => {
                      const canPeek = Boolean(tok.meaningId || tok.grammarNote);
                      const isActive =
                        inspected?.token === tok && inspected?.sentence === sent;
                      const bg =
                        showColors && tok.colorIdx !== undefined
                          ? HL_BG_VARS[tok.colorIdx % HL_BG_VARS.length]
                          : undefined;

                      const inner =
                        tok.reading && showFurigana ? (
                          <ruby>
                            {tok.text}
                            <rp>(</rp>
                            <rt>{tok.reading}</rt>
                            <rp>)</rp>
                          </ruby>
                        ) : (
                          tok.text
                        );

                      if (!canPeek) {
                        return <React.Fragment key={tIdx}>{inner}</React.Fragment>;
                      }

                      return (
                        <button
                          key={tIdx}
                          type="button"
                          onClick={() => {
                            setInspected({ token: tok, sentence: sent });
                            speakText(tok.reading ?? tok.text, { lang: "ja-JP", rate: 0.95 });
                          }}
                          style={{ backgroundColor: bg }}
                          className={`inline rounded-[6px] px-1 py-0.5 mx-[1px] cursor-pointer transition-all ${
                            isActive
                              ? "ring-2 ring-[var(--accent)]"
                              : "hover:opacity-80 underline decoration-dotted decoration-[var(--border-subtle)] underline-offset-4"
                          }`}
                        >
                          {inner}
                        </button>
                      );
                    })}
                  </p>
                ))}
              </div>

              <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                <AudioControls japaneseText={fullAudio} compact />
                <button
                  type="button"
                  onClick={() => setShowTranslation((v) => !v)}
                  className="h-8 px-2.5 rounded-[8px] bg-[var(--bg-surface)] text-[12px] font-semibold text-[var(--accent)] cursor-pointer"
                >
                  {showTranslation ? "Sembunyikan Arti" : "Lihat Terjemahan"}
                </button>
              </div>

              {showTranslation ? (
                <div className="pt-2 border-t border-[var(--border-subtle)] text-[13px] text-[var(--text-muted)] space-y-1 leading-relaxed">
                  {activePassage.sentences.map((s, idx) => (
                    <p key={idx}>{s.indonesian}</p>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Tap-to-Peek Popover Card */}
            {inspected ? (
              <div className="p-4 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--accent)]/40 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-jp text-[20px] font-bold text-[var(--text-primary)]">
                        {inspected.token.text}
                      </span>
                      {inspected.token.reading ? (
                        <span className="text-[13px] font-semibold text-[var(--accent)]">
                          ({inspected.token.reading})
                        </span>
                      ) : null}
                      {inspected.token.partOfSpeech ? (
                        <span className="px-2 py-0.5 rounded-[6px] bg-[var(--bg-elevated)] text-[10px] font-semibold text-[var(--text-muted)]">
                          {inspected.token.partOfSpeech}
                        </span>
                      ) : null}
                    </div>
                    {inspected.token.meaningId ? (
                      <div className="text-[14px] font-semibold text-[var(--text-primary)] mt-1">
                        {inspected.token.meaningId}
                      </div>
                    ) : null}
                    {inspected.token.grammarNote ? (
                      <div className="text-[12px] text-[var(--text-muted)] mt-0.5">
                        Catatan: {inspected.token.grammarNote}
                      </div>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      speakText(inspected.token.reading ?? inspected.token.text, {
                        lang: "ja-JP",
                        rate: 0.9,
                      })
                    }
                    className="w-9 h-9 rounded-[10px] bg-[var(--bg-elevated)] text-[var(--accent)] flex items-center justify-center cursor-pointer shrink-0"
                    aria-label="Putar kata"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                {inspected.token.meaningId ? (
                  <button
                    type="button"
                    disabled={savedSet.has(inspected.token.text.trim())}
                    onClick={() => handleSaveToken(inspected.token, inspected.sentence)}
                    className={`w-full h-9 px-3 rounded-[10px] border text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer ${
                      savedSet.has(inspected.token.text.trim())
                        ? "bg-[var(--success-bg)] border-[var(--success)]/40 text-[var(--success)]"
                        : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--accent)] hover:border-[var(--accent)]"
                    }`}
                  >
                    {savedSet.has(inspected.token.text.trim()) ? (
                      <>
                        <BookmarkCheck className="w-4 h-4" />
                        <span>Tersimpan di Flashcard</span>
                      </>
                    ) : (
                      <>
                        <Bookmark className="w-4 h-4" />
                        <span>+ Simpan Kata &amp; Kalimat ke Flashcard</span>
                      </>
                    )}
                  </button>
                ) : null}
              </div>
            ) : (
              <p className="text-[12px] text-center text-[var(--text-muted)]">
                Tip: Ketuk kata mana saja di bacaan untuk melihat arti &amp; menyimpannya ke SRS.
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                Pemahaman Bacaan ({activePassage.titleId})
              </div>
              <p className="text-[15px] font-bold text-[var(--text-primary)] leading-snug">
                {quiz.promptId}
              </p>
            </div>

            <div className="space-y-2.5">
              {quiz.options.map((opt) => {
                const isSelected = selectedOpt === opt.id;
                let style =
                  "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
                if (submitted) {
                  if (opt.isCorrect) {
                    style = "bg-[var(--success-bg)] border-[var(--success)] text-[var(--success)]";
                  } else if (isSelected) {
                    style = "bg-[var(--error-bg)] border-[var(--error)] text-[var(--error)]";
                  }
                } else if (isSelected) {
                  style = "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]";
                }
                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={submitted}
                    onClick={() => setSelectedOpt(opt.id)}
                    className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left text-[14px] font-semibold cursor-pointer transition-colors ${style}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )
      }
      thumbZone={
        step === "read" ? (
          <ActionButton onClick={() => setStep("quiz")}>
            Jawab Soal Bacaan ({activePassage.questions.length} Soal)
          </ActionButton>
        ) : (
          <div className="space-y-3">
            {submitted && selectedOptObj ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  selectedOptObj.isCorrect
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {quiz.explanation}
              </div>
            ) : null}

            {!submitted ? (
              <ActionButton disabled={!selectedOpt} onClick={() => setSubmitted(true)}>
                Cek Jawaban
              </ActionButton>
            ) : selectedOptObj?.isCorrect ? (
              isLastQuiz ? (
                <ActionButton
                  variant="success"
                  onClick={() => {
                    markDokkaiCompleted(activePassage.id);
                    setActiveId(null);
                  }}
                >
                  Selesai Bacaan Ini
                </ActionButton>
              ) : (
                <ActionButton
                  onClick={() => {
                    setQuizIdx((q) => q + 1);
                    setSelectedOpt(null);
                    setSubmitted(false);
                  }}
                >
                  Soal Berikutnya ({quizIdx + 2}/{activePassage.questions.length})
                </ActionButton>
              )
            ) : (
              <ActionButton
                variant="secondary"
                onClick={() => {
                  setSelectedOpt(null);
                  setSubmitted(false);
                }}
              >
                Coba Pilih Lagi
              </ActionButton>
            )}
          </div>
        )
      }
    />
  );
}
