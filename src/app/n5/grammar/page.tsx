"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { GRAMMAR_N5_DATA } from "@/data/grammar-n5";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton, AudioControls, JapaneseText } from "@/components/ui/Primitives";
import { speakText } from "@/lib/audio";

export default function GrammarN5Page() {
  const { state, hydrated, markGrammarN5Completed } = useApp();
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [step, setStep] = useState<"explain" | "quiz">("explain");
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Tata Bahasa N5...</p>
        </div>
      </MobileFrame>
    );
  }

  const activeLesson = GRAMMAR_N5_DATA.find((l) => l.id === activeLessonId) ?? null;

  if (!activeLesson) {
    const completedSet = new Set(state.progress.grammarN5CompletedIds);
    return (
      <MobileFrame>
        <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
          <Link
            href="/n5"
            className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
            aria-label="Kembali ke Tier N5"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
              Tata Bahasa (Bunpou N5)
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              {completedSet.size}/{GRAMMAR_N5_DATA.length} pola selesai
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-3">
          {GRAMMAR_N5_DATA.map((lesson) => {
            const done = completedSet.has(lesson.id);
            return (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  setActiveLessonId(lesson.id);
                  setStep("explain");
                  setQuizIdx(0);
                  setSelectedOpt(null);
                  setSubmitted(false);
                }}
                className="w-full p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-left flex items-center justify-between gap-3 cursor-pointer"
              >
                <div>
                  <div className="font-jp text-[17px] font-bold text-[var(--accent)]">
                    {lesson.pattern}
                  </div>
                  <div className="text-[14px] font-semibold text-[var(--text-primary)] mt-0.5">
                    {lesson.titleId}
                  </div>
                  <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                    {lesson.quizzes.length} soal latihan
                  </div>
                </div>
                {done ? (
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                ) : null}
              </button>
            );
          })}
        </main>
      </MobileFrame>
    );
  }

  const totalSteps = 1 + activeLesson.quizzes.length;
  const currentStep = step === "explain" ? 1 : 2 + quizIdx;
  const quiz = activeLesson.quizzes[quizIdx] ?? activeLesson.quizzes[0];
  const isLastQuiz = quizIdx + 1 >= activeLesson.quizzes.length;
  const selectedOptionObj = quiz.options.find((o) => o.id === selectedOpt);

  return (
    <FocusShell
      onCloseClick={() => setActiveLessonId(null)}
      progressPercent={(currentStep / totalSteps) * 100}
      counterLabel={`${currentStep}/${totalSteps}`}
      centerStage={
        step === "explain" ? (
          <div className="space-y-4">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
              <div className="font-jp text-[26px] font-bold text-[var(--accent)]">
                {activeLesson.pattern}
              </div>
              <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
                {activeLesson.titleId}
              </h2>
              <p className="text-[14px] text-[var(--text-muted)] leading-relaxed">
                {activeLesson.summaryId}
              </p>

              <div className="p-3 rounded-[10px] bg-[var(--bg-surface)] text-[13px] font-semibold text-[var(--text-primary)]">
                Rumus: {activeLesson.formula}
              </div>
            </div>

            <div className="space-y-2.5">
              {activeLesson.examples.map((ex, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2"
                >
                  <JapaneseText
                    segments={ex.segments}
                    showFurigana={true}
                    className="text-[20px] font-medium block"
                  />
                  <p className="text-[13px] text-[var(--text-muted)]">
                    {ex.romaji} — {ex.indonesian}
                  </p>
                  <div className="pt-1 flex justify-start">
                    <AudioControls japaneseText={ex.plainJp} compact />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-5">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Latihan Pola {activeLesson.pattern}
              </div>
              <p className="text-[14px] text-[var(--text-muted)] mt-2">{quiz.prompt}</p>
              <div className="font-jp text-[22px] font-bold text-[var(--text-primary)] mt-4">
                {quiz.beforeBlank}
                <span className="inline-block min-w-[48px] border-b-2 border-[var(--accent)] text-[var(--accent)] px-1">
                  {selectedOptionObj ? selectedOptionObj.label.split(" ")[0] : "____"}
                </span>
                {quiz.afterBlank}
              </div>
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
                    className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left font-jp text-[16px] font-semibold cursor-pointer transition-colors ${style}`}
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
        step === "explain" ? (
          <ActionButton onClick={() => setStep("quiz")}>
            Uji Pemahaman Pola
          </ActionButton>
        ) : (
          <div className="space-y-3">
            {submitted && selectedOptionObj ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  selectedOptionObj.isCorrect
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {selectedOptionObj.explanation}
              </div>
            ) : null}

            {!submitted ? (
              <ActionButton
                onClick={() => {
                  setSubmitted(true);
                  if (selectedOptionObj?.isCorrect) {
                    if (isLastQuiz) {
                      markGrammarN5Completed(activeLesson.id);
                    }
                    speakText(
                      `${quiz.beforeBlank}${selectedOptionObj.label.split(" ")[0]}${quiz.afterBlank}`,
                      { lang: "ja-JP", rate: 0.95 }
                    );
                  }
                }}
                disabled={!selectedOpt}
              >
                Cek Jawaban
              </ActionButton>
            ) : selectedOptionObj?.isCorrect ? (
              isLastQuiz ? (
                <ActionButton variant="success" onClick={() => setActiveLessonId(null)}>
                  Selesai Pola Ini
                </ActionButton>
              ) : (
                <ActionButton
                  onClick={() => {
                    setQuizIdx((q) => q + 1);
                    setSelectedOpt(null);
                    setSubmitted(false);
                  }}
                >
                  Soal Berikutnya ({quizIdx + 2}/{activeLesson.quizzes.length})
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
