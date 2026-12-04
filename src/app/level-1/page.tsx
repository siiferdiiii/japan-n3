"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, PenTool, Volume2 } from "lucide-react";
import { KANA_DATA } from "@/data/kana";
import { KANA_SOUND_MODULES } from "@/data/kana-sounds";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { KanaCanvas } from "@/components/canvas/KanaCanvas";
import { ActionButton, AudioControls } from "@/components/ui/Primitives";
import { StrokePoint } from "@/types/learning";
import { validateKanaStrokes, StrokeValidationResult } from "@/lib/stroke-validator";
import { speakText } from "@/lib/audio";

type SessionMode =
  | { kind: "menu" }
  | { kind: "practice"; rowLabel: string }
  | { kind: "sound"; moduleId: string }
  | { kind: "exam" };

const EXAM_IDS = [
  "h-a",
  "h-ki",
  "h-sa",
  "h-tsu",
  "h-nu",
  "k-a",
  "k-shi",
  "k-tsu",
  "k-so",
  "k-n",
];

export default function Level1Page() {
  const { state, hydrated, markKanaMastered, markKanaSoundCompleted, passLevel1Exam } = useApp();
  const [scriptTab, setScriptTab] = useState<"hiragana" | "katakana" | "sounds">("hiragana");
  const [mode, setMode] = useState<SessionMode>({ kind: "menu" });
  const [index, setIndex] = useState(0);
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const [resetSignal, setResetSignal] = useState(0);
  const [checkResult, setCheckResult] = useState<StrokeValidationResult | null>(null);
  const [examScoreCount, setExamScoreCount] = useState(0);
  const [soundStep, setSoundStep] = useState<"learn" | "quiz">("learn");
  const [soundQuizIdx, setSoundQuizIdx] = useState(0);
  const [soundSelectedOpt, setSoundSelectedOpt] = useState<string | null>(null);
  const [soundSubmitted, setSoundSubmitted] = useState(false);
  const [finishedSummary, setFinishedSummary] = useState<{
    isExam: boolean;
    scorePercent: number;
    passed: boolean;
  } | null>(null);

  const rowGroups = useMemo(() => {
    const groups = new Map<string, typeof KANA_DATA>();
    for (const item of KANA_DATA) {
      if (item.script !== scriptTab) continue;
      const existing = groups.get(item.rowLabel) ?? [];
      existing.push(item);
      groups.set(item.rowLabel, existing);
    }
    return Array.from(groups.entries());
  }, [scriptTab]);

  const activeItems = useMemo(() => {
    if (mode.kind === "practice") {
      return KANA_DATA.filter((k) => k.rowLabel === mode.rowLabel);
    }
    if (mode.kind === "exam") {
      return KANA_DATA.filter((k) => EXAM_IDS.includes(k.id));
    }
    return [];
  }, [mode]);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Level 1...</p>
        </div>
      </MobileFrame>
    );
  }

  const startPractice = (rowLabel: string) => {
    setMode({ kind: "practice", rowLabel });
    setIndex(0);
    setStrokes([]);
    setCheckResult(null);
    setFinishedSummary(null);
    setResetSignal((s) => s + 1);
  };

  const startExam = () => {
    setMode({ kind: "exam" });
    setIndex(0);
    setStrokes([]);
    setCheckResult(null);
    setExamScoreCount(0);
    setFinishedSummary(null);
    setResetSignal((s) => s + 1);
  };

  const startSoundModule = (moduleId: string) => {
    setMode({ kind: "sound", moduleId });
    setSoundStep("learn");
    setSoundQuizIdx(0);
    setSoundSelectedOpt(null);
    setSoundSubmitted(false);
    setFinishedSummary(null);
  };

  const resetToMenu = () => {
    setMode({ kind: "menu" });
    setFinishedSummary(null);
    setCheckResult(null);
  };

  if (mode.kind === "menu") {
    const masteredSet = new Set(state.progress.kanaMasteredIds);
    const masteredCount = KANA_DATA.filter((k) => masteredSet.has(k.id)).length;
    const soundsCompletedSet = new Set(state.progress.kanaSoundsCompletedIds ?? []);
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
              Level 1 — Gerbang Kana
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              {masteredCount}/{KANA_DATA.length} huruf · {soundsCompletedSet.size}/{KANA_SOUND_MODULES.length} bunyi turunan
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-5">
          {/* Script Tabs: Hiragana (46) | Katakana (46) | Bunyi Turunan (5) */}
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                {
                  id: "hiragana",
                  label: "Hiragana",
                  sub: `${KANA_DATA.filter((k) => k.script === "hiragana" && masteredSet.has(k.id)).length}/46`,
                },
                {
                  id: "katakana",
                  label: "Katakana",
                  sub: `${KANA_DATA.filter((k) => k.script === "katakana" && masteredSet.has(k.id)).length}/46`,
                },
                {
                  id: "sounds",
                  label: "Bunyi Turunan",
                  sub: `${soundsCompletedSet.size}/${KANA_SOUND_MODULES.length}`,
                },
              ] as const
            ).map((tab) => {
              const active = scriptTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setScriptTab(tab.id)}
                  className={`min-h-[50px] px-2 py-1.5 rounded-[12px] border text-center flex flex-col items-center justify-center cursor-pointer transition-colors ${
                    active
                      ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                      : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  <span className="text-[12px] font-semibold leading-tight">{tab.label}</span>
                  <span className="text-[11px] opacity-75 mt-0.5">{tab.sub}</span>
                </button>
              );
            })}
          </div>

          {scriptTab === "sounds" ? (
            <section>
              <h2 className="text-[14px] font-semibold text-[var(--text-muted)] mb-3">
                Dakuten (゛), Handakuten (゜), Youon, Sokuon (っ) &amp; Chouon
              </h2>
              <div className="space-y-3">
                {KANA_SOUND_MODULES.map((mod) => {
                  const done = soundsCompletedSet.has(mod.id);
                  return (
                    <button
                      key={mod.id}
                      type="button"
                      onClick={() => startSoundModule(mod.id)}
                      className="w-full p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                    >
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] mb-1">
                          {mod.badge}
                        </span>
                        <div className="text-[15px] font-bold text-[var(--text-primary)]">
                          {mod.title}
                        </div>
                        <p className="text-[12px] text-[var(--text-muted)] mt-1">
                          {mod.pairs.length} pola bunyi · {mod.quizzes.length} soal latihan
                        </p>
                      </div>
                      {done ? (
                        <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                      ) : null}
                    </button>
                  );
                })}
              </div>
            </section>
          ) : (
            <section>
              <h2 className="text-[14px] font-semibold text-[var(--text-muted)] mb-3">
                Misi Belajar &amp; Menjiplak Goresan
              </h2>
              <div className="space-y-3">
                {rowGroups.map(([rowLabel, items]) => {
                  const doneInRow = items.filter((i) => masteredSet.has(i.id)).length;
                  const allDone = doneInRow === items.length;
                  return (
                    <button
                      key={rowLabel}
                      type="button"
                      onClick={() => startPractice(rowLabel)}
                      className="w-full p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="text-[15px] font-bold text-[var(--text-primary)]">
                          {rowLabel}
                        </div>
                        <div className="font-jp text-[16px] text-[var(--text-muted)] mt-1 tracking-widest">
                          {items.map((i) => i.char).join(" ")}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        {allDone ? (
                          <CheckCircle2 className="w-5 h-5 text-[var(--success)] ml-auto" />
                        ) : (
                          <span className="text-[13px] font-semibold text-[var(--accent)]">
                            {doneInRow}/{items.length}
                          </span>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          <section className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--text-primary)]">
              <PenTool className="w-4 h-4 text-[var(--accent)]" />
              <span>Ujian Tulis Canvas Level 1</span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] mt-1.5 leading-relaxed">
              Tes menulis {EXAM_IDS.length} huruf Hiragana & Katakana tanpa panduan
              goresan. Minimal nilai 60% untuk membuka Level 2.
            </p>
            <div className="mt-4">
              <ActionButton
                onClick={startExam}
                disabled={!readyForExam}
                variant={state.progress.level1Completed ? "outline" : "primary"}
              >
                {state.progress.level1Completed
                  ? `Ulangi Ujian (Terbaik: ${state.progress.level1BestScore}%)`
                  : readyForExam
                  ? "Mulai Ujian Tulis Canvas"
                  : `Selesaikan minimal 5 huruf (${masteredCount}/5)`}
              </ActionButton>
            </div>
          </section>
        </main>
      </MobileFrame>
    );
  }

  if (finishedSummary) {
    return (
      <MobileFrame>
        <div className="flex-1 px-5 py-10 flex flex-col justify-between text-center">
          <div className="my-auto">
            <div
              className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-5 ${
                finishedSummary.passed
                  ? "bg-[var(--success-bg)] text-[var(--success)]"
                  : "bg-[var(--error-bg)] text-[var(--error)]"
              }`}
            >
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
              {finishedSummary.isExam
                ? finishedSummary.passed
                  ? "Lulus Ujian Level 1!"
                  : "Belum Lulus Ujian"
                : "Misi Selesai!"}
            </h2>

            <p className="text-[15px] text-[var(--text-muted)] mt-2 leading-relaxed">
              {finishedSummary.isExam
                ? finishedSummary.passed
                  ? `Skor tulisan canvas kamu ${finishedSummary.scorePercent}%. Level 2 (Lancar Membaca) sekarang terbuka.`
                  : `Skor kamu ${finishedSummary.scorePercent}% (minimal 60%). Perhatikan urutan & arah goresan lalu coba lagi.`
                : "Huruf pada baris ini sudah tersimpan sebagai dikuasai."}
            </p>
          </div>

          <div className="space-y-3">
            {finishedSummary.isExam && finishedSummary.passed ? (
              <Link href="/level-2" className="block">
                <ActionButton>Lanjut ke Level 2</ActionButton>
              </Link>
            ) : null}
            <ActionButton
              variant={finishedSummary.isExam && finishedSummary.passed ? "secondary" : "primary"}
              onClick={resetToMenu}
            >
              Kembali ke Menu Level 1
            </ActionButton>
          </div>
        </div>
      </MobileFrame>
    );
  }

  if (mode.kind === "sound" && !finishedSummary) {
    const soundMod =
      KANA_SOUND_MODULES.find((m) => m.id === mode.moduleId) ?? KANA_SOUND_MODULES[0];
    const totalSteps = 1 + soundMod.quizzes.length;
    const currentStep = soundStep === "learn" ? 1 : 2 + soundQuizIdx;
    const quiz = soundMod.quizzes[soundQuizIdx] ?? soundMod.quizzes[0];
    const selectedOptObj = quiz.options.find((o) => o.id === soundSelectedOpt);
    const isLastQuiz = soundQuizIdx + 1 >= soundMod.quizzes.length;

    return (
      <FocusShell
        onCloseClick={resetToMenu}
        progressPercent={(currentStep / totalSteps) * 100}
        counterLabel={`${currentStep}/${totalSteps}`}
        centerStage={
          soundStep === "learn" ? (
            <div className="space-y-4">
              <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2.5">
                <span className="inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                  {soundMod.badge}
                </span>
                <h2 className="text-[17px] font-bold text-[var(--text-primary)]">
                  {soundMod.title}
                </h2>
                <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                  {soundMod.summaryId}
                </p>
                <div className="p-3 rounded-[10px] bg-[var(--bg-surface)] text-[12px] font-medium text-[var(--text-primary)] leading-relaxed">
                  {soundMod.ruleTip}
                </div>
              </div>

              <div className="space-y-2">
                {soundMod.pairs.map((pair, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() =>
                      speakText(pair.derived.split(" ")[0].replace(/・/g, "、"), {
                        lang: "ja-JP",
                        rate: 0.9,
                      })
                    }
                    className="w-full p-3.5 rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] flex items-center justify-between gap-3 text-left cursor-pointer transition-colors"
                  >
                    <div>
                      {pair.base ? (
                        <div className="font-jp text-[12px] text-[var(--text-muted)]">
                          {pair.base} →
                        </div>
                      ) : null}
                      <div className="font-jp text-[17px] font-bold text-[var(--text-primary)]">
                        {pair.derived}
                      </div>
                      <div className="text-[12px] text-[var(--accent)] font-medium mt-0.5">
                        {pair.romaji}
                      </div>
                      {pair.note ? (
                        <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                          {pair.note}
                        </div>
                      ) : null}
                    </div>
                    <Volume2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                  </button>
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
                  <div className="font-jp text-[30px] font-bold text-[var(--text-primary)]">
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
                  const isSelected = soundSelectedOpt === opt.id;
                  let style =
                    "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
                  if (soundSubmitted) {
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
                      disabled={soundSubmitted}
                      onClick={() => setSoundSelectedOpt(opt.id)}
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
          soundStep === "learn" ? (
            <ActionButton onClick={() => setSoundStep("quiz")}>
              Uji Pemahaman Bunyi ({soundMod.quizzes.length} Soal)
            </ActionButton>
          ) : (
            <div className="space-y-3">
              {soundSubmitted && selectedOptObj ? (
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

              {!soundSubmitted ? (
                <ActionButton
                  disabled={!soundSelectedOpt}
                  onClick={() => {
                    setSoundSubmitted(true);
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
                      markKanaSoundCompleted(soundMod.id);
                      setFinishedSummary({ isExam: false, scorePercent: 100, passed: true });
                    }}
                  >
                    Selesai Modul Ini
                  </ActionButton>
                ) : (
                  <ActionButton
                    onClick={() => {
                      setSoundQuizIdx((q) => q + 1);
                      setSoundSelectedOpt(null);
                      setSoundSubmitted(false);
                    }}
                  >
                    Soal Berikutnya ({soundQuizIdx + 2}/{soundMod.quizzes.length})
                  </ActionButton>
                )
              ) : (
                <ActionButton
                  variant="secondary"
                  onClick={() => {
                    setSoundSelectedOpt(null);
                    setSoundSubmitted(false);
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

  const currentKana = activeItems[index];
  const isExam = mode.kind === "exam";
  const progressPercent = ((index + (checkResult ? 1 : 0)) / activeItems.length) * 100;

  const handleCheck = () => {
    const result = validateKanaStrokes(strokes, currentKana.strokes, false);
    setCheckResult(result);
    if (result.passed) {
      if (!isExam) {
        markKanaMastered(currentKana.id);
      } else {
        setExamScoreCount((c) => c + 1);
      }
      speakText(currentKana.char, { lang: "ja-JP", rate: 0.9 });
    }
  };

  const handleNext = () => {
    if (index + 1 < activeItems.length) {
      setIndex(index + 1);
      setStrokes([]);
      setCheckResult(null);
      setResetSignal((s) => s + 1);
      return;
    }

    if (isExam) {
      const scorePercent = Math.round((examScoreCount / activeItems.length) * 100);
      const passed = scorePercent >= 60;
      if (passed) {
        passLevel1Exam(scorePercent);
      }
      setFinishedSummary({ isExam: true, scorePercent, passed });
    } else {
      setFinishedSummary({ isExam: false, scorePercent: 100, passed: true });
    }
  };

  return (
    <FocusShell
      onCloseClick={resetToMenu}
      progressPercent={progressPercent}
      counterLabel={`${index + 1}/${activeItems.length}`}
      centerStage={
        <div className="flex flex-col items-center">
          {/* Prompt Area */}
          <div className="text-center mb-4">
            {!isExam ? (
              <div className="flex items-center justify-center gap-3">
                <span className="font-jp text-[56px] leading-none font-bold text-[var(--text-primary)]">
                  {currentKana.char}
                </span>
                <div className="text-left">
                  <div className="text-[20px] font-bold text-[var(--accent)]">
                    “{currentKana.romaji}”
                  </div>
                  <button
                    type="button"
                    onClick={() => speakText(currentKana.char, { lang: "ja-JP", rate: 0.9 })}
                    className="mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Dengar bunyi</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                  Ujian Tulis {currentKana.script === "hiragana" ? "Hiragana" : "Katakana"}
                </div>
                <div className="text-[28px] font-bold text-[var(--text-primary)] mt-1">
                  Tuliskan bunyi “{currentKana.romaji}”
                </div>
                <button
                  type="button"
                  onClick={() => speakText(currentKana.char, { lang: "ja-JP", rate: 0.9 })}
                  className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-[var(--bg-surface)] text-[13px] font-medium text-[var(--text-primary)] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Putar Suara Soal</span>
                </button>
              </div>
            )}
          </div>

          {/* Focal Object: Genkouyoushi Canvas */}
          <KanaCanvas
            key={`${currentKana.id}-${isExam ? "exam" : "practice"}-${resetSignal}`}
            strokesGuide={currentKana.strokes}
            showGuideDefault={!isExam}
            allowHint={!isExam}
            onStrokesChange={(next) => {
              setStrokes(next);
              if (checkResult && !checkResult.passed) {
                setCheckResult(null);
              }
            }}
          />

          {!isExam ? (
            <p className="text-[12px] text-[var(--text-muted)] text-center mt-3 max-w-[300px]">
              {currentKana.mnemonic}
            </p>
          ) : null}
        </div>
      }
      thumbZone={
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
              {isExam && !checkResult.passed ? (
                <span className="block mt-1 font-jp text-[14px]">
                  Huruf yang benar: {currentKana.char} ({currentKana.strokes.length} goresan)
                </span>
              ) : null}
            </div>
          ) : null}

          {!checkResult ? (
            <ActionButton onClick={handleCheck} disabled={strokes.length === 0}>
              Periksa Tulisan
            </ActionButton>
          ) : checkResult.passed || isExam ? (
            <ActionButton
              variant={checkResult.passed ? "success" : "primary"}
              onClick={handleNext}
            >
              {index + 1 < activeItems.length ? "Lanjut Huruf Berikutnya" : "Lihat Hasil"}
            </ActionButton>
          ) : (
            <ActionButton
              variant="secondary"
              onClick={() => {
                setStrokes([]);
                setCheckResult(null);
                setResetSignal((s) => s + 1);
              }}
            >
              Coba Tulis Ulang
            </ActionButton>
          )}
        </div>
      }
    />
  );
}
