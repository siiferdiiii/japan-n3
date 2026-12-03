"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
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
import { KanjiLegoView } from "@/components/kanji/KanjiLegoView";
import { GrammarStudioView } from "@/components/grammar/GrammarStudioView";
import { ActionButton, JapaneseText } from "@/components/ui/Primitives";
import { JlptQuestion, JlptSectionId } from "@/types/learning";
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
                  1. Modul Kanji {tier.toUpperCase()} (Mode LEGO + Jukugo)
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Pola radikal, bunyi Keisei, mini-game rakit blok &amp; kuis kata majemuk (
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

        {config.dokkai && config.dokkai.length > 0 ? (
          <Link href={`${config.basePath}/dokkai`} className="block">
            <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors flex items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-[12px] bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[15px] font-bold text-[var(--text-primary)]">
                    3. Bacaan Dokkai {tier.toUpperCase()} (Tap-to-Peek)
                  </div>
                  <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                    Ketuk kata untuk arti &amp; simpan ke flashcard (
                    {
                      config.dokkai.filter((d) =>
                        (state.progress.dokkaiCompletedIds ?? []).includes(d.id)
                      ).length
                    }
                    /{config.dokkai.length} bacaan).
                  </p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[var(--accent)] shrink-0" />
            </div>
          </Link>
        ) : null}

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
                  {config.dokkai?.length ? 4 : 3}. Simulasi Ujian JLPT {tier.toUpperCase()}
                </div>
                <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
                  Ujian bertimer 3 sesi ({config.examQuestions.length} soal): Mojigoi, Bunpou &amp; Dokkai, Choukai.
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

  return (
    <KanjiLegoView
      tier={tier}
      title={`Kanji ${tier.toUpperCase()} — Mode LEGO`}
      backHref={config.basePath}
      items={config.kanji}
      masteredIds={tierProg.kanjiMasteredIds}
      onMarkMastered={(kanjiId) => markTierKanjiMastered(tier, kanjiId)}
    />
  );
}

export function TierGrammarView({ tier }: { tier: UpperTierId }) {
  const { state, hydrated, markTierGrammarCompleted } = useApp();
  const config = TIER_CONFIGS[tier];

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

  return (
    <GrammarStudioView
      title={`Tata Bahasa (Bunpou ${tier.toUpperCase()})`}
      backHref={config.basePath}
      lessons={config.grammar}
      completedIds={tierProg.grammarCompletedIds}
      onMarkCompleted={(lessonId) => markTierGrammarCompleted(tier, lessonId)}
    />
  );
}

function formatTimer(sec: number): string {
  const m = Math.floor(Math.max(0, sec) / 60);
  const s = Math.max(0, sec) % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function pickRandomPerSection(
  sections: { id: JlptSectionId }[],
  questions: JlptQuestion[],
  perSectionLimit: number
): JlptQuestion[] {
  const result: JlptQuestion[] = [];
  for (const sec of sections) {
    const pool = questions.filter((q) => q.section === sec.id);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    result.push(...shuffled.slice(0, perSectionLimit));
  }
  return result;
}

export function TierExamView({ tier }: { tier: UpperTierId }) {
  const { hydrated, recordTierExamResult, recordMistakes, resolveMistake } = useApp();
  const config = TIER_CONFIGS[tier];
  const hasQuickMode = config.examQuestions.length > 24;

  const [phase, setPhase] = useState<"briefing" | "active" | "report">("briefing");
  const [examMode, setExamMode] = useState<"quick" | "full">("quick");
  const [activeQuestions, setActiveQuestions] = useState<JlptQuestion[]>(() =>
    hasQuickMode ? config.examQuestions.slice(0, 24) : config.examQuestions
  );
  const [sectionIdx, setSectionIdx] = useState(0);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(config.examSections[0].durationSeconds);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [audioPlayedMap, setAudioPlayedMap] = useState<Record<string, boolean>>({});
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const activeSection = config.examSections[sectionIdx];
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
      const passed = overallPct >= 60;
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
      recordTierExamResult(tier, overallPct, passed);
      setPhase("report");
    },
    [activeQuestions, recordTierExamResult, recordMistakes, resolveMistake, tier]
  );

  const advanceSectionOrFinish = useCallback(
    (currentAnswers: Record<string, string>) => {
      stopAllAudio();
      if (sectionIdx + 1 < config.examSections.length) {
        const nextIdx = sectionIdx + 1;
        setSectionIdx(nextIdx);
        setQuestionIdx(0);
        setSecondsLeft(
          hasQuickMode && examMode === "quick"
            ? Math.round(config.examSections[nextIdx].durationSeconds / 2)
            : config.examSections[nextIdx].durationSeconds
        );
      } else {
        finishExam(currentAnswers);
      }
    },
    [sectionIdx, config.examSections, finishExam, hasQuickMode, examMode]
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

  const startExam = (chosenMode: "quick" | "full" = examMode) => {
    const selected =
      hasQuickMode && chosenMode === "quick"
        ? pickRandomPerSection(config.examSections, config.examQuestions, 8)
        : config.examQuestions;
    setExamMode(chosenMode);
    setActiveQuestions(selected);
    setSectionIdx(0);
    setQuestionIdx(0);
    setSecondsLeft(
      hasQuickMode && chosenMode === "quick"
        ? Math.round(config.examSections[0].durationSeconds / 2)
        : config.examSections[0].durationSeconds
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
              3 Sesi Resmi · Bank {config.examQuestions.length} Soal
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 flex flex-col justify-between">
          <div className="space-y-4">
            {hasQuickMode ? (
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
                  <div className="text-[11px] opacity-80 mt-0.5">8 soal acak tiap sesi</div>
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
                  <div className="text-[13px] font-bold">
                    Simulasi Penuh ({config.examQuestions.length} Soal)
                  </div>
                  <div className="text-[11px] opacity-80 mt-0.5">
                    Seluruh bank soal {tier.toUpperCase()}
                  </div>
                </button>
              </div>
            ) : null}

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
                    <span>
                      {Math.round(
                        (hasQuickMode && examMode === "quick"
                          ? sec.durationSeconds / 2
                          : sec.durationSeconds) / 60
                      )}
                      m
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <ActionButton onClick={() => startExam(examMode)}>
            Mulai Simulasi JLPT {tier.toUpperCase()}
          </ActionButton>
        </main>
      </MobileFrame>
    );
  }

  if (phase === "report") {
    const reports = config.examSections.map((sec) => {
      const qs = activeQuestions.filter((q) => q.section === sec.id);
      const correct = qs.filter((q) => {
        const chosen = answers[q.id];
        return q.options.some((o) => o.id === chosen && o.isCorrect);
      }).length;
      return {
        ...sec,
        correct,
        total: qs.length,
        pct: qs.length > 0 ? Math.round((correct / qs.length) * 100) : 0,
      };
    });

    const totalCorrect = reports.reduce((sum, r) => sum + r.correct, 0);
    const overallPct = Math.round((totalCorrect / activeQuestions.length) * 100);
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
                {totalCorrect}/{activeQuestions.length} benar)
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
            <ActionButton onClick={() => startExam(examMode)}>Ulangi Simulasi</ActionButton>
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
        (sum, s) => sum + activeQuestions.filter((q) => q.section === s.id).length,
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
      progressPercent={(doneCount / activeQuestions.length) * 100}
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
