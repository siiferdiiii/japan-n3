"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ClipboardCheck, RotateCcw, Trophy } from "lucide-react";
import { PRACTICE_TASK_PACKS } from "@/data/practice-tasks";
import { getMistakeQuestions, MistakeQuestionItem } from "@/data/mistake-bank";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton, AudioControls, JapaneseText } from "@/components/ui/Primitives";
import { speakText } from "@/lib/audio";

const PRACTICE_STORAGE_KEY = "kanamichi_practice_scores_v1";

type PracticeScoreMap = Record<string, number>;

let cachedScoresRaw: string | null = null;
let cachedScoresObj: PracticeScoreMap = {};
const practiceListeners = new Set<() => void>();

function readPracticeScores(): PracticeScoreMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(PRACTICE_STORAGE_KEY) ?? "{}";
    if (raw === cachedScoresRaw) return cachedScoresObj;
    cachedScoresRaw = raw;
    cachedScoresObj = JSON.parse(raw) as PracticeScoreMap;
    return cachedScoresObj;
  } catch {
    return {};
  }
}

function savePracticeScore(taskId: string, pct: number) {
  if (typeof window === "undefined") return;
  const current = readPracticeScores();
  const prevBest = current[taskId] ?? 0;
  const next: PracticeScoreMap = {
    ...current,
    [taskId]: Math.max(prevBest, pct),
  };
  const serialized = JSON.stringify(next);
  window.localStorage.setItem(PRACTICE_STORAGE_KEY, serialized);
  cachedScoresRaw = serialized;
  cachedScoresObj = next;
  practiceListeners.forEach((l) => l());
}

const SERVER_SCORES: PracticeScoreMap = {};
const emptySubscribe = () => () => {};

function subscribePracticeScores(listener: () => void) {
  practiceListeners.add(listener);
  return () => {
    practiceListeners.delete(listener);
  };
}

export default function PracticeTasksPage() {
  const { state, hydrated: appHydrated, recordMistakes, resolveMistake } = useApp();
  const hydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const scores = useSyncExternalStore(
    subscribePracticeScores,
    readPracticeScores,
    () => SERVER_SCORES
  );

  const [activePackId, setActivePackId] = useState<string | null>(null);
  const [mistakeMode, setMistakeMode] = useState(false);
  const [mistakeDeck, setMistakeDeck] = useState<MistakeQuestionItem[]>([]);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOptId, setSelectedOptId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [finishedPct, setFinishedPct] = useState<number | null>(null);

  if (!hydrated || !appHydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Tugas Latihan...</p>
        </div>
      </MobileFrame>
    );
  }

  const activePack = PRACTICE_TASK_PACKS.find((p) => p.id === activePackId) ?? null;
  const currentMistakes = getMistakeQuestions(state.progress.mistakeQuestionIds ?? []);

  const startPack = (packId: string) => {
    setMistakeMode(false);
    setActivePackId(packId);
    setQuestionIdx(0);
    setSelectedOptId(null);
    setSubmitted(false);
    setCorrectCount(0);
    setFinishedPct(null);
  };

  const startMistakeBank = () => {
    if (currentMistakes.length === 0) return;
    setActivePackId(null);
    setMistakeDeck(currentMistakes);
    setMistakeMode(true);
    setQuestionIdx(0);
    setSelectedOptId(null);
    setSubmitted(false);
    setCorrectCount(0);
    setFinishedPct(null);
  };

  if (!activePack && !mistakeMode) {
    return (
      <MobileFrame>
        <header className="px-5 pt-5 pb-3 flex items-center gap-3 border-b border-[var(--border-subtle)]">
          <Link
            href="/exams"
            className="w-10 h-10 -ml-2 rounded-[12px] flex items-center justify-center text-[var(--text-muted)] hover:bg-[var(--bg-surface)]"
            aria-label="Kembali ke Pusat Ujian"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
              Tugas &amp; Latihan Mandiri
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              64 soal tugas bertingkat + Bank Review Kesalahan
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-3.5">
          {/* Mistake Bank Card */}
          <div className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2.5">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--warning-bg)] text-[var(--warning)]">
                    Mistake Bank
                  </span>
                  <span className="text-[11px] text-[var(--text-muted)]">
                    {currentMistakes.length} soal perlu diulang
                  </span>
                </div>
                <h2 className="text-[15px] font-bold text-[var(--text-primary)] mt-1.5">
                  Review Soal yang Pernah Salah
                </h2>
              </div>
              <RotateCcw className="w-5 h-5 text-[var(--accent)] shrink-0" />
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
              {currentMistakes.length > 0
                ? "Setiap soal salah dari Tugas atau Simulasi JLPT otomatis masuk ke sini. Jawab benar sekali untuk membersihkannya."
                : "Mantap! Belum ada antrean soal salah. Kalau ada jawaban keliru di tugas/simulasi, otomatis terkumpul di sini."}
            </p>
            <ActionButton
              variant={currentMistakes.length > 0 ? "primary" : "secondary"}
              disabled={currentMistakes.length === 0}
              onClick={startMistakeBank}
            >
              {currentMistakes.length > 0
                ? `Ulangi ${currentMistakes.length} Soal Salah`
                : "Antrean Soal Salah Bersih"}
            </ActionButton>
          </div>

          {PRACTICE_TASK_PACKS.map((pack) => {
            const bestScore = scores[pack.id] ?? 0;
            const completed = bestScore >= 60;
            return (
              <div
                key={pack.id}
                className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                        {pack.levelBadge}
                      </span>
                      <span className="text-[11px] text-[var(--text-muted)]">
                        {pack.questions.length} soal
                      </span>
                    </div>
                    <h2 className="text-[15px] font-bold text-[var(--text-primary)] mt-1.5">
                      {pack.title}
                    </h2>
                  </div>
                  {completed ? (
                    <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                  ) : (
                    <ClipboardCheck className="w-5 h-5 text-[var(--text-muted)] shrink-0" />
                  )}
                </div>

                <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                  {pack.description}
                </p>

                {bestScore > 0 ? (
                  <p className="text-[12px] font-semibold text-[var(--success)]">
                    Skor terbaik: {bestScore}%
                  </p>
                ) : null}

                <ActionButton
                  variant={completed ? "secondary" : "primary"}
                  onClick={() => startPack(pack.id)}
                >
                  {bestScore > 0 ? "Kerjakan Ulang Tugas" : "Mulai Kerjakan Tugas"}
                </ActionButton>
              </div>
            );
          })}
        </main>
      </MobileFrame>
    );
  }

  if (finishedPct !== null) {
    const passed = finishedPct >= 60;
    const totalCount = mistakeMode ? mistakeDeck.length : activePack?.questions.length ?? 0;
    return (
      <MobileFrame>
        <div className="flex-1 px-5 py-10 flex flex-col justify-between text-center">
          <div className="my-auto">
            <div
              className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-5 ${
                passed
                  ? "bg-[var(--success-bg)] text-[var(--success)]"
                  : "bg-[var(--bg-surface)] text-[var(--accent)]"
              }`}
            >
              <Trophy className="w-8 h-8" />
            </div>
            <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
              {mistakeMode ? "Review Kesalahan Selesai!" : "Tugas Selesai!"}
            </h2>
            <p className="text-[15px] text-[var(--text-muted)] mt-2">
              {mistakeMode
                ? "Soal yang dijawab benar sudah dibersihkan dari Mistake Bank."
                : activePack?.title}
            </p>
            <div className="mt-4 inline-flex px-4 py-2 rounded-[12px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[18px] font-bold text-[var(--text-primary)]">
              Skor: {correctCount}/{totalCount} ({finishedPct}%)
            </div>
          </div>

          <div className="space-y-3">
            {!mistakeMode && activePack ? (
              <ActionButton onClick={() => startPack(activePack.id)}>
                Ulangi Tugas Ini
              </ActionButton>
            ) : null}
            <ActionButton
              variant={mistakeMode ? "primary" : "secondary"}
              onClick={() => {
                setActivePackId(null);
                setMistakeMode(false);
                setFinishedPct(null);
              }}
            >
              Kembali ke Daftar Tugas
            </ActionButton>
          </div>
        </div>
      </MobileFrame>
    );
  }

  const activeQuestions: MistakeQuestionItem[] = mistakeMode
    ? mistakeDeck
    : (activePack?.questions ?? []).map((q) => ({
        ...q,
        sourceLabel: activePack?.levelBadge ?? "",
      }));
  const question = activeQuestions[questionIdx];
  const selectedOpt = question.options.find((o) => o.id === selectedOptId);
  const isLast = questionIdx + 1 >= activeQuestions.length;

  const handleSubmit = () => {
    if (!selectedOpt) return;
    setSubmitted(true);
    if (selectedOpt.isCorrect) {
      setCorrectCount((c) => c + 1);
      resolveMistake(question.id);
      if (question.audioText) {
        speakText(question.audioText, { lang: "ja-JP", rate: 0.95 });
      }
    } else {
      recordMistakes([question.id]);
    }
  };

  const handleNext = () => {
    if (!isLast) {
      setQuestionIdx((idx) => idx + 1);
      setSelectedOptId(null);
      setSubmitted(false);
      return;
    }
    const pct = Math.round((correctCount / activeQuestions.length) * 100);
    if (!mistakeMode && activePack) {
      savePracticeScore(activePack.id, pct);
    }
    setFinishedPct(pct);
  };

  return (
    <FocusShell
      onCloseClick={() => {
        setActivePackId(null);
        setMistakeMode(false);
      }}
      progressPercent={((questionIdx + 1) / activeQuestions.length) * 100}
      counterLabel={`${questionIdx + 1}/${activeQuestions.length}`}
      centerStage={
        <div className="space-y-4">
          {question.passageSegments ? (
            <div className="p-4 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
              <JapaneseText
                segments={question.passageSegments}
                showFurigana={true}
                className="text-[17px] font-medium block"
              />
            </div>
          ) : null}

          <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
            <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--accent)]">
              {mistakeMode ? `Mistake Bank · ${question.sourceLabel}` : question.sourceLabel}
            </div>
            <p className="text-[14px] font-semibold text-[var(--text-primary)] leading-snug">
              {question.promptId}
            </p>
            {question.promptSegments ? (
              <div className="p-3 rounded-[12px] bg-[var(--bg-surface)] text-center">
                <JapaneseText
                  segments={question.promptSegments}
                  showFurigana={false}
                  className="text-[20px] font-bold block"
                />
              </div>
            ) : question.promptJp ? (
              <div className="p-3 rounded-[12px] bg-[var(--bg-surface)] font-jp text-[20px] font-bold text-[var(--text-primary)] text-center">
                {question.promptJp}
              </div>
            ) : null}
            {question.audioText ? (
              <div className="flex justify-start">
                <AudioControls japaneseText={question.audioText} compact />
              </div>
            ) : null}
          </div>

          <div className="space-y-2.5">
            {question.options.map((opt) => {
              const isSelected = selectedOptId === opt.id;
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
                  onClick={() => setSelectedOptId(opt.id)}
                  className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left text-[15px] font-semibold cursor-pointer transition-colors ${style}`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      }
      thumbZone={
        <div className="space-y-3">
          {submitted && selectedOpt ? (
            <div
              className={`p-3 rounded-[12px] text-[13px] font-medium ${
                selectedOpt.isCorrect
                  ? "bg-[var(--success-bg)] text-[var(--success)]"
                  : "bg-[var(--error-bg)] text-[var(--error)]"
              }`}
            >
              {selectedOpt.isCorrect ? "Benar! " : "Kurang tepat. "}
              {question.explanation}
            </div>
          ) : null}

          {!submitted ? (
            <ActionButton onClick={handleSubmit} disabled={!selectedOptId}>
              Periksa Jawaban
            </ActionButton>
          ) : (
            <ActionButton
              variant={selectedOpt?.isCorrect ? "success" : "primary"}
              onClick={handleNext}
            >
              {isLast ? "Lihat Nilai Tugas" : "Soal Berikutnya"}
            </ActionButton>
          )}
        </div>
      }
    />
  );
}
