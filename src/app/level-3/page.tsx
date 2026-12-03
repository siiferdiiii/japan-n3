"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, CheckCircle2, Mic, RefreshCw, Sparkles } from "lucide-react";
import { VOCAB_CARDS } from "@/data/vocab";
import { STORY_CHAPTERS } from "@/data/stories";
import { useApp } from "@/components/providers/AppProvider";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton, AudioControls, ColoredSpanText, JapaneseText } from "@/components/ui/Primitives";
import { StoryIllustration } from "@/components/story/StoryIllustration";
import {
  evaluateRecallMatch,
  isSpeechRecognitionSupported,
  speakText,
  startJapaneseVoiceRecognition,
} from "@/lib/audio";
import { VocabCard } from "@/types/learning";

type Level3Mode = "menu" | "recall" | "story";

const RECALL_BATCH_SIZE = 8;

function buildRecallDeck(
  allCards: VocabCard[],
  srsIds: Set<string>,
  memorizedIds: Set<string>,
  passedIds: Set<string>,
  batchOffset: number
): VocabCard[] {
  const usable = allCards.filter(
    (c) => c.indonesian.trim().length > 0 && c.acceptedInputs.length > 0
  );

  // Prioritize words user already started reviewing/saving that have not passed recall yet
  const activeNotPassed = usable.filter(
    (c) => (srsIds.has(c.id) || memorizedIds.has(c.id)) && !passedIds.has(c.id)
  );
  // Next, curated cards (those with romaji) not yet passed
  const curatedNotPassed = usable.filter(
    (c) => c.romaji.trim().length > 0 && !passedIds.has(c.id) && !srsIds.has(c.id) && !memorizedIds.has(c.id)
  );
  // Next, any remaining usable cards not yet passed
  const restNotPassed = usable.filter(
    (c) => c.romaji.trim().length === 0 && !passedIds.has(c.id) && !srsIds.has(c.id) && !memorizedIds.has(c.id)
  );

  const unseenPool = [...activeNotPassed, ...curatedNotPassed, ...restNotPassed];
  if (unseenPool.length >= RECALL_BATCH_SIZE) {
    const start = (batchOffset * RECALL_BATCH_SIZE) % Math.max(1, unseenPool.length - RECALL_BATCH_SIZE + 1);
    return unseenPool.slice(start, start + RECALL_BATCH_SIZE);
  }

  // Fallback rotation across curated + active cards if almost all passed
  const reviewPool = usable.filter((c) => c.romaji.trim().length > 0 || srsIds.has(c.id) || memorizedIds.has(c.id));
  const combined = [...unseenPool, ...reviewPool.filter((c) => !unseenPool.some((u) => u.id === c.id))];
  if (combined.length === 0) return usable.slice(0, RECALL_BATCH_SIZE);
  const start = (batchOffset * RECALL_BATCH_SIZE) % combined.length;
  const rotated = [...combined.slice(start), ...combined.slice(0, start)];
  return rotated.slice(0, RECALL_BATCH_SIZE);
}

export default function Level3Page() {
  const { state, hydrated, markRecallPassed, markStoryCompleted } = useApp();
  const [mode, setMode] = useState<Level3Mode>("menu");

  // Setoran Hafalan state (dynamic deck snapshot per session)
  const [recallBatchOffset, setRecallBatchOffset] = useState(0);
  const [activeRecallDeck, setActiveRecallDeck] = useState<VocabCard[]>(() =>
    VOCAB_CARDS.slice(0, RECALL_BATCH_SIZE)
  );
  const [recallIdx, setRecallIdx] = useState(0);
  const [recallType, setRecallType] = useState<"silent" | "voice">("silent");
  const [recallInput, setRecallInput] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [recallFeedback, setRecallFeedback] = useState<{
    passed: boolean;
    message: string;
  } | null>(null);
  const [recallScore, setRecallScore] = useState(0);
  const [recallDone, setRecallDone] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(20);

  // Story & Exam state
  const [selectedChapterId, setSelectedChapterId] = useState<string>(STORY_CHAPTERS[0].id);
  const chapter =
    STORY_CHAPTERS.find((c) => c.id === selectedChapterId) ?? STORY_CHAPTERS[0];
  const [sceneIdx, setSceneIdx] = useState(0);
  const [showIdTranslation, setShowIdTranslation] = useState(false);
  const [showWordColors, setShowWordColors] = useState(true);
  const [selectedStoryOption, setSelectedStoryOption] = useState<string | null>(null);
  const [storyOptionSubmitted, setStoryOptionSubmitted] = useState(false);
  const [storyMistakes, setStoryMistakes] = useState(0);
  const [storyDone, setStoryDone] = useState(false);

  const speechSupported = isSpeechRecognitionSupported();

  const allRecallPool = useMemo(
    () => [...state.customVocabCards, ...VOCAB_CARDS],
    [state.customVocabCards]
  );

  const previewRecallDeck = useMemo(
    () =>
      buildRecallDeck(
        allRecallPool,
        new Set(Object.keys(state.srs)),
        new Set(state.progress.memorizedVocabIds),
        new Set(state.progress.recallPassedIds),
        recallBatchOffset
      ),
    [
      allRecallPool,
      state.srs,
      state.progress.memorizedVocabIds,
      state.progress.recallPassedIds,
      recallBatchOffset,
    ]
  );

  // Timed Recall Countdown in Silent Mode
  useEffect(() => {
    if (mode !== "recall" || recallDone || recallFeedback !== null) return;
    if (secondsLeft <= 0) return;

    const timer = window.setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [mode, recallDone, recallFeedback, secondsLeft]);

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Level 3...</p>
        </div>
      </MobileFrame>
    );
  }

  const startRecall = (customOffset?: number) => {
    const nextOffset = customOffset ?? recallBatchOffset;
    const deck = buildRecallDeck(
      allRecallPool,
      new Set(Object.keys(state.srs)),
      new Set(state.progress.memorizedVocabIds),
      new Set(state.progress.recallPassedIds),
      nextOffset
    );
    setActiveRecallDeck(deck);
    setMode("recall");
    setRecallIdx(0);
    setRecallInput("");
    setRecallFeedback(null);
    setRecallScore(0);
    setRecallDone(false);
    setSecondsLeft(20);
  };

  const startStory = (chapterId?: string) => {
    if (chapterId) {
      setSelectedChapterId(chapterId);
    }
    setMode("story");
    setSceneIdx(0);
    setShowIdTranslation(false);
    setSelectedStoryOption(null);
    setStoryOptionSubmitted(false);
    setStoryMistakes(0);
    setStoryDone(false);
  };

  if (mode === "menu") {
    const recallPassedCount = state.progress.recallPassedIds.length;
    const storyDoneIds = new Set(state.progress.storiesCompletedIds);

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
              Level 3 — Kosakata & Cerita
            </h1>
            <p className="text-[13px] text-[var(--text-muted)]">
              {storyDoneIds.size}/{STORY_CHAPTERS.length} cerita tamat · Flashcard & Setoran
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-4">
          <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
            <div className="text-[15px] font-bold text-[var(--text-primary)]">
              1. Flashcard Kosakata Dasar
            </div>
            <p className="text-[13px] text-[var(--text-muted)] mt-1 leading-relaxed">
              Kuasai {VOCAB_CARDS.length} kosakata inti dengan jadwal SRS sebelum setor
              hafalan.
            </p>
            <div className="mt-3">
              <Link href="/flashcards">
                <ActionButton variant="secondary">Buka Flashcard SRS</ActionButton>
              </Link>
            </div>
          </div>

          <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="text-[15px] font-bold text-[var(--text-primary)]">
                2. Setoran Hafalan ({activeRecallDeck.length} Kata / Sesi)
              </div>
              <span className="text-[12px] font-semibold text-[var(--success)]">
                {recallPassedCount} kata lolos
              </span>
            </div>
            <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
              Otomatis mengambil kata yang sedang kamu pelajari atau kosakata baru yang belum
              disetor (Mode Suara / Mode Sunyi).
            </p>
            <div className="font-jp text-[12px] text-[var(--text-muted)] bg-[var(--bg-surface)] px-3 py-2 rounded-[10px]">
              Set berikutnya: {previewRecallDeck.map((c) => c.japanese).join(" · ")}
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-2 pt-0.5">
              <ActionButton onClick={() => startRecall()} variant="secondary">
                Mulai Setoran Hafalan
              </ActionButton>
              <button
                type="button"
                onClick={() => setRecallBatchOffset((o) => o + 1)}
                aria-label="Acak set kata setoran"
                title="Ganti set kata"
                className="min-h-[48px] px-3.5 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--accent)] inline-flex items-center justify-center cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </div>

          <section className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[15px] font-bold text-[var(--text-primary)]">
                <BookOpen className="w-4 h-4 text-[var(--accent)]" />
                <span>3. Cerita Interaktif ({STORY_CHAPTERS.length} Bab Lengkap)</span>
              </div>
            </div>

            {STORY_CHAPTERS.map((ch, idx) => {
              const completed = storyDoneIds.has(ch.id);
              const quizCount = ch.scenes.filter((s) => Boolean(s.question)).length;
              return (
                <div
                  key={ch.id}
                  className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                          Bab {idx + 1} · {ch.levelLabel ?? "Dasar"}
                        </span>
                        <span className="text-[11px] text-[var(--text-muted)]">
                          {ch.scenes.length} adegan · {quizCount} soal
                        </span>
                      </div>
                      <h2 className="text-[15px] font-bold text-[var(--text-primary)] mt-1.5">
                        {ch.titleId}
                      </h2>
                      <div className="font-jp text-[13px] text-[var(--text-muted)]">
                        {ch.titleJp}
                      </div>
                    </div>
                    {completed ? (
                      <CheckCircle2 className="w-5 h-5 text-[var(--success)] shrink-0" />
                    ) : null}
                  </div>

                  <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                    {ch.summary}
                  </p>

                  <ActionButton
                    variant={completed ? "secondary" : "primary"}
                    onClick={() => startStory(ch.id)}
                  >
                    {completed ? "Putar Ulang Cerita" : "Mulai Cerita Interaktif"}
                  </ActionButton>
                </div>
              );
            })}
          </section>
        </main>
      </MobileFrame>
    );
  }

  // SETORAN HAFALAN MODE
  if (mode === "recall") {
    if (recallDone) {
      const pct = Math.round((recallScore / activeRecallDeck.length) * 100);
      return (
        <MobileFrame>
          <div className="flex-1 px-5 py-10 flex flex-col justify-between text-center">
            <div className="my-auto">
              <div className="w-16 h-16 mx-auto rounded-full bg-[var(--success-bg)] text-[var(--success)] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
                Setoran Hafalan Selesai!
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] mt-2">
                Skor hafalan kamu: {recallScore}/{activeRecallDeck.length} ({pct}%). Lanjut ke
                Cerita Interaktif atau setor batch kata berikutnya.
              </p>
            </div>
            <div className="space-y-3">
              <ActionButton onClick={() => startStory(STORY_CHAPTERS[0].id)}>
                Lanjut ke Cerita Interaktif
              </ActionButton>
              <ActionButton
                variant="outline"
                onClick={() => {
                  const next = recallBatchOffset + 1;
                  setRecallBatchOffset(next);
                  startRecall(next);
                }}
              >
                Setor {RECALL_BATCH_SIZE} Kata Berikutnya
              </ActionButton>
              <ActionButton variant="secondary" onClick={() => setMode("menu")}>
                Kembali ke Menu Level 3
              </ActionButton>
            </div>
          </div>
        </MobileFrame>
      );
    }

    const card = activeRecallDeck[recallIdx] ?? activeRecallDeck[0];

    const submitSilentRecall = () => {
      const res = evaluateRecallMatch(recallInput, card.acceptedInputs);
      if (res.matched) {
        markRecallPassed(card.id);
        setRecallScore((s) => s + 1);
        speakText(card.reading, { lang: "ja-JP", rate: 0.95 });
        setRecallFeedback({
          passed: true,
          message: `Tepat! ${card.japanese} (${card.reading}) = ${card.indonesian}`,
        });
      } else {
        setRecallFeedback({
          passed: false,
          message: `Belum cocok. Jawaban benar: ${card.reading} (${card.japanese})`,
        });
      }
    };

    const triggerVoiceSetoran = () => {
      setIsListening(true);
      startJapaneseVoiceRecognition(
        ({ transcript }) => {
          setIsListening(false);
          setRecallInput(transcript);
          const res = evaluateRecallMatch(transcript, card.acceptedInputs);
          if (res.matched) {
            markRecallPassed(card.id);
            setRecallScore((s) => s + 1);
            setRecallFeedback({
              passed: true,
              message: `Terdengar "${transcript}" — Benar!`,
            });
          } else {
            setRecallFeedback({
              passed: false,
              message: `Terdengar "${transcript}". Seharusnya "${card.reading}".`,
            });
          }
        },
        (err) => {
          setIsListening(false);
          setRecallFeedback({ passed: false, message: err });
        },
        () => setIsListening(false)
      );
    };

    const nextRecall = () => {
      if (recallIdx + 1 < activeRecallDeck.length) {
        setRecallIdx(recallIdx + 1);
        setRecallInput("");
        setRecallFeedback(null);
        setSecondsLeft(20);
      } else {
        setRecallDone(true);
      }
    };

    return (
      <FocusShell
        onCloseClick={() => setMode("menu")}
        progressPercent={((recallIdx + (recallFeedback ? 1 : 0)) / activeRecallDeck.length) * 100}
        counterLabel={`${recallIdx + 1}/${activeRecallDeck.length}`}
        centerStage={
          <div className="space-y-5 text-center">
            <div className="flex items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => setRecallType("silent")}
                className={`h-9 px-3 rounded-[10px] border text-[12px] font-semibold cursor-pointer ${
                  recallType === "silent"
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                Mode Sunyi (Ketik)
              </button>
              <button
                type="button"
                onClick={() => setRecallType("voice")}
                className={`h-9 px-3 rounded-[10px] border text-[12px] font-semibold cursor-pointer ${
                  recallType === "voice"
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                Mode Suara (Mic)
              </button>
            </div>

            <div className="p-6 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Setor Bahasa Jepangnya · {secondsLeft}d
              </div>
              <div className="text-[28px] font-bold text-[var(--text-primary)] mt-2">
                “{card.indonesian}”
              </div>
              <p className="text-[13px] text-[var(--text-muted)] mt-1">
                {card.partOfSpeech}
              </p>

              {recallType === "silent" ? (
                <div className="mt-5">
                  <input
                    type="text"
                    value={recallInput}
                    onChange={(e) => setRecallInput(e.target.value)}
                    disabled={recallFeedback !== null}
                    placeholder="Ketik hiragana atau romaji..."
                    className="w-full h-12 px-4 rounded-[12px] bg-[var(--bg-canvas)] border border-[var(--border-subtle)] text-[16px] text-center text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              ) : (
                <div className="mt-5">
                  <button
                    type="button"
                    disabled={isListening || recallFeedback !== null || !speechSupported}
                    onClick={triggerVoiceSetoran}
                    className={`mx-auto min-h-[56px] px-6 rounded-[14px] font-semibold inline-flex items-center gap-2 cursor-pointer ${
                      isListening
                        ? "bg-[var(--error)] text-white"
                        : "bg-[var(--accent)] text-white"
                    } disabled:opacity-50`}
                  >
                    <Mic className="w-5 h-5" />
                    <span>
                      {!speechSupported
                        ? "Mic STT tidak didukung browser ini"
                        : isListening
                        ? "Mendengarkan..."
                        : "Tahan / Ketuk untuk Ucapkan"}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        }
        thumbZone={
          <div className="space-y-3">
            {recallFeedback ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  recallFeedback.passed
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {recallFeedback.message}
              </div>
            ) : null}

            {!recallFeedback ? (
              recallType === "silent" ? (
                <ActionButton
                  onClick={submitSilentRecall}
                  disabled={recallInput.trim().length === 0}
                >
                  Setor Jawaban
                </ActionButton>
              ) : (
                <ActionButton
                  variant="secondary"
                  onClick={() => setRecallType("silent")}
                >
                  Ganti ke Mode Ketik (Sunyi)
                </ActionButton>
              )
            ) : (
              <ActionButton onClick={nextRecall}>
                {recallIdx + 1 < activeRecallDeck.length ? "Kosakata Berikutnya" : "Selesai Setoran"}
              </ActionButton>
            )}
          </div>
        }
      />
    );
  }

  // STORY + ANIMATION CONTINUATION EXAM MODE
  if (storyDone) {
    const score = Math.max(60, 100 - storyMistakes * 15);
    return (
      <MobileFrame>
        <div className="flex-1 px-5 py-10 flex flex-col justify-between text-center">
          <div className="my-auto">
            <div className="w-16 h-16 mx-auto rounded-full bg-[var(--success-bg)] text-[var(--success)] flex items-center justify-center mb-5">
              <Sparkles className="w-8 h-8" />
            </div>
            <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
              Level 3 Selesai!
            </h2>
            <p className="text-[15px] text-[var(--text-muted)] mt-2 leading-relaxed">
              Kamu berhasil menamatkan cerita interaktif “{chapter.titleId}” dengan skor{" "}
              {score}%. Pondasi dasar 0 → siap menuju Tier JLPT N5 sudah terbuka!
            </p>
          </div>
          <div className="space-y-3">
            <Link href="/" className="block">
              <ActionButton>Kembali ke Peta Perjalanan</ActionButton>
            </Link>
            <ActionButton variant="secondary" onClick={() => setMode("menu")}>
              Menu Level 3
            </ActionButton>
          </div>
        </div>
      </MobileFrame>
    );
  }

  const scene = chapter.scenes[sceneIdx];
  const hasQuestion = Boolean(scene.question);
  const selectedStoryOpt = scene.question?.options.find((o) => o.id === selectedStoryOption);
  const canContinueStory = !hasQuestion || (storyOptionSubmitted && Boolean(selectedStoryOpt?.isCorrect));

  const handleCheckStoryOption = () => {
    if (!selectedStoryOption || !scene.question) return;
    setStoryOptionSubmitted(true);
    if (!selectedStoryOpt?.isCorrect) {
      setStoryMistakes((m) => m + 1);
    } else {
      speakText(scene.audioText, { lang: "ja-JP", rate: 0.95 });
    }
  };

  const handleNextScene = () => {
    if (sceneIdx + 1 < chapter.scenes.length) {
      setSceneIdx(sceneIdx + 1);
      setShowIdTranslation(false);
      setSelectedStoryOption(null);
      setStoryOptionSubmitted(false);
      return;
    }
    const finalScore = Math.max(60, 100 - storyMistakes * 15);
    markStoryCompleted(chapter.id, finalScore);
    setStoryDone(true);
  };

  return (
    <FocusShell
      onCloseClick={() => setMode("menu")}
      progressPercent={((sceneIdx + 1) / chapter.scenes.length) * 100}
      counterLabel={`${sceneIdx + 1}/${chapter.scenes.length}`}
      centerStage={
        <div className="space-y-4">
          {/* 40% Visual Stage above, zero text overlay */}
          <StoryIllustration visualKey={scene.visualKey} sceneProgress={sceneIdx} />

          {/* Dialog Box */}
          <div className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-bold uppercase tracking-wide text-[var(--accent)]">
                {scene.speaker}
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowWordColors((v) => !v)}
                  className={`text-[12px] font-medium cursor-pointer ${
                    showWordColors ? "text-[var(--accent)] font-semibold" : "text-[var(--text-muted)]"
                  }`}
                >
                  Warna: {showWordColors ? "On" : "Off"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowIdTranslation((v) => !v)}
                  className="text-[12px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {showIdTranslation ? "Sembunyikan Arti" : "Lihat Arti (ID)"}
                </button>
              </div>
            </div>

            <div className="text-left">
              <JapaneseText
                segments={scene.segments}
                showFurigana={true}
                showColors={showWordColors}
                className="text-[20px] font-medium block"
              />
            </div>

            {showIdTranslation ? (
              <p className="text-[14px] text-[var(--text-muted)] pt-2 border-t border-[var(--border-subtle)] leading-[1.75]">
                {scene.indonesianSpans ? (
                  <ColoredSpanText spans={scene.indonesianSpans} enabled={showWordColors} />
                ) : (
                  scene.indonesian
                )}
              </p>
            ) : null}

            <div className="pt-1 flex justify-start">
              <AudioControls japaneseText={scene.audioText} compact />
            </div>
          </div>

          {/* Interactive Story Continuation Options */}
          {scene.question ? (
            <div className="space-y-2">
              <p className="text-[13px] font-semibold text-[var(--text-muted)]">
                {scene.question.promptId}
              </p>
              <div className="grid grid-cols-3 gap-2">
                {scene.question.options.map((opt) => {
                  const isSelected = selectedStoryOption === opt.id;
                  let style =
                    "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
                  if (storyOptionSubmitted && isSelected) {
                    style = opt.isCorrect
                      ? "bg-[var(--success-bg)] border-[var(--success)] text-[var(--success)]"
                      : "bg-[var(--error-bg)] border-[var(--error)] text-[var(--error)]";
                  } else if (isSelected) {
                    style = "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]";
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelectedStoryOption(opt.id);
                        setStoryOptionSubmitted(false);
                      }}
                      className={`min-h-[54px] px-2 py-2 rounded-[12px] border text-center cursor-pointer transition-colors ${style}`}
                    >
                      <div className="font-jp text-[16px] font-bold">{opt.text}</div>
                      <div className="text-[11px] opacity-75">{opt.reading}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>
      }
      thumbZone={
        <div className="space-y-3">
          {storyOptionSubmitted && selectedStoryOpt ? (
            <div
              className={`p-3 rounded-[12px] text-[13px] font-medium ${
                selectedStoryOpt.isCorrect
                  ? "bg-[var(--success-bg)] text-[var(--success)]"
                  : "bg-[var(--error-bg)] text-[var(--error)]"
              }`}
            >
              {selectedStoryOpt.feedback}
            </div>
          ) : null}

          {hasQuestion && !canContinueStory ? (
            <ActionButton
              onClick={handleCheckStoryOption}
              disabled={!selectedStoryOption}
            >
              Sambung Cerita
            </ActionButton>
          ) : (
            <ActionButton
              variant={hasQuestion ? "success" : "primary"}
              onClick={handleNextScene}
            >
              {sceneIdx + 1 < chapter.scenes.length
                ? "Lanjut Adegan Berikutnya"
                : "Tamatkan Cerita & Lulus Level 3"}
            </ActionButton>
          )}
        </div>
      }
    />
  );
}
