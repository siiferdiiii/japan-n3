"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpenCheck, Calculator, CheckCircle2, Volume2 } from "lucide-react";
import { READING_EXAM_QUESTIONS, READING_ITEMS } from "@/data/reading";
import { COUNTER_MODULES } from "@/data/counters";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton, AudioControls, ColoredSpanText, JapaneseText } from "@/components/ui/Primitives";
import { speakText } from "@/lib/audio";

type Mode = "menu" | "practice" | "counter" | "exam";

export default function Level2Page() {
  const {
    state,
    hydrated,
    markReadingMastered,
    markCounterCompleted,
    passLevel2Exam,
    recordMistakes,
    resolveMistake,
  } = useApp();
  const [mode, setMode] = useState<Mode>("menu");
  const [index, setIndex] = useState(0);
  const [showFurigana, setShowFurigana] = useState(true);
  const [showRomaji, setShowRomaji] = useState(true);
  const [showWordColors, setShowWordColors] = useState(true);
  const [showMeaning, setShowMeaning] = useState(false);

  // Counter module state
  const [activeCounterId, setActiveCounterId] = useState<string>(COUNTER_MODULES[0].id);
  const [counterStep, setCounterStep] = useState<"learn" | "quiz">("learn");
  const [counterQuizIdx, setCounterQuizIdx] = useState(0);
  const [counterSelectedOpt, setCounterSelectedOpt] = useState<string | null>(null);
  const [counterSubmitted, setCounterSubmitted] = useState(false);

  // Exam state
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [examDone, setExamDone] = useState<{ score: number; passed: boolean } | null>(null);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Level 2...</p>
        </div>
      </MobileFrame>
    );
  }

  const startPractice = () => {
    setMode("practice");
    setIndex(0);
    setShowMeaning(false);
  };

  const startExam = () => {
    setMode("exam");
    setIndex(0);
    setSelectedOption(null);
    setSubmitted(false);
    setCorrectCount(0);
    setExamDone(null);
  };

  const startCounterModule = (moduleId: string) => {
    setActiveCounterId(moduleId);
    setCounterStep("learn");
    setCounterQuizIdx(0);
    setCounterSelectedOpt(null);
    setCounterSubmitted(false);
    setMode("counter");
  };

  if (mode === "menu") {
    const masteredCount = state.progress.readingMasteredIds.length;
    const counterCompletedSet = new Set(state.progress.countersCompletedIds ?? []);
    const readyForExam = masteredCount >= 5;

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
            <h1 className="text-[18px] font-bold text-[var(--text-primary)]">
              Level 2 — Lancar Membaca
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              {masteredCount}/{READING_ITEMS.length} bacaan · {counterCompletedSet.size}/{COUNTER_MODULES.length} modul angka &amp; counter
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-5">
          <section className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
            <div className="text-[15px] font-bold text-[var(--text-primary)]">
              1. Latihan Membaca &amp; Audio (TTS)
            </div>
            <p className="text-[13px] text-[var(--text-muted)] mt-1.5 leading-relaxed">
              Latih kelancaran membaca kata, bunyi panjang (ー), konsonan ganda (っ), dan
              kalimat dasar lengkap dengan suara Jepang (1.0x / 0.75x) dan arti Indonesia.
            </p>
            <div className="mt-4">
              <ActionButton onClick={startPractice}>
                Mulai Latihan Membaca ({READING_ITEMS.length} Materi)
              </ActionButton>
            </div>
          </section>

          <section className="space-y-3">
            <div className="flex items-center gap-2 text-[14px] font-semibold text-[var(--text-muted)]">
              <Calculator className="w-4 h-4 text-[var(--accent)]" />
              <span>2. Angka, Waktu, Tanggal &amp; Counter Penting</span>
            </div>
            {COUNTER_MODULES.map((mod) => {
              const done = counterCompletedSet.has(mod.id);
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => startCounterModule(mod.id)}
                  className="w-full p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] mb-1">
                      {mod.badge}
                    </span>
                    <div className="text-[15px] font-bold text-[var(--text-primary)]">
                      {mod.title}
                    </div>
                    <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
                      {mod.items.length} pola utama · {mod.quizzes.length} soal latihan
                    </p>
                  </div>
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                  ) : null}
                </button>
              );
            })}
          </section>

          <section className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--text-primary)]">
              <BookOpenCheck className="w-4 h-4 text-[var(--accent)]" />
              <span>3. Ujian Kelulusan Membaca &amp; Listening</span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] mt-1.5 leading-relaxed">
              Uji kemampuan membaca tanpa romaji dan mengenali pelafalan audio. Lulus
              minimal 60% untuk membuka Level 3.
            </p>
            <div className="mt-4">
              <ActionButton
                onClick={startExam}
                disabled={!readyForExam}
                variant={state.progress.level2Completed ? "outline" : "primary"}
              >
                {state.progress.level2Completed
                  ? `Ulangi Ujian (Terbaik: ${state.progress.level2BestScore}%)`
                  : readyForExam
                  ? "Mulai Ujian Level 2"
                  : `Latih minimal 5 materi dulu (${masteredCount}/5)`}
              </ActionButton>
            </div>
          </section>
        </main>
      </MobileFrame>
    );
  }

  if (mode === "practice") {
    const item = READING_ITEMS[index];
    const progressPct = ((index + 1) / READING_ITEMS.length) * 100;

    const handleNextReading = () => {
      markReadingMastered(item.id);
      if (index + 1 < READING_ITEMS.length) {
        setIndex(index + 1);
        setShowMeaning(false);
      } else {
        setMode("menu");
      }
    };

    return (
      <FocusShell
        onCloseClick={() => setMode("menu")}
        progressPercent={progressPct}
        counterLabel={`${index + 1}/${READING_ITEMS.length}`}
        centerStage={
          <div className="flex flex-col items-center text-center">
            <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)] mb-4">
              {item.category === "word"
                ? "Kata Dasar"
                : item.category === "phrase"
                ? "Ungkapan"
                : "Kalimat Pendek"}
            </span>

            {/* Main Focal Object */}
            <div className="w-full py-7 px-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <JapaneseText
                segments={item.segments}
                showFurigana={showFurigana}
                showColors={showWordColors}
                className="text-[26px] font-medium block"
              />

              {showRomaji ? (
                <p className="text-[14px] text-[var(--text-muted)] mt-2">{item.romaji}</p>
              ) : null}

              <div className="mt-5">
                <AudioControls
                  japaneseText={item.japanese}
                  indonesianText={item.indonesian}
                />
              </div>

              {showMeaning ? (
                <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
                  <p className="text-[16px] font-semibold text-[var(--text-primary)] leading-[1.7]">
                    {item.indonesianSpans ? (
                      <ColoredSpanText spans={item.indonesianSpans} enabled={showWordColors} />
                    ) : (
                      item.indonesian
                    )}
                  </p>
                  {item.tip ? (
                    <p className="text-[13px] text-[var(--text-muted)] mt-1.5 leading-relaxed">
                      {item.tip}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </div>

            {/* Minimal helper toggles */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
              <button
                type="button"
                onClick={() => setShowFurigana((v) => !v)}
                className={`h-9 px-3 rounded-[10px] border text-[12px] font-medium cursor-pointer ${
                  showFurigana
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                Furigana: {showFurigana ? "On" : "Off"}
              </button>
              <button
                type="button"
                onClick={() => setShowRomaji((v) => !v)}
                className={`h-9 px-3 rounded-[10px] border text-[12px] font-medium cursor-pointer ${
                  showRomaji
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                Romaji: {showRomaji ? "On" : "Off"}
              </button>
              <button
                type="button"
                onClick={() => setShowWordColors((v) => !v)}
                className={`h-9 px-3 rounded-[10px] border text-[12px] font-medium cursor-pointer ${
                  showWordColors
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                Warna: {showWordColors ? "On" : "Off"}
              </button>
            </div>
          </div>
        }
        thumbZone={
          <div className="space-y-2.5">
            {!showMeaning ? (
              <ActionButton variant="secondary" onClick={() => setShowMeaning(true)}>
                Lihat Arti & Catatan Baca
              </ActionButton>
            ) : null}
            <ActionButton onClick={handleNextReading}>
              {index + 1 < READING_ITEMS.length ? "Lanjut Materi Berikutnya" : "Selesai Latihan"}
            </ActionButton>
          </div>
        }
      />
    );
  }

  if (mode === "counter") {
    const counterMod =
      COUNTER_MODULES.find((m) => m.id === activeCounterId) ?? COUNTER_MODULES[0];
    const totalSteps = 1 + counterMod.quizzes.length;
    const currentStep = counterStep === "learn" ? 1 : 2 + counterQuizIdx;
    const quiz = counterMod.quizzes[counterQuizIdx] ?? counterMod.quizzes[0];
    const selectedOptObj = quiz.options.find((o) => o.id === counterSelectedOpt);
    const isLastQuiz = counterQuizIdx + 1 >= counterMod.quizzes.length;

    return (
      <FocusShell
        onCloseClick={() => setMode("menu")}
        progressPercent={(currentStep / totalSteps) * 100}
        counterLabel={`${currentStep}/${totalSteps}`}
        centerStage={
          counterStep === "learn" ? (
            <div className="space-y-4">
              <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2">
                <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                  {counterMod.badge}
                </span>
                <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
                  {counterMod.title}
                </h2>
                <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                  {counterMod.summaryId}
                </p>
                <div className="p-3 rounded-[10px] bg-[var(--bg-surface)] text-[12px] font-medium text-[var(--text-primary)] leading-relaxed">
                  {counterMod.ruleTip}
                </div>
              </div>

              <div className="space-y-2">
                {counterMod.items.map((item, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      speakText(item.reading.replace(/・/g, "、"), { lang: "ja-JP", rate: 0.9 })
                    }
                    className={`w-full p-3.5 rounded-[14px] border flex items-center justify-between gap-3 text-left cursor-pointer transition-colors ${
                      item.isIrregular
                        ? "bg-[var(--warning-bg)]/40 border-[var(--warning)]/40 hover:border-[var(--accent)]"
                        : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[var(--accent)]"
                    }`}
                  >
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                        {item.valueLabel}
                        {item.isIrregular ? " · Bunyi Khusus" : ""}
                      </div>
                      <div className="font-jp text-[16px] font-bold text-[var(--text-primary)] mt-0.5">
                        {item.japanese}
                      </div>
                      <div className="font-jp text-[13px] font-semibold text-[var(--accent)]">
                        {item.reading}
                      </div>
                      <div className="text-[11px] text-[var(--text-muted)]">
                        {item.romaji}
                        {item.note ? ` — ${item.note}` : ""}
                      </div>
                    </div>
                    <Volume2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                {counterMod.examples.map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5"
                  >
                    <div className="font-jp text-[16px] font-semibold text-[var(--text-primary)]">
                      {ex.japanese}
                    </div>
                    <div className="text-[12px] text-[var(--text-muted)]">{ex.indonesian}</div>
                    <AudioControls japaneseText={ex.reading} compact />
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-3">
                <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  {quiz.mode === "listen" ? "Latihan Dengar" : "Latihan Baca"}
                </span>

                {quiz.promptJp ? (
                  <div className="font-jp text-[26px] font-bold text-[var(--text-primary)]">
                    {quiz.promptJp}
                  </div>
                ) : null}

                <div className="flex justify-center">
                  {quiz.mode === "listen" ? (
                    <button
                      type="button"
                      onClick={() => speakText(quiz.audioText, { lang: "ja-JP", rate: 0.9 })}
                      className="min-h-[48px] px-5 rounded-[12px] bg-[var(--accent)] text-white text-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Putar Audio Soal</span>
                    </button>
                  ) : (
                    <AudioControls japaneseText={quiz.audioText} compact />
                  )}
                </div>

                <p className="text-[14px] text-[var(--text-muted)] leading-relaxed">
                  {quiz.promptId}
                </p>
              </div>

              <div className="space-y-2.5">
                {quiz.options.map((opt) => {
                  const isSelected = counterSelectedOpt === opt.id;
                  let style =
                    "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
                  if (counterSubmitted) {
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
                      disabled={counterSubmitted}
                      onClick={() => setCounterSelectedOpt(opt.id)}
                      className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left font-jp text-[15px] font-semibold cursor-pointer transition-colors ${style}`}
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
          counterStep === "learn" ? (
            <ActionButton onClick={() => setCounterStep("quiz")}>
              Uji Pemahaman ({counterMod.quizzes.length} Soal)
            </ActionButton>
          ) : (
            <div className="space-y-3">
              {counterSubmitted && selectedOptObj ? (
                <div
                  className={`p-3 rounded-[12px] text-[13px] font-medium ${
                    selectedOptObj.isCorrect
                      ? "bg-[var(--success-bg)] text-[var(--success)]"
                      : "bg-[var(--error-bg)] text-[var(--error)]"
                  }`}
                >
                  {selectedOptObj.explanation}
                </div>
              ) : null}

              {!counterSubmitted ? (
                <ActionButton
                  disabled={!counterSelectedOpt}
                  onClick={() => {
                    setCounterSubmitted(true);
                    if (selectedOptObj?.isCorrect) {
                      speakText(quiz.audioText, { lang: "ja-JP", rate: 0.95 });
                    }
                  }}
                >
                  Cek Jawaban
                </ActionButton>
              ) : selectedOptObj?.isCorrect ? (
                isLastQuiz ? (
                  <ActionButton
                    variant="success"
                    onClick={() => {
                      markCounterCompleted(counterMod.id);
                      setMode("menu");
                    }}
                  >
                    Selesai Modul Ini
                  </ActionButton>
                ) : (
                  <ActionButton
                    onClick={() => {
                      setCounterQuizIdx((q) => q + 1);
                      setCounterSelectedOpt(null);
                      setCounterSubmitted(false);
                    }}
                  >
                    Soal Berikutnya ({counterQuizIdx + 2}/{counterMod.quizzes.length})
                  </ActionButton>
                )
              ) : (
                <ActionButton
                  variant="secondary"
                  onClick={() => {
                    setCounterSelectedOpt(null);
                    setCounterSubmitted(false);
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

  // EXAM MODE
  if (examDone) {
    return (
      <MobileFrame>
        <div className="flex-1 px-5 py-10 flex flex-col justify-between text-center">
          <div className="my-auto">
            <div
              className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-5 ${
                examDone.passed
                  ? "bg-[var(--success-bg)] text-[var(--success)]"
                  : "bg-[var(--error-bg)] text-[var(--error)]"
              }`}
            >
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
              {examDone.passed ? "Lulus Ujian Level 2!" : "Belum Lulus Ujian"}
            </h2>
            <p className="text-[15px] text-[var(--text-muted)] mt-2 leading-relaxed">
              {examDone.passed
                ? `Skor kamu ${examDone.score}%. Level 3 (Kosakata, Cerita & Setoran Hafalan) sekarang terbuka.`
                : `Skor kamu ${examDone.score}% (minimal 60%). Ulangi latihan baca dengan audio lalu coba lagi.`}
            </p>
          </div>
          <div className="space-y-3">
            {examDone.passed ? (
              <Link href="/level-3" className="block">
                <ActionButton>Masuk ke Level 3</ActionButton>
              </Link>
            ) : null}
            <ActionButton
              variant={examDone.passed ? "secondary" : "primary"}
              onClick={() => setMode("menu")}
            >
              Kembali ke Menu Level 2
            </ActionButton>
          </div>
        </div>
      </MobileFrame>
    );
  }

  const question = READING_EXAM_QUESTIONS[index];
  const isListen = question.mode === "listen";
  const selectedObj = question.options.find((o) => o.id === selectedOption);

  const handleSubmitExam = () => {
    if (!selectedOption) return;
    setSubmitted(true);
    if (selectedObj?.isCorrect) {
      setCorrectCount((c) => c + 1);
      resolveMistake(question.id);
    } else {
      recordMistakes([question.id]);
    }
  };

  const handleNextQuestion = () => {
    if (index + 1 < READING_EXAM_QUESTIONS.length) {
      setIndex(index + 1);
      setSelectedOption(null);
      setSubmitted(false);
      return;
    }
    const score = Math.round((correctCount / READING_EXAM_QUESTIONS.length) * 100);
    const passed = score >= 60;
    if (passed) {
      passLevel2Exam(score);
    }
    setExamDone({ score, passed });
  };

  return (
    <FocusShell
      onCloseClick={() => setMode("menu")}
      progressPercent={((index + (submitted ? 1 : 0)) / READING_EXAM_QUESTIONS.length) * 100}
      counterLabel={`${index + 1}/${READING_EXAM_QUESTIONS.length}`}
      centerStage={
        <div className="space-y-5">
          <div className="p-6 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center">
            <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {isListen ? "Ujian Listening" : "Ujian Membaca"}
            </span>

            {isListen && !submitted ? (
              <div className="mt-4">
                <button
                  type="button"
                  onClick={() => speakText(question.audioText, { lang: "ja-JP", rate: 0.95 })}
                  className="mx-auto min-h-[56px] px-6 rounded-[14px] bg-[var(--accent)] text-white font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Volume2 className="w-5 h-5" />
                  <span>Putar Audio Soal</span>
                </button>
              </div>
            ) : (
              <div className="mt-3">
                <JapaneseText
                  segments={question.segments}
                  showFurigana={false}
                  className="text-[26px] font-bold block"
                />
                <div className="mt-3">
                  <AudioControls japaneseText={question.audioText} compact />
                </div>
              </div>
            )}

            <p className="text-[14px] text-[var(--text-muted)] mt-4">
              {question.questionText}
            </p>
          </div>

          <div className="space-y-2.5">
            {question.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              let styleClass =
                "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
              if (submitted) {
                if (opt.isCorrect) {
                  styleClass = "bg-[var(--success-bg)] border-[var(--success)] text-[var(--success)]";
                } else if (isSelected) {
                  styleClass = "bg-[var(--error-bg)] border-[var(--error)] text-[var(--error)]";
                }
              } else if (isSelected) {
                styleClass = "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]";
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={submitted}
                  onClick={() => setSelectedOption(opt.id)}
                  className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left text-[15px] font-medium transition-colors cursor-pointer ${styleClass}`}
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
          {submitted ? (
            <div
              className={`p-3 rounded-[12px] text-[13px] font-medium ${
                selectedObj?.isCorrect
                  ? "bg-[var(--success-bg)] text-[var(--success)]"
                  : "bg-[var(--error-bg)] text-[var(--error)]"
              }`}
            >
              {question.explanation}
            </div>
          ) : null}

          {!submitted ? (
            <ActionButton onClick={handleSubmitExam} disabled={!selectedOption}>
              Cek Jawaban
            </ActionButton>
          ) : (
            <ActionButton onClick={handleNextQuestion}>
              {index + 1 < READING_EXAM_QUESTIONS.length ? "Soal Berikutnya" : "Lihat Hasil Ujian"}
            </ActionButton>
          )}
        </div>
      }
    />
  );
}
