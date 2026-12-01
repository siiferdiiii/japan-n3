"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookText,
  CheckCircle2,
  Clock,
  GraduationCap,
  PenTool,
  Volume2,
  XCircle,
} from "lucide-react";
import { TIER_CONFIGS, UpperTierId } from "@/data/tiers";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { KanaCanvas } from "@/components/canvas/KanaCanvas";
import { ActionButton, AudioControls, JapaneseText } from "@/components/ui/Primitives";
import { JlptSectionId, StrokePoint } from "@/types/learning";
import { StrokeValidationResult, validateKanaStrokes } from "@/lib/stroke-validator";
import { speakText, stopAllAudio } from "@/lib/audio";

export function TierHubView({ tier }: { tier: UpperTierId }) {
  const { state, hydrated } = useApp();
  const config = TIER_CONFIGS[tier];

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat {config.title}...</p>
        </div>
      </MobileFrame>
    );
  }

  const tierProg = tier === "n4" ? state.progress.tierN4 : state.progress.tierN3;

  return (
    <MobileFrame>
      <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
        <Link
          href="/"
          className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
          aria-label="Kembali ke beranda"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-[18px] font-bold text-[var(--text-primary)]">{config.title}</h1>
          <p className="text-[13px] text-[var(--text-muted)]">{config.subtitle}</p>
        </div>
      </header>

      <main className="flex-1 px-5 py-5 space-y-4">
        <Link href={`${config.basePath}/kanji`} className="block">
          <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                <PenTool className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-[var(--text-primary)]">
                  1. Modul Kanji {tier.toUpperCase()} (Radikal + Canvas)
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Komponen radikal, mnemonic, kosakata majemuk & latihan goresan (
                  {tierProg.kanjiMasteredIds.length}/{config.kanji.length} Kanji).
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
          </div>
        </Link>

        <Link href={`${config.basePath}/grammar`} className="block">
          <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                <BookText className="w-5 h-5" />
              </div>
              <div>
                <div className="text-[15px] font-bold text-[var(--text-primary)]">
                  2. Tata Bahasa (Bunpou {tier.toUpperCase()})
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Pola kalimat inti & latihan interaktif ({tierProg.grammarCompletedIds.length}/
                  {config.grammar.length} pola).
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
          </div>
        </Link>

        <Link href={`${config.basePath}/exam`} className="block">
          <div className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div
                className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${
                  tierProg.passed
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--bg-elevated)] text-[var(--accent)]"
                }`}
              >
                {tierProg.passed ? (
                  <CheckCircle2 className="w-5 h-5" />
                ) : (
                  <GraduationCap className="w-5 h-5" />
                )}
              </div>
              <div>
                <div className="text-[15px] font-bold text-[var(--text-primary)]">
                  3. Simulasi Ujian JLPT {tier.toUpperCase()}
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Ujian bertimer 3 sesi: Mojigoi, Bunpou & Dokkai, dan Choukai.
                </p>
                {tierProg.bestScore > 0 ? (
                  <p className="text-[12px] font-semibold text-[var(--success)] mt-1">
                    Skor terbaik: {tierProg.bestScore}%{" "}
                    {tierProg.passed ? "(Lulus)" : "(Perlu latihan lagi)"}
                  </p>
                ) : null}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
          </div>
        </Link>
      </main>
    </MobileFrame>
  );
}

export function TierKanjiView({ tier }: { tier: UpperTierId }) {
  const { state, hydrated, markTierKanjiMastered } = useApp();
  const config = TIER_CONFIGS[tier];
  const [inSession, setInSession] = useState(false);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"study" | "write">("study");
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const [resetSignal, setResetSignal] = useState(0);
  const [checkResult, setCheckResult] = useState<StrokeValidationResult | null>(null);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Kanji...</p>
        </div>
      </MobileFrame>
    );
  }

  const tierProg = tier === "n4" ? state.progress.tierN4 : state.progress.tierN3;
  const mastered = new Set(tierProg.kanjiMasteredIds);

  if (!inSession) {
    return (
      <MobileFrame>
        <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
          <Link
            href={config.basePath}
            className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
              Kanji {tier.toUpperCase()} — Radikal & Canvas
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              {mastered.size}/{config.kanji.length} Kanji dipelajari
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-4">
          <ActionButton
            onClick={() => {
              setIndex(0);
              setPhase("study");
              setStrokes([]);
              setCheckResult(null);
              setInSession(true);
            }}
          >
            Mulai Belajar Semua ({config.kanji.length} Kanji)
          </ActionButton>

          <div className="space-y-2.5">
            {config.kanji.map((k, idx) => (
              <button
                key={k.id}
                type="button"
                onClick={() => {
                  setIndex(idx);
                  setPhase("study");
                  setStrokes([]);
                  setCheckResult(null);
                  setInSession(true);
                }}
                className="w-full p-4 rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] flex items-center justify-between text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="font-jp text-[28px] font-bold text-[var(--text-primary)]">
                    {k.char}
                  </span>
                  <div>
                    <div className="text-[15px] font-bold text-[var(--text-primary)]">
                      {k.meaningId}
                    </div>
                    <div className="text-[12px] text-[var(--text-muted)]">
                      {k.examples.map((e) => e.word).join(" · ")}
                    </div>
                  </div>
                </div>
                {mastered.has(k.id) ? (
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                ) : null}
              </button>
            ))}
          </div>
        </main>
      </MobileFrame>
    );
  }

  const kanji = config.kanji[index];

  const handleCheckStroke = () => {
    const res = validateKanaStrokes(strokes, kanji.strokes, false);
    setCheckResult(res);
    if (res.passed) {
      markTierKanjiMastered(tier, kanji.id);
      speakText(kanji.examples[0]?.reading ?? kanji.char, { lang: "ja-JP", rate: 0.95 });
    }
  };

  const handleNext = () => {
    if (index + 1 < config.kanji.length) {
      setIndex(index + 1);
      setPhase("study");
      setStrokes([]);
      setCheckResult(null);
      setResetSignal((s) => s + 1);
    } else {
      setInSession(false);
    }
  };

  return (
    <FocusShell
      onCloseClick={() => setInSession(false)}
      progressPercent={((index + (phase === "write" ? 0.5 : 0)) / config.kanji.length) * 100}
      counterLabel={`${index + 1}/${config.kanji.length}`}
      centerStage={
        phase === "study" ? (
          <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-4">
            <div>
              <div className="font-jp text-[64px] leading-none font-bold text-[var(--text-primary)]">
                {kanji.char}
              </div>
              <div className="text-[20px] font-bold text-[var(--accent)] mt-2">
                {kanji.meaningId}
              </div>
              <div className="text-[12px] text-[var(--text-muted)] mt-1">
                On: {kanji.onyomi} · Kun: {kanji.kunyomi}
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] text-left space-y-2">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Radikal & Mnemonic
              </div>
              <div className="flex flex-wrap gap-1.5">
                {kanji.radicals.map((rad, rIdx) => (
                  <span
                    key={rIdx}
                    className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface)] text-[12px] font-medium"
                  >
                    <span className="font-jp font-bold mr-1">{rad.symbol}</span>
                    {rad.nameId}
                  </span>
                ))}
              </div>
              <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                {kanji.mnemonic}
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--border-subtle)] text-left space-y-2">
              {kanji.examples.map((ex, eIdx) => (
                <button
                  key={eIdx}
                  type="button"
                  onClick={() => speakText(ex.reading, { lang: "ja-JP", rate: 0.95 })}
                  className="w-full px-3 py-2 rounded-[10px] bg-[var(--bg-surface)] flex items-center justify-between cursor-pointer"
                >
                  <div>
                    <span className="font-jp text-[16px] font-bold">{ex.word}</span>
                    <span className="text-[13px] text-[var(--text-muted)] ml-2">
                      ({ex.reading}) — {ex.meaning}
                    </span>
                  </div>
                  <Volume2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="text-center mb-3">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Latihan Tulis Kanji ({kanji.meaningId})
              </div>
              <div className="font-jp text-[42px] font-bold text-[var(--text-primary)]">
                {kanji.char}
              </div>
            </div>
            <KanaCanvas
              key={`${kanji.id}-${resetSignal}`}
              strokesGuide={kanji.strokes}
              showGuideDefault={true}
              allowHint={true}
              onStrokesChange={(next) => {
                setStrokes(next);
                if (checkResult && !checkResult.passed) setCheckResult(null);
              }}
            />
          </div>
        )
      }
      thumbZone={
        phase === "study" ? (
          <ActionButton
            onClick={() => {
              setPhase("write");
              setStrokes([]);
              setCheckResult(null);
              setResetSignal((s) => s + 1);
            }}
          >
            Lanjut Latihan Tulis Kanji
          </ActionButton>
        ) : (
          <div className="space-y-3">
            {checkResult ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  checkResult.passed
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {checkResult.feedback}
              </div>
            ) : null}

            {!checkResult ? (
              <ActionButton onClick={handleCheckStroke} disabled={strokes.length === 0}>
                Periksa Goresan Kanji
              </ActionButton>
            ) : checkResult.passed ? (
              <ActionButton variant="success" onClick={handleNext}>
                {index + 1 < config.kanji.length ? "Kanji Berikutnya" : "Selesai Modul"}
              </ActionButton>
            ) : (
              <ActionButton
                variant="secondary"
                onClick={() => {
                  setCheckResult(null);
                  setResetSignal((s) => s + 1);
                }}
              >
                Coba Tulis Ulang
              </ActionButton>
            )}
          </div>
        )
      }
    />
  );
}

export function TierGrammarView({ tier }: { tier: UpperTierId }) {
  const { state, hydrated, markTierGrammarCompleted } = useApp();
  const config = TIER_CONFIGS[tier];
  const [activeId, setActiveId] = useState<string | null>(null);
  const [step, setStep] = useState<"explain" | "quiz">("explain");
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Tata Bahasa...</p>
        </div>
      </MobileFrame>
    );
  }

  const tierProg = tier === "n4" ? state.progress.tierN4 : state.progress.tierN3;
  const completedSet = new Set(tierProg.grammarCompletedIds);
  const activeLesson = config.grammar.find((g) => g.id === activeId) ?? null;

  if (!activeLesson) {
    return (
      <MobileFrame>
        <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
          <Link
            href={config.basePath}
            className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
              Tata Bahasa (Bunpou {tier.toUpperCase()})
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              {completedSet.size}/{config.grammar.length} pola selesai
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-3">
          {config.grammar.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => {
                setActiveId(lesson.id);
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
              {completedSet.has(lesson.id) ? (
                <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
              ) : null}
            </button>
          ))}
        </main>
      </MobileFrame>
    );
  }

  const totalSteps = 1 + activeLesson.quizzes.length;
  const currentStep = step === "explain" ? 1 : 2 + quizIdx;
  const quiz = activeLesson.quizzes[quizIdx] ?? activeLesson.quizzes[0];
  const isLastQuiz = quizIdx + 1 >= activeLesson.quizzes.length;
  const selectedObj = quiz.options.find((o) => o.id === selectedOpt);

  return (
    <FocusShell
      onCloseClick={() => setActiveId(null)}
      progressPercent={(currentStep / totalSteps) * 100}
      counterLabel={`${currentStep}/${totalSteps}`}
      centerStage={
        step === "explain" ? (
          <div className="space-y-4">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
              <div className="font-jp text-[24px] font-bold text-[var(--accent)]">
                {activeLesson.pattern}
              </div>
              <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
                {activeLesson.titleId}
              </h2>
              <p className="text-[14px] text-[var(--text-muted)] leading-relaxed">
                {activeLesson.summaryId}
              </p>
              <div className="p-3 rounded-[10px] bg-[var(--bg-surface)] text-[13px] font-semibold">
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
                    className="text-[19px] font-medium block"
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
              <div className="font-jp text-[20px] font-bold text-[var(--text-primary)] mt-4">
                {quiz.beforeBlank}
                <span className="inline-block min-w-[48px] border-b-2 border-[var(--accent)] text-[var(--accent)] px-1">
                  {selectedObj ? selectedObj.label.split(" ")[0] : "____"}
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
                    className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left font-jp text-[15px] font-semibold cursor-pointer ${style}`}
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
          <ActionButton onClick={() => setStep("quiz")}>Uji Pemahaman Pola</ActionButton>
        ) : (
          <div className="space-y-3">
            {submitted && selectedObj ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  selectedObj.isCorrect
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {selectedObj.explanation}
              </div>
            ) : null}

            {!submitted ? (
              <ActionButton
                onClick={() => {
                  setSubmitted(true);
                  if (selectedObj?.isCorrect) {
                    if (isLastQuiz) {
                      markTierGrammarCompleted(tier, activeLesson.id);
                    }
                    speakText(
                      `${quiz.beforeBlank}${selectedObj.label.split(" ")[0]}${quiz.afterBlank}`,
                      { lang: "ja-JP", rate: 0.95 }
                    );
                  }
                }}
                disabled={!selectedOpt}
              >
                Cek Jawaban
              </ActionButton>
            ) : selectedObj?.isCorrect ? (
              isLastQuiz ? (
                <ActionButton variant="success" onClick={() => setActiveId(null)}>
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

function formatTimer(sec: number): string {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function TierExamView({ tier }: { tier: UpperTierId }) {
  const { hydrated, recordTierExamResult } = useApp();
  const config = TIER_CONFIGS[tier];
  const [phase, setPhase] = useState<"briefing" | "active" | "report">("briefing");
  const [sectionIdx, setSectionIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(config.examSections[0].durationSeconds);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [audioPlayedMap, setAudioPlayedMap] = useState<Record<string, boolean>>({});
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const activeSection = config.examSections[sectionIdx];
  const sectionQuestions = useMemo(
    () => config.examQuestions.filter((q) => q.section === activeSection.id),
    [config.examQuestions, activeSection.id]
  );
  const currentQuestion = sectionQuestions[questionIdx];

  const finishExam = useCallback(
    (finalAnswers: Record<string, string>) => {
      stopAllAudio();
      const totalCorrect = config.examQuestions.filter((q) => {
        const chosen = finalAnswers[q.id];
        return q.options.some((o) => o.id === chosen && o.isCorrect);
      }).length;
      const overallPct = Math.round((totalCorrect / config.examQuestions.length) * 100);
      const passed = overallPct >= 60;
      recordTierExamResult(tier, overallPct, passed);
      setPhase("report");
    },
    [config.examQuestions, recordTierExamResult, tier]
  );

  const advanceSectionOrFinish = useCallback(
    (currentAnswers: Record<string, string>) => {
      stopAllAudio();
      if (sectionIdx + 1 < config.examSections.length) {
        const nextIdx = sectionIdx + 1;
        setSectionIdx(nextIdx);
        setQuestionIdx(0);
        setSecondsLeft(config.examSections[nextIdx].durationSeconds);
      } else {
        finishExam(currentAnswers);
      }
    },
    [sectionIdx, config.examSections, finishExam]
  );

  useEffect(() => {
    if (phase !== "active") return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, sectionIdx]);

  useEffect(() => {
    if (phase === "active" && secondsLeft === 0) {
      const t = window.setTimeout(() => advanceSectionOrFinish(answers), 0);
      return () => window.clearTimeout(t);
    }
  }, [phase, secondsLeft, advanceSectionOrFinish, answers]);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Simulasi...</p>
        </div>
      </MobileFrame>
    );
  }

  const startExam = () => {
    setSectionIdx(0);
    setQuestionIdx(0);
    setSecondsLeft(config.examSections[0].durationSeconds);
    setAnswers({});
    setAudioPlayedMap({});
    setPhase("active");
  };

  if (phase === "briefing") {
    return (
      <MobileFrame>
        <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
          <Link
            href={config.basePath}
            className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
            aria-label="Kembali"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
              Simulasi Ujian JLPT {tier.toUpperCase()}
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              3 Sesi Resmi · Total {config.examQuestions.length} Soal
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 flex flex-col justify-between">
          <div className="space-y-3">
            {config.examSections.map((sec) => (
              <div
                key={sec.id}
                className="p-4 rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-between gap-3"
              >
                <div>
                  <div className="text-[15px] font-bold text-[var(--text-primary)]">
                    {sec.title}
                  </div>
                  <div className="text-[13px] text-[var(--text-muted)] mt-0.5">
                    {sec.subtitle}
                  </div>
                </div>
                <div className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent)]">
                  <Clock className="w-4 h-4" />
                  <span>{Math.round(sec.durationSeconds / 60)}m</span>
                </div>
              </div>
            ))}
          </div>

          <ActionButton onClick={startExam}>
            Mulai Simulasi JLPT {tier.toUpperCase()}
          </ActionButton>
        </main>
      </MobileFrame>
    );
  }

  if (phase === "report") {
    const reports = config.examSections.map((sec) => {
      const qs = config.examQuestions.filter((q) => q.section === sec.id);
      const correct = qs.filter((q) => {
        const chosen = answers[q.id];
        return q.options.some((o) => o.id === chosen && o.isCorrect);
      }).length;
      return { ...sec, correct, total: qs.length, pct: Math.round((correct / qs.length) * 100) };
    });

    const totalCorrect = reports.reduce((sum, r) => sum + r.correct, 0);
    const overallPct = Math.round((totalCorrect / config.examQuestions.length) * 100);
    const passed = overallPct >= 60;
    const weakest = [...reports].sort((a, b) => a.pct - b.pct)[0];
    const adviceHref: Record<JlptSectionId, string> = {
      mojigoi: `${config.basePath}/kanji`,
      bunpou_dokkai: `${config.basePath}/grammar`,
      choukai: "/watch",
    };

    return (
      <MobileFrame>
        <div className="flex-1 px-5 py-8 flex flex-col justify-between overflow-y-auto">
          <div className="space-y-5">
            <div className="text-center">
              <div
                className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 ${
                  passed
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {passed ? <CheckCircle2 className="w-8 h-8" /> : <XCircle className="w-8 h-8" />}
              </div>
              <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
                {passed
                  ? `Lulus Simulasi JLPT ${tier.toUpperCase()}!`
                  : `Belum Lulus Simulasi ${tier.toUpperCase()}`}
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] mt-1">
                Skor Total: <strong className="text-[var(--text-primary)]">{overallPct}%</strong> (
                {totalCorrect}/{config.examQuestions.length} benar)
              </p>
            </div>

            <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
              {reports.map((rep) => (
                <div key={rep.id} className="space-y-1">
                  <div className="flex justify-between text-[13px]">
                    <span className="font-medium">{rep.title}</span>
                    <span className="text-[var(--text-muted)]">
                      {rep.correct}/{rep.total} ({rep.pct}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        rep.pct >= 60 ? "bg-[var(--success)]" : "bg-[var(--warning)]"
                      }`}
                      style={{ width: `${rep.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <div className="text-[13px] font-bold">Fokus Perbaikan: {weakest.title}</div>
              <Link href={adviceHref[weakest.id]} className="block">
                <ActionButton variant="secondary">Latih Bagian Ini</ActionButton>
              </Link>
            </div>
          </div>

          <div className="pt-5 space-y-2.5">
            <ActionButton onClick={startExam}>Ulangi Simulasi</ActionButton>
            <Link href={config.basePath} className="block">
              <ActionButton variant="ghost">Kembali ke Tier {tier.toUpperCase()}</ActionButton>
            </Link>
          </div>
        </div>
      </MobileFrame>
    );
  }

  const selectedOpt = answers[currentQuestion.id] ?? null;
  const audioAlreadyPlayed = Boolean(audioPlayedMap[currentQuestion.id]);
  const doneCount =
    config.examSections
      .slice(0, sectionIdx)
      .reduce(
        (sum, s) => sum + config.examQuestions.filter((q) => q.section === s.id).length,
        0
      ) +
    questionIdx +
    1;

  return (
    <FocusShell
      onCloseClick={() => {
        stopAllAudio();
        setPhase("briefing");
      }}
      progressPercent={(doneCount / config.examQuestions.length) * 100}
      counterLabel={`${formatTimer(secondsLeft)} · ${questionIdx + 1}/${sectionQuestions.length}`}
      centerStage={
        <div className="space-y-4">
          <div className="text-center">
            <span className="text-[12px] font-bold uppercase tracking-wide text-[var(--accent)]">
              {activeSection.title}
            </span>
          </div>

          {currentQuestion.passageSegments ? (
            <div className="p-4 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <JapaneseText
                segments={currentQuestion.passageSegments}
                showFurigana={true}
                className="text-[17px] font-medium block"
              />
            </div>
          ) : null}

          <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-3">
            {currentQuestion.audioText ? (
              <button
                type="button"
                disabled={audioAlreadyPlayed || isAudioPlaying}
                onClick={() => {
                  if (!currentQuestion.audioText || audioAlreadyPlayed) return;
                  setAudioPlayedMap((p) => ({ ...p, [currentQuestion.id]: true }));
                  speakText(currentQuestion.audioText, {
                    lang: "ja-JP",
                    rate: 0.95,
                    onStart: () => setIsAudioPlaying(true),
                    onEnd: () => setIsAudioPlaying(false),
                  });
                }}
                className="mx-auto min-h-[52px] px-5 rounded-[12px] bg-[var(--accent)] text-white font-semibold inline-flex items-center gap-2 disabled:opacity-45 cursor-pointer"
              >
                <Volume2 className="w-5 h-5" />
                <span>
                  {isAudioPlaying
                    ? "Memutar Audio..."
                    : audioAlreadyPlayed
                    ? "Audio Sudah Diputar (1/1)"
                    : "Putar Audio Soal (1x)"}
                </span>
              </button>
            ) : null}

            <p className="text-[14px] font-medium text-[var(--text-primary)] leading-relaxed">
              {currentQuestion.promptId}
            </p>
          </div>

          <div className="space-y-2">
            {currentQuestion.options.map((opt) => {
              const isSelected = selectedOpt === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: opt.id }))
                  }
                  className={`w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border text-left text-[15px] font-medium cursor-pointer ${
                    isSelected
                      ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                      : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      }
      thumbZone={
        <ActionButton
          disabled={!selectedOpt}
          onClick={() => {
            stopAllAudio();
            setIsAudioPlaying(false);
            if (questionIdx + 1 < sectionQuestions.length) {
              setQuestionIdx(questionIdx + 1);
            } else {
              advanceSectionOrFinish(answers);
            }
          }}
        >
          {questionIdx + 1 < sectionQuestions.length
            ? "Soal Berikutnya"
            : sectionIdx + 1 < config.examSections.length
            ? "Lanjut ke Sesi Berikutnya"
            : "Selesaikan Ujian"}
        </ActionButton>
      }
    />
  );
}
