"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Clock, Volume2, XCircle } from "lucide-react";
import { JLPT_N5_QUESTIONS, JLPT_N5_SECTIONS } from "@/data/jlpt-n5-exam";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton, JapaneseText } from "@/components/ui/Primitives";
import { speakText, stopAllAudio } from "@/lib/audio";
import { JlptSectionId } from "@/types/learning";

type ExamPhase = "briefing" | "active" | "report";
type ExamMode = "quick" | "full";

function pickRandomPerSection(questions: typeof JLPT_N5_QUESTIONS, perSectionLimit: number) {
  const result: typeof JLPT_N5_QUESTIONS = [];
  for (const sec of JLPT_N5_SECTIONS) {
    const pool = questions.filter((q) => q.section === sec.id);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    result.push(...shuffled.slice(0, perSectionLimit));
  }
  return result;
}

function formatTimer(sec: number): string {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function JlptN5ExamPage() {
  const { hydrated, recordJlptN5Result, recordMistakes, resolveMistake } = useApp();
  const [phase, setPhase] = useState<ExamPhase>("briefing");
  const [examMode, setExamMode] = useState<ExamMode>("quick");
  const [activeQuestions, setActiveQuestions] = useState<typeof JLPT_N5_QUESTIONS>(() =>
    JLPT_N5_QUESTIONS.slice(0, 24)
  );
  const [sectionIdx, setSectionIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(JLPT_N5_SECTIONS[0].durationSeconds);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [audioPlayedMap, setAudioPlayedMap] = useState<Record<string, boolean>>({});
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const activeSection = JLPT_N5_SECTIONS[sectionIdx];
  const sectionQuestions = useMemo(
    () => activeQuestions.filter((q) => q.section === activeSection.id),
    [activeQuestions, activeSection.id]
  );
  const currentQuestion = sectionQuestions[questionIdx];

  const finishExam = useCallback(
    (finalAnswers: Record<string, string>) => {
      stopAllAudio();
      const totalCorrect = activeQuestions.filter((q) => {
        const chosen = finalAnswers[q.id];
        return q.options.some((o) => o.id === chosen && o.isCorrect);
      }).length;
      const overallPct = Math.round((totalCorrect / activeQuestions.length) * 100);

      const allSectionsAboveMin = JLPT_N5_SECTIONS.every((sec) => {
        const qs = activeQuestions.filter((q) => q.section === sec.id);
        if (qs.length === 0) return true;
        const right = qs.filter((q) => {
          const chosen = finalAnswers[q.id];
          return q.options.some((o) => o.id === chosen && o.isCorrect);
        }).length;
        return right / qs.length >= 0.25;
      });

      const passed = overallPct >= 60 && allSectionsAboveMin;
      const wrongIds: string[] = [];
      for (const q of activeQuestions) {
        const chosen = finalAnswers[q.id];
        const isRight = q.options.some((o) => o.id === chosen && o.isCorrect);
        if (isRight) {
          resolveMistake(q.id);
        } else {
          wrongIds.push(q.id);
        }
      }
      if (wrongIds.length > 0) {
        recordMistakes(wrongIds);
      }
      recordJlptN5Result(overallPct, passed);
      setPhase("report");
    },
    [activeQuestions, recordJlptN5Result, recordMistakes, resolveMistake]
  );

  const advanceSectionOrFinish = useCallback(
    (currentAnswers: Record<string, string>) => {
      stopAllAudio();
      if (sectionIdx + 1 < JLPT_N5_SECTIONS.length) {
        const nextSecIdx = sectionIdx + 1;
        setSectionIdx(nextSecIdx);
        setQuestionIdx(0);
        setSecondsLeft(JLPT_N5_SECTIONS[nextSecIdx].durationSeconds);
      } else {
        finishExam(currentAnswers);
      }
    },
    [sectionIdx, finishExam]
  );

  // Countdown timer per section
  useEffect(() => {
    if (phase !== "active") return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          return 0;
        }
        return prev - 1;
      });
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
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Simulasi N5...</p>
        </div>
      </MobileFrame>
    );
  }

  const startExam = (chosenMode: ExamMode = examMode) => {
    const selectedQuestions =
      chosenMode === "full"
        ? JLPT_N5_QUESTIONS
        : pickRandomPerSection(JLPT_N5_QUESTIONS, 8); // 8 x 3 sessions = 24 randomized questions
    setExamMode(chosenMode);
    setActiveQuestions(selectedQuestions);
    setSectionIdx(0);
    setQuestionIdx(0);
    setSecondsLeft(
      chosenMode === "full"
        ? JLPT_N5_SECTIONS[0].durationSeconds
        : Math.round(JLPT_N5_SECTIONS[0].durationSeconds / 2)
    );
    setAnswers({});
    setAudioPlayedMap({});
    setPhase("active");
  };

  if (phase === "briefing") {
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
              Simulasi Ujian JLPT N5
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              3 Sesi Resmi · Bank {JLPT_N5_QUESTIONS.length} Soal
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setExamMode("quick")}
                className={`p-3 rounded-[12px] border text-left cursor-pointer ${
                  examMode === "quick"
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                <div className="text-[13px] font-bold">Paket Acak (24 Soal)</div>
                <div className="text-[11px] opacity-80 mt-0.5">Soal diacak tiap sesi</div>
              </button>
              <button
                type="button"
                onClick={() => setExamMode("full")}
                className={`p-3 rounded-[12px] border text-left cursor-pointer ${
                  examMode === "full"
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                <div className="text-[13px] font-bold">Simulasi Penuh (48 Soal)</div>
                <div className="text-[11px] opacity-80 mt-0.5">Seluruh bank soal N5</div>
              </button>
            </div>

            <div className="space-y-2.5">
              {JLPT_N5_SECTIONS.map((sec) => (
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
                  <div className="inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--accent)] shrink-0">
                    <Clock className="w-4 h-4" />
                    <span>{Math.round(sec.durationSeconds / 60)}m</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 rounded-[14px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[13px] text-[var(--text-muted)] leading-relaxed">
              <strong className="text-[var(--text-primary)] block mb-1">
                Aturan Simulasi:
              </strong>
              Setiap sesi memiliki batas waktu masing-masing. Khusus sesi{" "}
              <strong className="text-[var(--text-primary)]">Choukai</strong>, audio soal
              hanya bisa diputar <strong>1x</strong> seperti ujian JLPT asli.
            </div>
          </div>

          <div className="pt-6">
            <ActionButton onClick={() => startExam(examMode)}>
              Mulai Simulasi JLPT N5 ({examMode === "full" ? "48" : "24"} Soal)
            </ActionButton>
          </div>
        </main>
      </MobileFrame>
    );
  }

  if (phase === "report") {
    const sectionReports = JLPT_N5_SECTIONS.map((sec) => {
      const qs = activeQuestions.filter((q) => q.section === sec.id);
      const correct = qs.filter((q) => {
        const chosen = answers[q.id];
        return q.options.some((o) => o.id === chosen && o.isCorrect);
      }).length;
      const pct = qs.length > 0 ? Math.round((correct / qs.length) * 100) : 100;
      return { ...sec, correct, total: qs.length, pct };
    });

    const totalCorrect = sectionReports.reduce((acc, s) => acc + s.correct, 0);
    const overallPct = Math.round((totalCorrect / activeQuestions.length) * 100);
    const passed = overallPct >= 60 && sectionReports.every((s) => s.pct >= 25);

    const weakest = [...sectionReports].sort((a, b) => a.pct - b.pct)[0];
    const adviceMap: Record<JlptSectionId, { text: string; href: string; cta: string }> = {
      mojigoi: {
        text: "Skor terendah ada di Mojigoi. Perkuat hafalan radikal Kanji dan Flashcard SRS.",
        href: "/n5/kanji",
        cta: "Latih Kanji N5",
      },
      bunpou_dokkai: {
        text: "Skor terendah ada di Bunpou & Dokkai. Ulangi pola partikel dan kalimat sopan.",
        href: "/n5/grammar",
        cta: "Ulangi Bunpou N5",
      },
      choukai: {
        text: "Skor terendah ada di Choukai (Mendengar). Latih telinga lewat Video Shadowing.",
        href: "/watch",
        cta: "Buka Video Shadowing",
      },
    };
    const recommendation = adviceMap[weakest.id];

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
                {passed ? "Lulus Simulasi JLPT N5!" : "Belum Lulus Simulasi N5"}
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] mt-1">
                Skor Total: <strong className="text-[var(--text-primary)]">{overallPct}%</strong>{" "}
                ({totalCorrect}/{activeQuestions.length} benar)
              </p>
            </div>

            {/* Section Breakdown */}
            <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3.5">
              <div className="text-[13px] font-bold text-[var(--text-primary)]">
                Evaluasi Per Sesi
              </div>
              {sectionReports.map((rep) => (
                <div key={rep.id} className="space-y-1">
                  <div className="flex justify-between text-[13px]">
                    <span className="font-medium text-[var(--text-primary)]">
                      {rep.title}
                    </span>
                    <span className="font-semibold text-[var(--text-muted)]">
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

            {/* Weakness Recommendation */}
            <div className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <div className="text-[13px] font-bold text-[var(--text-primary)]">
                Rekomendasi Perbaikan
              </div>
              <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                {passed && weakest.pct >= 75
                  ? "Semua sesi sudah sangat baik! Kamu siap melanjutkan materi N4."
                  : recommendation.text}
              </p>
              <Link href={recommendation.href} className="block">
                <ActionButton variant="secondary">{recommendation.cta}</ActionButton>
              </Link>
            </div>
          </div>

          <div className="pt-5 space-y-2.5">
            <ActionButton onClick={() => startExam(examMode)}>Ulangi Simulasi N5</ActionButton>
            <Link href="/n5" className="block">
              <ActionButton variant="ghost">Kembali ke Tier N5</ActionButton>
            </Link>
          </div>
        </div>
      </MobileFrame>
    );
  }

  // ACTIVE EXAM
  const selectedOpt = answers[currentQuestion.id] ?? null;
  const audioAlreadyPlayed = Boolean(audioPlayedMap[currentQuestion.id]);
  const totalQuestionsDone =
    JLPT_N5_SECTIONS.slice(0, sectionIdx).reduce(
      (sum, s) => sum + activeQuestions.filter((q) => q.section === s.id).length,
      0
    ) +
    questionIdx +
    1;

  const handlePlayChoukai = () => {
    if (!currentQuestion.audioText || audioAlreadyPlayed || isAudioPlaying) return;
    setAudioPlayedMap((prev) => ({ ...prev, [currentQuestion.id]: true }));
    speakText(currentQuestion.audioText, {
      lang: "ja-JP",
      rate: 0.95,
      onStart: () => setIsAudioPlaying(true),
      onEnd: () => setIsAudioPlaying(false),
    });
  };

  const handleNext = () => {
    stopAllAudio();
    setIsAudioPlaying(false);
    if (questionIdx + 1 < sectionQuestions.length) {
      setQuestionIdx(questionIdx + 1);
    } else {
      advanceSectionOrFinish(answers);
    }
  };

  return (
    <FocusShell
      onCloseClick={() => {
        stopAllAudio();
        setPhase("briefing");
      }}
      progressPercent={(totalQuestionsDone / activeQuestions.length) * 100}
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
            {currentQuestion.promptSegments ? (
              <JapaneseText
                segments={currentQuestion.promptSegments}
                showFurigana={false}
                className="text-[22px] font-bold block"
              />
            ) : null}

            {currentQuestion.audioText ? (
              <div className="pt-1">
                <button
                  type="button"
                  disabled={audioAlreadyPlayed || isAudioPlaying}
                  onClick={handlePlayChoukai}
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
              </div>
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
                  className={`w-full min-h-[48px] px-4 py-2.5 rounded-[12px] border text-left text-[15px] font-medium transition-colors cursor-pointer ${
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
        <ActionButton onClick={handleNext} disabled={!selectedOpt}>
          {questionIdx + 1 < sectionQuestions.length
            ? "Soal Berikutnya"
            : sectionIdx + 1 < JLPT_N5_SECTIONS.length
            ? "Lanjut ke Sesi Berikutnya"
            : "Selesaikan Ujian & Lihat Evaluasi"}
        </ActionButton>
      }
    />
  );
}
