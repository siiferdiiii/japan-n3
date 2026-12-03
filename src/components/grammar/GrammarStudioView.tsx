"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  FlaskConical,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { GrammarN5Lesson, GrammarQuizItem, GrammarScrambleItem } from "@/types/learning";
import { CONJUGATION_DRILLS, CONJUGATION_WORDS } from "@/data/conjugation";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton, AudioControls, JapaneseText } from "@/components/ui/Primitives";
import { speakText } from "@/lib/audio";

type StudioMode = "menu" | "lesson" | "conjugation" | "drill" | "interleaved";
type LessonStep = "hook" | "examples" | "quiz" | "scramble";

type InterleavedItem =
  | { kind: "quiz"; pattern: string; quiz: GrammarQuizItem }
  | { kind: "scramble"; pattern: string; scramble: GrammarScrambleItem };

function deterministicShuffle<T>(arr: T[], seedStr: string): T[] {
  const seed = seedStr.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 13);
  return arr
    .map((item, idx) => ({ item, key: ((idx + 1) * (seed + 17)) % 101 }))
    .sort((a, b) => a.key - b.key)
    .map((x) => x.item);
}

interface GrammarStudioViewProps {
  title: string;
  backHref: string;
  lessons: GrammarN5Lesson[];
  completedIds: string[];
  onMarkCompleted: (lessonId: string) => void;
}

export function GrammarStudioView({
  title,
  backHref,
  lessons,
  completedIds,
  onMarkCompleted,
}: GrammarStudioViewProps) {
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  const [mode, setMode] = useState<StudioMode>("menu");
  const [activeLessonId, setActiveLessonId] = useState<string | null>(null);
  const [lessonStep, setLessonStep] = useState<LessonStep>("hook");
  const [showFurigana, setShowFurigana] = useState(true);
  const [revealedExamples, setRevealedExamples] = useState<Record<number, boolean>>({});
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  // Scramble state
  const [pickedTokenIndices, setPickedTokenIndices] = useState<number[]>([]);
  const [scrambleSubmitted, setScrambleSubmitted] = useState(false);

  // Conjugation Builder state
  const [conjWordIdx, setConjWordIdx] = useState(0);
  const [conjFormIdx, setConjFormIdx] = useState(1); // default ます

  // Speed Drill state
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillSelected, setDrillSelected] = useState<string | null>(null);
  const [drillSubmitted, setDrillSubmitted] = useState(false);
  const [drillCorrect, setDrillCorrect] = useState(0);
  const [drillDone, setDrillDone] = useState(false);

  // Interleaved Mixed Review state
  const [interleavedIdx, setInterleavedIdx] = useState(0);
  const [interleavedCorrect, setInterleavedCorrect] = useState(0);
  const [interleavedDone, setInterleavedDone] = useState(false);
  const [interleavedRound, setInterleavedRound] = useState(0);

  const interleavedDeck = useMemo<InterleavedItem[]>(() => {
    const items: InterleavedItem[] = [];
    for (const l of lessons) {
      if (l.quizzes[0]) {
        items.push({ kind: "quiz", pattern: l.pattern, quiz: l.quizzes[0] });
      }
      if (l.scramble) {
        items.push({ kind: "scramble", pattern: l.pattern, scramble: l.scramble });
      }
      if (l.quizzes[1]) {
        items.push({ kind: "quiz", pattern: l.pattern, quiz: l.quizzes[1] });
      }
    }
    return deterministicShuffle(items, `mix-${lessons.length}-${interleavedRound}`).slice(0, 10);
  }, [lessons, interleavedRound]);

  const startLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setLessonStep("hook");
    setRevealedExamples({});
    setQuizIdx(0);
    setSelectedOpt(null);
    setSubmitted(false);
    setPickedTokenIndices([]);
    setScrambleSubmitted(false);
    setMode("lesson");
  };

  const startDrill = () => {
    setDrillIdx(0);
    setDrillSelected(null);
    setDrillSubmitted(false);
    setDrillCorrect(0);
    setDrillDone(false);
    setMode("drill");
  };

  const startInterleaved = () => {
    setInterleavedRound((r) => r + 1);
    setInterleavedIdx(0);
    setSelectedOpt(null);
    setSubmitted(false);
    setPickedTokenIndices([]);
    setScrambleSubmitted(false);
    setInterleavedCorrect(0);
    setInterleavedDone(false);
    setMode("interleaved");
  };

  // MENU MODE
  if (mode === "menu") {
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
              {completedSet.size}/{lessons.length} pola selesai · Micro-Step &amp; Susun Kalimat
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-5">
          {/* Quick Interactive Practice Cards */}
          <section className="grid grid-cols-1 gap-3">
            <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[14px] font-bold text-[var(--text-primary)]">
                    Lab Konjugasi &amp; Speed Drill
                  </div>
                  <p className="text-[12px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                    Ketuk tab bentuk kata kerja &amp; kata sifat untuk melihat perubahan akhiran
                    secara visual, lalu uji kecepatanmu.
                  </p>
                </div>
                <FlaskConical className="w-5 h-5 text-[var(--accent)] shrink-0" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <ActionButton variant="secondary" onClick={() => setMode("conjugation")}>
                  Lab Konjugasi
                </ActionButton>
                <ActionButton variant="outline" onClick={startDrill}>
                  Speed Drill (8)
                </ActionButton>
              </div>
            </div>

            <div className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-[14px] font-bold text-[var(--text-primary)]">
                    Latihan Campuran (Interleaved Review)
                  </div>
                  <p className="text-[12px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                    Soal pilihan ganda &amp; Susun Kalimat ★ diacak dari semua pola agar otak tidak
                    autopilot.
                  </p>
                </div>
                <Shuffle className="w-5 h-5 text-[var(--accent)] shrink-0" />
              </div>
              <ActionButton onClick={startInterleaved}>
                Mulai Latihan Campuran ({interleavedDeck.length} Soal)
              </ActionButton>
            </div>
          </section>

          {/* Lesson List */}
          <section className="space-y-3">
            <h2 className="text-[14px] font-semibold text-[var(--text-muted)]">
              Pola Kalimat &amp; Partikel ({lessons.length} Pelajaran)
            </h2>
            {lessons.map((lesson) => {
              const done = completedSet.has(lesson.id);
              return (
                <button
                  key={lesson.id}
                  type="button"
                  onClick={() => startLesson(lesson.id)}
                  className="w-full p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-left flex items-center justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div>
                    <div className="font-jp text-[17px] font-bold text-[var(--accent)]">
                      {lesson.pattern}
                    </div>
                    <div className="text-[14px] font-semibold text-[var(--text-primary)] mt-0.5">
                      {lesson.titleId}
                    </div>
                    <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                      {lesson.quizzes.length} kuis pola
                      {lesson.scramble ? " · Susun Kalimat ★" : ""}
                      {lesson.compareNote ? " · Perbandingan" : ""}
                    </div>
                  </div>
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                  ) : null}
                </button>
              );
            })}
          </section>
        </main>
      </MobileFrame>
    );
  }

  // CONJUGATION LAB MODE (Interactive Tap-to-Transform)
  if (mode === "conjugation") {
    const word = CONJUGATION_WORDS[conjWordIdx] ?? CONJUGATION_WORDS[0];
    const form = word.forms[conjFormIdx] ?? word.forms[0];

    return (
      <FocusShell
        onCloseClick={() => setMode("menu")}
        progressPercent={((conjWordIdx + 1) / CONJUGATION_WORDS.length) * 100}
        counterLabel={`${conjWordIdx + 1}/${CONJUGATION_WORDS.length}`}
        centerStage={
          <div className="space-y-4">
            <div className="flex flex-wrap gap-1.5 justify-center">
              {CONJUGATION_WORDS.map((w, idx) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setConjWordIdx(idx)}
                  className={`h-8 px-3 rounded-full text-[12px] font-semibold border cursor-pointer ${
                    conjWordIdx === idx
                      ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                      : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                  }`}
                >
                  <span className="font-jp">{w.baseWord}</span>
                </button>
              ))}
            </div>

            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-3">
              <div className="text-[12px] font-semibold text-[var(--text-muted)]">
                {word.groupLabel} · {word.meaningId}
              </div>

              <div className="font-jp text-[44px] font-bold leading-tight">
                <span className="text-[var(--text-primary)]">{form.stem}</span>
                <span className="text-[var(--accent)] underline decoration-2 underline-offset-4">
                  {form.changedSuffix}
                </span>
              </div>

              <div className="text-[15px] font-semibold text-[var(--text-primary)]">
                {form.reading} — {form.meaningId}
              </div>

              <div className="flex justify-center">
                <AudioControls
                  japaneseText={`${form.stem}${form.changedSuffix}`}
                  compact
                />
              </div>

              <div className="p-3 rounded-[10px] bg-[var(--bg-surface)] text-[13px] text-[var(--text-muted)] text-left leading-relaxed">
                <strong className="text-[var(--text-primary)]">Pola: </strong>
                {form.ruleNote}
              </div>
            </div>

            {/* Tap-to-Transform Form Tabs */}
            <div className="grid grid-cols-3 gap-2">
              {word.forms.map((f, idx) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => {
                    setConjFormIdx(idx);
                    speakText(`${f.stem}${f.changedSuffix}`, { lang: "ja-JP", rate: 0.9 });
                  }}
                  className={`min-h-[48px] px-2 py-2 rounded-[12px] border text-[13px] font-semibold cursor-pointer transition-colors ${
                    conjFormIdx === idx
                      ? "bg-[var(--accent)] border-[var(--accent)] text-white"
                      : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
        }
        thumbZone={
          <div className="grid grid-cols-2 gap-2.5">
            <ActionButton variant="secondary" onClick={startDrill}>
              Uji Speed Drill
            </ActionButton>
            <ActionButton
              onClick={() =>
                setConjWordIdx((i) => (i + 1 < CONJUGATION_WORDS.length ? i + 1 : 0))
              }
            >
              Kata Berikutnya
            </ActionButton>
          </div>
        }
      />
    );
  }

  // CONJUGATION SPEED DRILL MODE
  if (mode === "drill") {
    if (drillDone) {
      const pct = Math.round((drillCorrect / CONJUGATION_DRILLS.length) * 100);
      return (
        <MobileFrame>
          <div className="flex-1 px-5 py-10 flex flex-col justify-between text-center">
            <div className="my-auto">
              <div className="w-16 h-16 mx-auto rounded-full bg-[var(--success-bg)] text-[var(--success)] flex items-center justify-center mb-5">
                <Sparkles className="w-8 h-8" />
              </div>
              <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
                Speed Drill Selesai!
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] mt-2">
                Skor konjugasi kamu: {drillCorrect}/{CONJUGATION_DRILLS.length} ({pct}%).
              </p>
            </div>
            <div className="space-y-3">
              <ActionButton onClick={startDrill}>Ulangi Speed Drill</ActionButton>
              <ActionButton variant="secondary" onClick={() => setMode("menu")}>
                Kembali ke Daftar Pola
              </ActionButton>
            </div>
          </div>
        </MobileFrame>
      );
    }

    const drillQ = CONJUGATION_DRILLS[drillIdx];
    const chosenDrill = drillQ.options.find((o) => o.id === drillSelected);
    const isLastDrill = drillIdx + 1 >= CONJUGATION_DRILLS.length;

    return (
      <FocusShell
        onCloseClick={() => setMode("menu")}
        progressPercent={((drillIdx + (drillSubmitted ? 1 : 0)) / CONJUGATION_DRILLS.length) * 100}
        counterLabel={`${drillIdx + 1}/${CONJUGATION_DRILLS.length}`}
        centerStage={
          <div className="space-y-4">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-2.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                {drillQ.targetFormLabel}
              </span>
              <div className="font-jp text-[28px] font-bold text-[var(--text-primary)]">
                {drillQ.baseJp}
              </div>
              <div className="text-[12px] text-[var(--text-muted)]">
                {drillQ.reading} · {drillQ.meaningId}
              </div>
              <p className="text-[14px] text-[var(--text-primary)] font-medium pt-1">
                {drillQ.promptId}
              </p>
            </div>

            <div className="space-y-2.5">
              {drillQ.options.map((opt) => {
                const isSelected = drillSelected === opt.id;
                let style =
                  "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
                if (drillSubmitted) {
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
                    disabled={drillSubmitted}
                    onClick={() => setDrillSelected(opt.id)}
                    className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left font-jp text-[16px] font-semibold cursor-pointer transition-colors ${style}`}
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
            {drillSubmitted && chosenDrill ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  chosenDrill.isCorrect
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {chosenDrill.explanation}
              </div>
            ) : null}

            {!drillSubmitted ? (
              <ActionButton
                disabled={!drillSelected}
                onClick={() => {
                  setDrillSubmitted(true);
                  if (chosenDrill?.isCorrect) {
                    setDrillCorrect((c) => c + 1);
                    speakText(chosenDrill.label, { lang: "ja-JP", rate: 0.95 });
                  }
                }}
              >
                Cek Konjugasi
              </ActionButton>
            ) : (
              <ActionButton
                variant={chosenDrill?.isCorrect ? "success" : "primary"}
                onClick={() => {
                  if (isLastDrill) {
                    setDrillDone(true);
                  } else {
                    setDrillIdx((i) => i + 1);
                    setDrillSelected(null);
                    setDrillSubmitted(false);
                  }
                }}
              >
                {isLastDrill ? "Lihat Skor Drill" : "Soal Berikutnya"}
              </ActionButton>
            )}
          </div>
        }
      />
    );
  }

  // INTERLEAVED MIXED REVIEW MODE
  if (mode === "interleaved") {
    if (interleavedDone || interleavedDeck.length === 0) {
      const pct =
        interleavedDeck.length > 0
          ? Math.round((interleavedCorrect / interleavedDeck.length) * 100)
          : 0;
      return (
        <MobileFrame>
          <div className="flex-1 px-5 py-10 flex flex-col justify-between text-center">
            <div className="my-auto">
              <div className="w-16 h-16 mx-auto rounded-full bg-[var(--success-bg)] text-[var(--success)] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
                Latihan Campuran Selesai!
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] mt-2">
                Skor kamu: {interleavedCorrect}/{interleavedDeck.length} ({pct}%). Latihan acak
                membantu membedakan pola dengan cepat saat ujian.
              </p>
            </div>
            <div className="space-y-3">
              <ActionButton onClick={startInterleaved}>Acak Paket Campuran Baru</ActionButton>
              <ActionButton variant="secondary" onClick={() => setMode("menu")}>
                Kembali ke Daftar Pola
              </ActionButton>
            </div>
          </div>
        </MobileFrame>
      );
    }

    const currentItem = interleavedDeck[interleavedIdx];
    const isLastMix = interleavedIdx + 1 >= interleavedDeck.length;

    if (currentItem.kind === "quiz") {
      const q = currentItem.quiz;
      const chosenObj = q.options.find((o) => o.id === selectedOpt);
      return (
        <FocusShell
          onCloseClick={() => setMode("menu")}
          progressPercent={((interleavedIdx + (submitted ? 1 : 0)) / interleavedDeck.length) * 100}
          counterLabel={`${interleavedIdx + 1}/${interleavedDeck.length}`}
          centerStage={
            <div className="space-y-4">
              <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center">
                <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                  Latihan Campuran · Pilih Pola Tepat
                </div>
                <p className="text-[14px] text-[var(--text-muted)] mt-2">{q.prompt}</p>
                <div className="font-jp text-[21px] font-bold text-[var(--text-primary)] mt-4">
                  {q.beforeBlank}
                  <span className="inline-block min-w-[48px] border-b-2 border-[var(--accent)] text-[var(--accent)] px-1">
                    {chosenObj ? chosenObj.label.split(" ")[0] : "____"}
                  </span>
                  {q.afterBlank}
                </div>
              </div>

              <div className="space-y-2.5">
                {q.options.map((opt) => {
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
          }
          thumbZone={
            <div className="space-y-3">
              {submitted && chosenObj ? (
                <div
                  className={`p-3 rounded-[12px] text-[13px] font-medium ${
                    chosenObj.isCorrect
                      ? "bg-[var(--success-bg)] text-[var(--success)]"
                      : "bg-[var(--error-bg)] text-[var(--error)]"
                  }`}
                >
                  {chosenObj.explanation}
                </div>
              ) : null}

              {!submitted ? (
                <ActionButton
                  disabled={!selectedOpt}
                  onClick={() => {
                    setSubmitted(true);
                    if (chosenObj?.isCorrect) {
                      setInterleavedCorrect((c) => c + 1);
                      speakText(`${q.beforeBlank}${chosenObj.label.split(" ")[0]}${q.afterBlank}`, {
                        lang: "ja-JP",
                        rate: 0.95,
                      });
                    }
                  }}
                >
                  Cek Jawaban
                </ActionButton>
              ) : (
                <ActionButton
                  variant={chosenObj?.isCorrect ? "success" : "primary"}
                  onClick={() => {
                    if (isLastMix) {
                      setInterleavedDone(true);
                    } else {
                      setInterleavedIdx((i) => i + 1);
                      setSelectedOpt(null);
                      setSubmitted(false);
                    }
                  }}
                >
                  {isLastMix ? "Lihat Skor Campuran" : "Soal Berikutnya"}
                </ActionButton>
              )}
            </div>
          }
        />
      );
    }

    // Interleaved Scramble Item
    const scr = currentItem.scramble;
    const shuffledTokens = deterministicShuffle(
      scr.tokens.map((t, i) => ({ text: t, origIdx: i })),
      scr.promptId + interleavedRound
    );
    const assembledText = pickedTokenIndices.map((ti) => shuffledTokens[ti]?.text ?? "").join(" ");
    const targetText = scr.tokens.join(" ");
    const isScrambleCorrect =
      pickedTokenIndices.length === scr.tokens.length &&
      pickedTokenIndices.every((ti, pos) => shuffledTokens[ti]?.text === scr.tokens[pos]);

    return (
      <FocusShell
        onCloseClick={() => setMode("menu")}
        progressPercent={
          ((interleavedIdx + (scrambleSubmitted ? 1 : 0)) / interleavedDeck.length) * 100
        }
        counterLabel={`${interleavedIdx + 1}/${interleavedDeck.length}`}
        centerStage={
          <ScrambleStage
            badge="Latihan Campuran · Susun Kalimat ★"
            scramble={scr}
            shuffledTokens={shuffledTokens}
            pickedTokenIndices={pickedTokenIndices}
            submitted={scrambleSubmitted}
            onPickToken={(idx) => {
              if (scrambleSubmitted) return;
              setPickedTokenIndices((p) => (p.includes(idx) ? p : [...p, idx]));
            }}
            onRemoveSlot={(slotPos) => {
              if (scrambleSubmitted) return;
              setPickedTokenIndices((p) => p.filter((_, i) => i !== slotPos));
            }}
          />
        }
        thumbZone={
          <div className="space-y-3">
            {scrambleSubmitted ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  isScrambleCorrect
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {isScrambleCorrect
                  ? `Tepat! ${scr.explanation}`
                  : `Urutan benar: ${targetText}. ${scr.explanation}`}
              </div>
            ) : null}

            {!scrambleSubmitted ? (
              <ActionButton
                disabled={pickedTokenIndices.length < scr.tokens.length}
                onClick={() => {
                  setScrambleSubmitted(true);
                  if (isScrambleCorrect) {
                    setInterleavedCorrect((c) => c + 1);
                    speakText(assembledText.replace(/\s+/g, ""), { lang: "ja-JP", rate: 0.95 });
                  }
                }}
              >
                Periksa Susunan Kalimat
              </ActionButton>
            ) : (
              <ActionButton
                variant={isScrambleCorrect ? "success" : "primary"}
                onClick={() => {
                  if (isLastMix) {
                    setInterleavedDone(true);
                  } else {
                    setInterleavedIdx((i) => i + 1);
                    setPickedTokenIndices([]);
                    setScrambleSubmitted(false);
                  }
                }}
              >
                {isLastMix ? "Lihat Skor Campuran" : "Soal Berikutnya"}
              </ActionButton>
            )}
          </div>
        }
      />
    );
  }

  // LESSON MICRO-STEP FLOW
  const activeLesson = lessons.find((l) => l.id === activeLessonId) ?? lessons[0];
  const hasScramble = Boolean(activeLesson.scramble);
  const totalSteps = 2 + activeLesson.quizzes.length + (hasScramble ? 1 : 0);
  const currentStepNum =
    lessonStep === "hook"
      ? 1
      : lessonStep === "examples"
      ? 2
      : lessonStep === "quiz"
      ? 3 + quizIdx
      : totalSteps;

  const quiz = activeLesson.quizzes[quizIdx] ?? activeLesson.quizzes[0];
  const isLastQuiz = quizIdx + 1 >= activeLesson.quizzes.length;
  const selectedOptObj = quiz.options.find((o) => o.id === selectedOpt);

  const scr = activeLesson.scramble;
  const lessonShuffledTokens = scr
    ? deterministicShuffle(
        scr.tokens.map((t, i) => ({ text: t, origIdx: i })),
        activeLesson.id
      )
    : [];
  const lessonIsScrambleCorrect =
    scr !== undefined &&
    pickedTokenIndices.length === scr.tokens.length &&
    pickedTokenIndices.every((ti, pos) => lessonShuffledTokens[ti]?.text === scr.tokens[pos]);

  return (
    <FocusShell
      onCloseClick={() => setMode("menu")}
      progressPercent={(currentStepNum / totalSteps) * 100}
      counterLabel={`${currentStepNum}/${totalSteps}`}
      centerStage={
        lessonStep === "hook" ? (
          <div className="space-y-4">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                Langkah 1 · Pola Inti
              </span>
              <div className="font-jp text-[28px] font-bold text-[var(--accent)]">
                {activeLesson.pattern}
              </div>
              <h2 className="text-[18px] font-bold text-[var(--text-primary)]">
                {activeLesson.titleId}
              </h2>
              {activeLesson.contextHook ? (
                <div className="p-3 rounded-[12px] bg-[var(--bg-surface)] text-[13px] text-[var(--text-primary)] leading-relaxed">
                  <strong>Kapan dipakai:</strong> {activeLesson.contextHook}
                </div>
              ) : null}
              <p className="text-[14px] text-[var(--text-muted)] leading-relaxed">
                {activeLesson.summaryId}
              </p>
              <div className="p-3 rounded-[10px] bg-[var(--accent-soft)]/50 border border-[var(--accent)]/25 text-[13px] font-semibold text-[var(--text-primary)]">
                Rumus: {activeLesson.formula}
              </div>
            </div>
          </div>
        ) : lessonStep === "examples" ? (
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Langkah 2 · Contoh &amp; Perbandingan
              </span>
              <button
                type="button"
                onClick={() => setShowFurigana((v) => !v)}
                className={`h-8 px-2.5 rounded-[8px] border text-[11px] font-semibold cursor-pointer ${
                  showFurigana
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                Furigana: {showFurigana ? "On" : "Off"}
              </button>
            </div>

            {activeLesson.examples.map((ex, idx) => {
              const revealed = Boolean(revealedExamples[idx]);
              return (
                <div
                  key={idx}
                  className="p-4 rounded-[14px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2.5"
                >
                  <JapaneseText
                    segments={ex.segments}
                    showFurigana={showFurigana}
                    showColors={true}
                    className="text-[20px] font-medium block"
                  />

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <AudioControls japaneseText={ex.plainJp} compact />
                    <button
                      type="button"
                      onClick={() =>
                        setRevealedExamples((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="h-8 px-2.5 rounded-[8px] bg-[var(--bg-surface)] text-[12px] font-semibold text-[var(--accent)] cursor-pointer"
                    >
                      {revealed ? "Sembunyikan Arti" : "Lihat Arti (ID)"}
                    </button>
                  </div>

                  {revealed ? (
                    <div className="pt-2 border-t border-[var(--border-subtle)] text-[13px]">
                      <div className="text-[var(--text-muted)]">{ex.romaji}</div>
                      <div className="font-semibold text-[var(--text-primary)] mt-0.5">
                        {ex.indonesian}
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}

            {activeLesson.compareNote ? (
              <div className="p-4 rounded-[14px] bg-[var(--warning-bg)]/45 border border-[var(--warning)]/35 space-y-1.5">
                <div className="flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-wide text-[var(--warning)]">
                  <AlertCircle className="w-4 h-4" />
                  <span>
                    Jangan Tertukar dengan {activeLesson.compareNote.otherPattern}!
                  </span>
                </div>
                <p className="text-[13px] text-[var(--text-primary)] leading-relaxed">
                  {activeLesson.compareNote.differenceId}
                </p>
              </div>
            ) : null}
          </div>
        ) : lessonStep === "quiz" ? (
          <div className="space-y-5">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Latihan Pola {activeLesson.pattern}
              </div>
              <p className="text-[14px] text-[var(--text-muted)] mt-2">{quiz.prompt}</p>
              <div className="font-jp text-[21px] font-bold text-[var(--text-primary)] mt-4">
                {quiz.beforeBlank}
                <span className="inline-block min-w-[48px] border-b-2 border-[var(--accent)] text-[var(--accent)] px-1">
                  {selectedOptObj ? selectedOptObj.label.split(" ")[0] : "____"}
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
        ) : scr ? (
          <ScrambleStage
            badge={`Susun Kalimat ★ · ${activeLesson.pattern}`}
            scramble={scr}
            shuffledTokens={lessonShuffledTokens}
            pickedTokenIndices={pickedTokenIndices}
            submitted={scrambleSubmitted}
            onPickToken={(idx) => {
              if (scrambleSubmitted) return;
              setPickedTokenIndices((p) => (p.includes(idx) ? p : [...p, idx]));
            }}
            onRemoveSlot={(slotPos) => {
              if (scrambleSubmitted) return;
              setPickedTokenIndices((p) => p.filter((_, i) => i !== slotPos));
            }}
          />
        ) : null
      }
      thumbZone={
        lessonStep === "hook" ? (
          <ActionButton onClick={() => setLessonStep("examples")}>
            Lihat Contoh Kalimat &amp; Perbandingan
          </ActionButton>
        ) : lessonStep === "examples" ? (
          <ActionButton onClick={() => setLessonStep("quiz")}>
            Uji Pemahaman Pola ({activeLesson.quizzes.length} Soal)
          </ActionButton>
        ) : lessonStep === "quiz" ? (
          <div className="space-y-3">
            {submitted && selectedOptObj ? (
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

            {!submitted ? (
              <ActionButton
                disabled={!selectedOpt}
                onClick={() => {
                  setSubmitted(true);
                  if (selectedOptObj?.isCorrect) {
                    if (isLastQuiz && !hasScramble) {
                      onMarkCompleted(activeLesson.id);
                    }
                    speakText(
                      `${quiz.beforeBlank}${selectedOptObj.label.split(" ")[0]}${quiz.afterBlank}`,
                      { lang: "ja-JP", rate: 0.95 }
                    );
                  }
                }}
              >
                Cek Jawaban
              </ActionButton>
            ) : selectedOptObj?.isCorrect ? (
              isLastQuiz ? (
                hasScramble ? (
                  <ActionButton
                    onClick={() => {
                      setPickedTokenIndices([]);
                      setScrambleSubmitted(false);
                      setLessonStep("scramble");
                    }}
                  >
                    Lanjut Tantangan Susun Kalimat ★
                  </ActionButton>
                ) : (
                  <ActionButton variant="success" onClick={() => setMode("menu")}>
                    Selesai Pola Ini
                  </ActionButton>
                )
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
        ) : scr ? (
          <div className="space-y-3">
            {scrambleSubmitted ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  lessonIsScrambleCorrect
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {lessonIsScrambleCorrect
                  ? `Mantap! ${scr.explanation}`
                  : `Urutan tepat: ${scr.tokens.join(" ")}. ${scr.explanation}`}
              </div>
            ) : null}

            {!scrambleSubmitted ? (
              <ActionButton
                disabled={pickedTokenIndices.length < scr.tokens.length}
                onClick={() => {
                  setScrambleSubmitted(true);
                  if (lessonIsScrambleCorrect) {
                    onMarkCompleted(activeLesson.id);
                    speakText(scr.tokens.join(""), { lang: "ja-JP", rate: 0.95 });
                  }
                }}
              >
                Periksa Susunan Kalimat
              </ActionButton>
            ) : lessonIsScrambleCorrect ? (
              <ActionButton variant="success" onClick={() => setMode("menu")}>
                Selesai Pola Ini (Masuk FSRS)
              </ActionButton>
            ) : (
              <ActionButton
                variant="secondary"
                onClick={() => {
                  setPickedTokenIndices([]);
                  setScrambleSubmitted(false);
                }}
              >
                Susun Ulang
              </ActionButton>
            )}
          </div>
        ) : null
      }
    />
  );
}

function ScrambleStage({
  badge,
  scramble,
  shuffledTokens,
  pickedTokenIndices,
  submitted,
  onPickToken,
  onRemoveSlot,
}: {
  badge: string;
  scramble: GrammarScrambleItem;
  shuffledTokens: { text: string; origIdx: number }[];
  pickedTokenIndices: number[];
  submitted: boolean;
  onPickToken: (shuffledIdx: number) => void;
  onRemoveSlot: (slotPos: number) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
        <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--accent)]">
          {badge}
        </div>
        <p className="text-[14px] font-medium text-[var(--text-primary)]">
          {scramble.promptId}
        </p>
        <p className="text-[13px] text-[var(--text-muted)]">
          Arti: “{scramble.indonesianHint}”
        </p>

        {/* Answer Slots */}
        <div className="pt-2 flex flex-wrap gap-2">
          {scramble.tokens.map((_, slotIdx) => {
            const pickedIdx = pickedTokenIndices[slotIdx];
            const token = pickedIdx !== undefined ? shuffledTokens[pickedIdx] : null;
            const isStar = slotIdx === scramble.starIndex;

            return (
              <button
                key={slotIdx}
                type="button"
                disabled={submitted || !token}
                onClick={() => onRemoveSlot(slotIdx)}
                className={`min-h-[44px] min-w-[64px] px-3 py-1.5 rounded-[10px] border font-jp text-[16px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                  token
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : isStar
                    ? "bg-[var(--warning-bg)]/50 border-[var(--warning)] text-[var(--warning)] border-dashed"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] border-dashed"
                }`}
              >
                {token ? token.text : isStar ? "★" : `${slotIdx + 1}`}
              </button>
            );
          })}
        </div>
      </div>

      {/* Candidate Chips in Thumb Zone Reach */}
      <div className="flex flex-wrap gap-2 justify-center">
        {shuffledTokens.map((tok, sIdx) => {
          const used = pickedTokenIndices.includes(sIdx);
          return (
            <button
              key={sIdx}
              type="button"
              disabled={used || submitted}
              onClick={() => onPickToken(sIdx)}
              className={`min-h-[48px] px-4 py-2 rounded-[12px] border font-jp text-[16px] font-semibold transition-all cursor-pointer ${
                used
                  ? "opacity-30 bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                  : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] hover:border-[var(--accent)] text-[var(--text-primary)]"
              }`}
            >
              {tok.text}
            </button>
          );
        })}
      </div>
    </div>
  );
}
