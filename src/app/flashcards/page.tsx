"use client";

import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Circle, Layers, RotateCw, Search, Trash2, Volume2, X } from "lucide-react";
import { VOCAB_CARDS } from "@/data/vocab";
import { GRAMMAR_N5_DATA } from "@/data/grammar-n5";
import { GRAMMAR_N4_DATA } from "@/data/tier-n4";
import { GRAMMAR_N3_DATA } from "@/data/tier-n3";
import { useApp } from "@/components/providers/AppProvider";
import { ExploreShell, FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { ActionButton, AudioControls } from "@/components/ui/Primitives";
import { formatIntervalLabel, getCardRetrievability, SrsRating } from "@/lib/storage";
import { speakText } from "@/lib/audio";
import { VocabCard, VocabCategory } from "@/types/learning";

type DeckFilter = "all" | "dasar" | "n5" | "n4" | "n3" | "grammar" | "memorized" | "video";
type CategoryFilter = "all" | VocabCategory;

const LEVEL_LABELS: Record<string, string> = {
  dasar: "Dasar",
  n5: "N5",
  n4: "N4",
  n3: "N3",
  grammar: "Tata Bahasa",
  video: "Video",
};

interface GrammarSrsItem {
  id: string;
  tierLabel: "N5" | "N4" | "N3";
  pattern: string;
  titleId: string;
  summaryId: string;
  formula: string;
  exampleJp: string;
  exampleRomaji: string;
  exampleId: string;
}

const GRAMMAR_SRS_ITEMS: GrammarSrsItem[] = [
  ...GRAMMAR_N5_DATA.map((g) => ({
    id: g.id,
    tierLabel: "N5" as const,
    pattern: g.pattern,
    titleId: g.titleId,
    summaryId: g.summaryId,
    formula: g.formula,
    exampleJp: g.examples[0]?.plainJp ?? "",
    exampleRomaji: g.examples[0]?.romaji ?? "",
    exampleId: g.examples[0]?.indonesian ?? "",
  })),
  ...GRAMMAR_N4_DATA.map((g) => ({
    id: g.id,
    tierLabel: "N4" as const,
    pattern: g.pattern,
    titleId: g.titleId,
    summaryId: g.summaryId,
    formula: g.formula,
    exampleJp: g.examples[0]?.plainJp ?? "",
    exampleRomaji: g.examples[0]?.romaji ?? "",
    exampleId: g.examples[0]?.indonesian ?? "",
  })),
  ...GRAMMAR_N3_DATA.map((g) => ({
    id: g.id,
    tierLabel: "N3" as const,
    pattern: g.pattern,
    titleId: g.titleId,
    summaryId: g.summaryId,
    formula: g.formula,
    exampleJp: g.examples[0]?.plainJp ?? "",
    exampleRomaji: g.examples[0]?.romaji ?? "",
    exampleId: g.examples[0]?.indonesian ?? "",
  })),
];

function renderHighlightedSentence(sentence: string, targets: string[]): React.ReactNode {
  const cleanTargets = targets.map((t) => t.trim()).filter((t) => t.length > 0);
  for (const t of cleanTargets) {
    const idx = sentence.indexOf(t);
    if (idx !== -1) {
      return (
        <>
          {sentence.slice(0, idx)}
          <span className="px-1.5 py-0.5 rounded-[6px] bg-[var(--accent-soft)] text-[var(--accent)] font-bold">
            {t}
          </span>
          {sentence.slice(idx + t.length)}
        </>
      );
    }
  }
  return sentence;
}

const TOPIC_CATEGORIES: VocabCategory[] = [
  "Waktu & Angka",
  "Orang & Profesi",
  "Tempat & Transportasi",
  "Makanan & Belanja",
  "Kata Kerja",
  "Kata Sifat",
  "Abstrak & Bisnis",
];

export default function FlashcardsPage() {
  const {
    state,
    hydrated,
    reviewCard,
    removeCustomVocabCard,
    toggleMemorizedVocab,
  } = useApp();

  const [filterTab, setFilterTab] = useState<DeckFilter>("all");
  const [categoryTab, setCategoryTab] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleLimit, setVisibleLimit] = useState(40);
  const [sessionCap, setSessionCap] = useState<10 | 15 | 25>(15);
  const [contextMode, setContextMode] = useState(true);
  const [inReviewSession, setInReviewSession] = useState(false);
  const [sessionKind, setSessionKind] = useState<"vocab" | "grammar">("vocab");
  const [sessionCards, setSessionCards] = useState<VocabCard[]>(VOCAB_CARDS);
  const [sessionGrammarCards, setSessionGrammarCards] = useState<GrammarSrsItem[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);

  const [nowTs, setNowTs] = useState<number>(0);

  useEffect(() => {
    const id = window.setTimeout(() => setNowTs(Date.now()), 0);
    return () => window.clearTimeout(id);
  }, []);

  const allCards = useMemo(() => {
    const videoCards: VocabCard[] = state.customVocabCards.map((c) => ({
      ...c,
      level: "video",
      category: c.category ?? "Dari Video",
    }));
    return [...videoCards, ...VOCAB_CARDS];
  }, [state.customVocabCards]);

  const memorizedSet = useMemo(
    () => new Set(state.progress.memorizedVocabIds),
    [state.progress.memorizedVocabIds]
  );

  const filteredCards = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCards.filter((c) => {
      if (filterTab === "memorized" && !memorizedSet.has(c.id)) return false;
      if (filterTab === "video" && c.level !== "video") return false;
      if (
        filterTab !== "all" &&
        filterTab !== "memorized" &&
        filterTab !== "video" &&
        c.level !== filterTab
      ) {
        return false;
      }

      if (categoryTab !== "all" && c.category !== categoryTab) return false;

      if (q) {
        const hay = `${c.japanese} ${c.reading} ${c.romaji} ${c.indonesian}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filterTab, categoryTab, searchQuery, allCards, memorizedSet]);

  const filteredGrammar = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return GRAMMAR_SRS_ITEMS.filter((g) => {
      if (!q) return true;
      return `${g.pattern} ${g.titleId} ${g.exampleJp} ${g.exampleId}`
        .toLowerCase()
        .includes(q);
    });
  }, [searchQuery]);

  const dueGrammarCards = useMemo(() => {
    if (nowTs === 0) return filteredGrammar;
    return filteredGrammar.filter((g) => {
      const rec = state.srs[g.id];
      if (!rec) return true;
      return new Date(rec.dueAt).getTime() <= nowTs;
    });
  }, [filteredGrammar, state.srs, nowTs]);

  const dueCardsInFilter = useMemo(() => {
    if (filterTab === "memorized") return filteredCards;
    if (nowTs === 0) return filteredCards;
    const due = filteredCards.filter((card) => {
      const rec = state.srs[card.id];
      if (!rec) return true;
      return new Date(rec.dueAt).getTime() <= nowTs;
    });
    // Sort: previously reviewed due cards (lowest retrievability first) before brand new cards
    return [...due].sort((a, b) => {
      const ra = state.srs[a.id];
      const rb = state.srs[b.id];
      if (ra && !rb) return -1;
      if (!ra && rb) return 1;
      if (ra && rb) {
        return getCardRetrievability(ra, nowTs) - getCardRetrievability(rb, nowTs);
      }
      return 0;
    });
  }, [filterTab, filteredCards, state.srs, nowTs]);

  const memorizedCount = useMemo(
    () => allCards.filter((c) => memorizedSet.has(c.id)).length,
    [allCards, memorizedSet]
  );

  if (!hydrated) {
    return (
      <MobileFrame>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-[14px] text-[var(--text-muted)]">Memuat Bank Kosakata...</p>
        </div>
      </MobileFrame>
    );
  }

  const startSession = (cardsToUse: VocabCard[]) => {
    if (cardsToUse.length === 0) return;
    setNowTs(Date.now());
    setSessionKind("vocab");
    setSessionCards(cardsToUse.slice(0, sessionCap));
    setIndex(0);
    setFlipped(false);
    setSessionDone(false);
    setInReviewSession(true);
  };

  const startGrammarSession = (itemsToUse: GrammarSrsItem[]) => {
    if (itemsToUse.length === 0) return;
    setNowTs(Date.now());
    setSessionKind("grammar");
    setSessionGrammarCards(itemsToUse.slice(0, sessionCap));
    setIndex(0);
    setFlipped(false);
    setSessionDone(false);
    setInReviewSession(true);
  };

  if (inReviewSession) {
    if (sessionDone) {
      return (
        <MobileFrame>
          <div className="flex-1 px-5 py-10 flex flex-col justify-between text-center">
            <div className="my-auto">
              <div className="w-16 h-16 mx-auto rounded-full bg-[var(--success-bg)] text-[var(--success)] flex items-center justify-center mb-5">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="text-[22px] font-bold text-[var(--text-primary)]">
                Sesi Flashcard Selesai!
              </h2>
              <p className="text-[15px] text-[var(--text-muted)] mt-2 leading-relaxed">
                Jadwal pengulangan FSRS telah dihitung ulang secara adaptif sesuai tingkat ingatanmu.
              </p>
            </div>
            <ActionButton
              onClick={() => {
                setNowTs(Date.now());
                setInReviewSession(false);
              }}
            >
              Kembali ke Bank Kosakata
            </ActionButton>
          </div>
        </MobileFrame>
      );
    }

    if (sessionKind === "grammar") {
      const gCard = sessionGrammarCards[index];
      const existingRecord = state.srs[gCard.id];
      const handleRateGrammar = (rating: SrsRating) => {
        reviewCard(gCard.id, rating, "grammar");
        if (index + 1 < sessionGrammarCards.length) {
          setIndex(index + 1);
          setFlipped(false);
        } else {
          setSessionDone(true);
        }
      };

      return (
        <FocusShell
          onCloseClick={() => setInReviewSession(false)}
          progressPercent={((index + (flipped ? 0.5 : 0)) / sessionGrammarCards.length) * 100}
          counterLabel={`${index + 1}/${sessionGrammarCards.length}`}
          centerStage={
            <div style={{ perspective: "1200px" }} className="w-full">
              <motion.div
                key={gCard.id}
                initial={false}
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformStyle: "preserve-3d" }}
                onClick={() => setFlipped((prev) => !prev)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlipped((prev) => !prev);
                  }
                }}
                className="grid w-full cursor-pointer select-none"
              >
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="col-start-1 row-start-1 w-full min-h-[340px] p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-col justify-between text-center"
                >
                  <div className="w-full flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface)] text-[11px] font-semibold text-[var(--text-muted)]">
                      Bunpou {gCard.tierLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                      Sisi Depan
                    </span>
                  </div>

                  <div className="my-auto py-6 space-y-4">
                    <div className="font-jp text-[30px] font-bold text-[var(--accent)]">
                      {gCard.pattern}
                    </div>
                    {gCard.exampleJp ? (
                      <div className="p-3.5 rounded-[12px] bg-[var(--bg-surface)] font-jp text-[16px] text-[var(--text-primary)] leading-relaxed">
                        {gCard.exampleJp}
                      </div>
                    ) : null}
                    {gCard.exampleJp ? (
                      <div className="flex justify-center" onClick={(e) => e.stopPropagation()}>
                        <AudioControls japaneseText={gCard.exampleJp} compact />
                      </div>
                    ) : null}
                  </div>

                  <div className="inline-flex items-center justify-center gap-1.5 text-[12px] font-medium text-[var(--text-muted)]">
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Ketuk kartu untuk melihat arti &amp; rumus</span>
                  </div>
                </div>

                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="col-start-1 row-start-1 w-full min-h-[340px] p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--accent)]/40 flex flex-col justify-between text-center"
                >
                  <div className="w-full flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface)] text-[11px] font-semibold text-[var(--text-muted)]">
                      Bunpou {gCard.tierLabel}
                    </span>
                    <span className="text-[11px] font-semibold text-[var(--accent)]">
                      FSRS Aktif
                    </span>
                  </div>

                  <div className="my-auto py-3 space-y-2.5 text-left">
                    <div className="font-jp text-[22px] font-bold text-[var(--accent)] text-center">
                      {gCard.pattern}
                    </div>
                    <div className="text-[17px] font-bold text-[var(--text-primary)] text-center">
                      {gCard.titleId}
                    </div>
                    <div className="p-2.5 rounded-[10px] bg-[var(--bg-surface)] text-[12px] font-semibold text-[var(--text-primary)]">
                      Rumus: {gCard.formula}
                    </div>
                    <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                      {gCard.summaryId}
                    </p>
                    {gCard.exampleId ? (
                      <div className="pt-2 border-t border-[var(--border-subtle)] text-[13px]">
                        <p className="font-jp text-[var(--text-primary)]">{gCard.exampleJp}</p>
                        <p className="text-[var(--text-muted)] mt-0.5">{gCard.exampleId}</p>
                      </div>
                    ) : null}
                  </div>

                  <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                    <RotateCw className="w-3 h-3" />
                    <span>Ketuk kartu untuk putar ke sisi depan</span>
                  </div>
                </div>
              </motion.div>
            </div>
          }
          thumbZone={
            !flipped ? (
              <ActionButton onClick={() => setFlipped(true)}>
                Balik Kartu &amp; Lihat Rumus
              </ActionButton>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {(
                  [
                    {
                      id: "again",
                      label: "Lupa",
                      tone: "text-[var(--error)] border-[var(--error)]/40 bg-[var(--error-bg)]",
                    },
                    {
                      id: "hard",
                      label: "Sulit",
                      tone: "text-[var(--warning)] border-[var(--warning)]/40 bg-[var(--warning-bg)]",
                    },
                    {
                      id: "good",
                      label: "Ingat",
                      tone: "text-[var(--accent)] border-[var(--accent)]/40 bg-[var(--accent-soft)]",
                    },
                    {
                      id: "easy",
                      label: "Mudah",
                      tone: "text-[var(--success)] border-[var(--success)]/40 bg-[var(--success-bg)]",
                    },
                  ] as const
                ).map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    onClick={() => handleRateGrammar(btn.id)}
                    className={`min-h-[54px] px-1 py-2 rounded-[12px] border flex flex-col items-center justify-center cursor-pointer transition-opacity active:opacity-80 ${btn.tone}`}
                  >
                    <span className="text-[13px] font-bold">{btn.label}</span>
                    <span className="text-[11px] opacity-80 mt-0.5">
                      {formatIntervalLabel(existingRecord, btn.id)}
                    </span>
                  </button>
                ))}
              </div>
            )
          }
        />
      );
    }

    const card = sessionCards[index];
    const existingRecord = state.srs[card.id];
    const isMemorized = memorizedSet.has(card.id);
    const frontKanaText = card.reading.trim() || card.japanese;
    const hasSeparateKanji = card.japanese.trim() !== frontKanaText;
    const showSentenceFront = contextMode && card.exampleJp.trim().length > 0;

    const handleRate = (rating: SrsRating) => {
      reviewCard(card.id, rating, "vocab");
      if (index + 1 < sessionCards.length) {
        setIndex(index + 1);
        setFlipped(false);
      } else {
        setSessionDone(true);
      }
    };

    return (
      <FocusShell
        onCloseClick={() => setInReviewSession(false)}
        progressPercent={((index + (flipped ? 0.5 : 0)) / sessionCards.length) * 100}
        counterLabel={`${index + 1}/${sessionCards.length}`}
        centerStage={
          <div style={{ perspective: "1200px" }} className="w-full">
            <motion.div
              key={card.id}
              initial={false}
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              onClick={() => setFlipped((prev) => !prev)}
              role="button"
              tabIndex={0}
              aria-label={
                flipped
                  ? "Kartu belakang: ketuk untuk putar ke sisi depan"
                  : "Kartu depan: ketuk untuk putar dan lihat Kanji serta arti"
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setFlipped((prev) => !prev);
                }
              }}
              className="grid w-full cursor-pointer select-none"
            >
              {/* SISI DEPAN: Hanya Hiragana / Katakana tanpa Kanji */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className="col-start-1 row-start-1 w-full min-h-[340px] p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-col justify-between text-center"
              >
                <div className="w-full flex items-center justify-between gap-2">
                  <span className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface)] text-[11px] font-semibold text-[var(--text-muted)]">
                    {LEVEL_LABELS[card.level ?? "dasar"] ?? "Dasar"}
                    {card.category ? ` · ${card.category}` : ""}
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                    Sisi Depan
                  </span>
                </div>

                <div className="my-auto py-6 space-y-4">
                  {showSentenceFront ? (
                    <>
                      <div className="text-[11px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                        Mode Kalimat (Konteks)
                      </div>
                      <div className="font-jp text-[22px] font-medium leading-[1.7] text-[var(--text-primary)]">
                        {renderHighlightedSentence(card.exampleJp, [
                          card.japanese,
                          card.reading,
                        ])}
                      </div>
                      <div
                        className="flex justify-center"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <AudioControls japaneseText={card.exampleJp} compact />
                      </div>
                    </>
                  ) : (
                    <div
                      className={`font-jp font-bold text-[var(--text-primary)] ${
                        frontKanaText.length > 8
                          ? "text-[26px] leading-relaxed"
                          : "text-[52px] leading-tight"
                      }`}
                    >
                      {frontKanaText}
                    </div>
                  )}
                </div>

                <div className="inline-flex items-center justify-center gap-1.5 text-[12px] font-medium text-[var(--text-muted)]">
                  <RotateCw className="w-3.5 h-3.5" />
                  <span>Ketuk kartu untuk membalik &amp; lihat informasi</span>
                </div>
              </div>

              {/* SISI BELAKANG: Kanji, Bacaan, Arti, Catatan, Contoh & Audio */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className="col-start-1 row-start-1 w-full min-h-[340px] p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--accent)]/40 flex flex-col justify-between text-center"
              >
                <div
                  className="w-full flex items-center justify-between gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  <span className="px-2.5 py-1 rounded-[8px] bg-[var(--bg-surface)] text-[11px] font-semibold text-[var(--text-muted)]">
                    {LEVEL_LABELS[card.level ?? "dasar"] ?? "Dasar"}
                    {card.category ? ` · ${card.category}` : ""}
                  </span>

                  <button
                    type="button"
                    onClick={() => toggleMemorizedVocab(card.id)}
                    className={`h-8 px-2.5 rounded-[8px] border text-[12px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
                      isMemorized
                        ? "bg-[var(--success-bg)] border-[var(--success)]/40 text-[var(--success)]"
                        : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {isMemorized ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <Circle className="w-3.5 h-3.5" />
                    )}
                    <span>{isMemorized ? "Sudah Dihafal" : "Tandai Dihafal"}</span>
                  </button>
                </div>

                <div className="my-auto py-3 space-y-2.5">
                  {hasSeparateKanji ? (
                    <div
                      className={`font-jp font-bold text-[var(--text-primary)] ${
                        card.japanese.length > 8
                          ? "text-[22px] leading-relaxed"
                          : "text-[40px] leading-tight"
                      }`}
                    >
                      {card.japanese}
                    </div>
                  ) : null}

                  <div className="text-[16px] font-semibold text-[var(--accent)]">
                    {card.reading}
                    {card.romaji ? ` · ${card.romaji}` : ""}
                  </div>

                  <div className="text-[20px] font-bold text-[var(--text-primary)]">
                    {card.indonesian}
                  </div>

                  <div className="text-[12px] text-[var(--text-muted)]">
                    {card.partOfSpeech}
                  </div>

                  {card.kanjiNote ? (
                    <p className="text-[12px] text-[var(--text-muted)] pt-1 leading-relaxed">
                      {card.kanjiNote}
                    </p>
                  ) : null}

                  {card.exampleJp ? (
                    <div className="pt-2 border-t border-[var(--border-subtle)] text-[13px]">
                      <p className="font-jp text-[var(--text-primary)]">{card.exampleJp}</p>
                      <p className="text-[var(--text-muted)] mt-0.5">{card.exampleId}</p>
                    </div>
                  ) : null}

                  <div className="pt-1 flex justify-center" onClick={(e) => e.stopPropagation()}>
                    <AudioControls japaneseText={card.reading || card.japanese} compact />
                  </div>
                </div>

                <div className="inline-flex items-center justify-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)]">
                  <RotateCw className="w-3 h-3" />
                  <span>Ketuk kartu untuk putar ke sisi depan</span>
                </div>
              </div>
            </motion.div>
          </div>
        }
        thumbZone={
          !flipped ? (
            <ActionButton onClick={() => setFlipped(true)}>
              Balik Kartu &amp; Lihat Informasi
            </ActionButton>
          ) : (
            <div className="grid grid-cols-4 gap-2">
              {(
                [
                  {
                    id: "again",
                    label: "Lupa",
                    tone: "text-[var(--error)] border-[var(--error)]/40 bg-[var(--error-bg)]",
                  },
                  {
                    id: "hard",
                    label: "Sulit",
                    tone: "text-[var(--warning)] border-[var(--warning)]/40 bg-[var(--warning-bg)]",
                  },
                  {
                    id: "good",
                    label: "Ingat",
                    tone: "text-[var(--accent)] border-[var(--accent)]/40 bg-[var(--accent-soft)]",
                  },
                  {
                    id: "easy",
                    label: "Mudah",
                    tone: "text-[var(--success)] border-[var(--success)]/40 bg-[var(--success-bg)]",
                  },
                ] as const
              ).map((btn) => (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => handleRate(btn.id)}
                  className={`min-h-[54px] px-1 py-2 rounded-[12px] border flex flex-col items-center justify-center cursor-pointer transition-opacity active:opacity-80 ${btn.tone}`}
                >
                  <span className="text-[13px] font-bold">{btn.label}</span>
                  <span className="text-[11px] opacity-80 mt-0.5">
                    {formatIntervalLabel(existingRecord, btn.id)}
                  </span>
                </button>
              ))}
            </div>
          )
        }
      />
    );
  }

  const playTargetCards =
    filterTab === "memorized"
      ? filteredCards
      : dueCardsInFilter.length > 0
      ? dueCardsInFilter
      : filteredCards;

  const isGrammarTab = filterTab === "grammar";
  const grammarPlayTargets =
    dueGrammarCards.length > 0 ? dueGrammarCards : filteredGrammar;
  const totalQueueCount = isGrammarTab
    ? grammarPlayTargets.length
    : playTargetCards.length;
  const sessionCount = Math.min(sessionCap, totalQueueCount);
  const playButtonLabel = isGrammarTab
    ? `Review Tata Bahasa (${sessionCount} Pola)`
    : filterTab === "memorized"
    ? `Ulangi Kosakata Dihafal (${sessionCount} Kartu)`
    : `Play Flashcard (${sessionCount} Kartu)`;

  return (
    <ExploreShell
      title="Bank Kosakata & SRS"
      subtitle={`${memorizedCount}/${allCards.length} kosakata sudah dihafal`}
    >
      {/* Search Bar */}
      <div className="relative mb-3">
        <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            setVisibleLimit(40);
          }}
          placeholder="Cari kosakata (JP / romaji / arti)..."
          className="w-full h-11 pl-10 pr-9 rounded-[12px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => setSearchQuery("")}
            aria-label="Hapus pencarian"
            className="w-8 h-8 flex items-center justify-center text-[var(--text-muted)] absolute right-1.5 top-1/2 -translate-y-1/2 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        ) : null}
      </div>

      {/* Level Selector Pills */}
      <section className="flex flex-wrap gap-1.5 mb-2.5">
        {(
          [
            { id: "all", label: `Semua (${allCards.length})` },
            { id: "dasar", label: "Dasar" },
            { id: "n5", label: "N5" },
            { id: "n4", label: "N4" },
            { id: "n3", label: "N3" },
            { id: "grammar", label: `Tata Bahasa (${GRAMMAR_SRS_ITEMS.length})` },
            { id: "memorized", label: `Sudah Dihafal (${memorizedCount})` },
            ...(state.customVocabCards.length > 0
              ? [{ id: "video" as const, label: `Video (${state.customVocabCards.length})` }]
              : []),
          ] as { id: DeckFilter; label: string }[]
        ).map((tab) => {
          const active = filterTab === tab.id;
          const isMemTab = tab.id === "memorized";
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilterTab(tab.id);
                setVisibleLimit(40);
              }}
              className={`h-8 px-3 rounded-full text-[12px] font-semibold border transition-colors cursor-pointer ${
                active
                  ? isMemTab
                    ? "bg-[var(--success-bg)] border-[var(--success)] text-[var(--success)]"
                    : "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                  : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-muted)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </section>

      {/* Topic Category Filter */}
      <section className="flex flex-wrap gap-1.5 mb-4">
        <button
          type="button"
          onClick={() => {
            setCategoryTab("all");
            setVisibleLimit(40);
          }}
          className={`h-8 px-3 rounded-[10px] text-[12px] font-medium border shrink-0 cursor-pointer ${
            categoryTab === "all"
              ? "bg-[var(--bg-surface)] border-[var(--text-primary)]/40 text-[var(--text-primary)] font-semibold"
              : "bg-transparent border-[var(--border-subtle)] text-[var(--text-muted)]"
          }`}
        >
          Semua Kategori
        </button>
        {TOPIC_CATEGORIES.map((cat) => {
          const active = categoryTab === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategoryTab(cat);
                setVisibleLimit(40);
              }}
              className={`h-8 px-3 rounded-[10px] text-[12px] font-medium border shrink-0 cursor-pointer ${
                active
                  ? "bg-[var(--bg-surface)] border-[var(--text-primary)]/40 text-[var(--text-primary)] font-semibold"
                  : "bg-transparent border-[var(--border-subtle)] text-[var(--text-muted)]"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </section>

      {/* Play Card Summary + Anti-Backlog & Context Mode Controls */}
      <section className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3.5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
              {filterTab === "memorized"
                ? "Penguatan Ingatan"
                : `${LEVEL_LABELS[filterTab] ?? "Semua Level"}${
                    !isGrammarTab && categoryTab !== "all" ? ` · ${categoryTab}` : ""
                  }`}
            </div>
            <div className="text-[20px] font-bold text-[var(--text-primary)] mt-0.5">
              {isGrammarTab
                ? `${dueGrammarCards.length} Pola Siap Review (${filteredGrammar.length} Total)`
                : filterTab === "memorized"
                ? `${filteredCards.length} Kosakata Dihafal`
                : `${dueCardsInFilter.length} Siap Review (${filteredCards.length} Total)`}
            </div>
          </div>
          <Layers className="w-6 h-6 text-[var(--accent)]" />
        </div>

        {/* Anti-Backlog Cap + Context Mode Row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--border-subtle)]">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-medium text-[var(--text-muted)]">Batas sesi:</span>
            {([10, 15, 25] as const).map((cap) => (
              <button
                key={cap}
                type="button"
                onClick={() => setSessionCap(cap)}
                className={`h-7 px-2.5 rounded-[8px] text-[11px] font-semibold border cursor-pointer ${
                  sessionCap === cap
                    ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                    : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
                }`}
              >
                {cap}
              </button>
            ))}
          </div>

          {!isGrammarTab ? (
            <button
              type="button"
              onClick={() => setContextMode((v) => !v)}
              className={`h-7 px-2.5 rounded-[8px] text-[11px] font-semibold border cursor-pointer ${
                contextMode
                  ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                  : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)]"
              }`}
            >
              Mode Kalimat: {contextMode ? "On" : "Off"}
            </button>
          ) : null}
        </div>

        {totalQueueCount > sessionCap ? (
          <p className="text-[12px] text-[var(--text-muted)] bg-[var(--bg-surface)] px-3 py-2 rounded-[10px]">
            Mode Cicil Santai aktif: cukup review {sessionCap} kartu dulu hari ini agar
            antrean tidak bikin stres (jadwal memakai FSRS adaptif).
          </p>
        ) : null}

        <div>
          <ActionButton
            disabled={totalQueueCount === 0}
            onClick={() =>
              isGrammarTab
                ? startGrammarSession(grammarPlayTargets)
                : startSession(playTargetCards)
            }
          >
            {totalQueueCount === 0
              ? "Belum ada materi di filter ini"
              : playButtonLabel}
          </ActionButton>
        </div>
      </section>

      {/* Vocabulary or Grammar List */}
      <section className="mt-6">
        <h2 className="text-[14px] font-semibold text-[var(--text-muted)] mb-3">
          {isGrammarTab
            ? `Daftar Pola Tata Bahasa (${filteredGrammar.length})`
            : `Daftar Kosakata (${filteredCards.length})`}
        </h2>

        {isGrammarTab ? (
          <div className="divide-y divide-[var(--border-subtle)] rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden">
            {filteredGrammar.map((g) => {
              const rec = state.srs[g.id];
              return (
                <div key={g.id} className="px-4 py-3.5 flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-jp text-[16px] font-bold text-[var(--accent)]">
                        {g.pattern}
                      </span>
                      <span className="px-1.5 py-0.5 rounded-[6px] bg-[var(--bg-surface)] text-[10px] font-semibold text-[var(--text-muted)]">
                        {g.tierLabel}
                      </span>
                    </div>
                    <div className="text-[13px] font-medium text-[var(--text-primary)] mt-0.5">
                      {g.titleId}
                    </div>
                    <div className="text-[12px] text-[var(--text-muted)] mt-0.5">
                      {rec
                        ? `FSRS · Interval ${rec.intervalDays} hari`
                        : "Belum masuk jadwal review"}
                    </div>
                  </div>
                  {g.exampleJp ? (
                    <button
                      type="button"
                      onClick={() => speakText(g.exampleJp, { lang: "ja-JP", rate: 0.95 })}
                      aria-label={`Dengar contoh ${g.pattern}`}
                      className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[var(--accent)] hover:bg-[var(--bg-surface)] cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : filteredCards.length === 0 ? (
          <div className="p-6 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center">
            <p className="text-[14px] text-[var(--text-muted)]">
              {filterTab === "memorized"
                ? "Belum ada kosakata yang ditandai 'Sudah Dihafal'. Ketuk tombol centang saat bermain flashcard atau pada daftar di bawah."
                : "Tidak ada kosakata yang cocok dengan filter atau pencarian ini."}
            </p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-[var(--border-subtle)] rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] overflow-hidden">
            {filteredCards.slice(0, visibleLimit).map((card) => {
              const rec = state.srs[card.id];
              const isFromVideo = card.level === "video";
              const isMemorized = memorizedSet.has(card.id);
              return (
                <div
                  key={card.id}
                  className="px-4 py-3.5 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="font-jp text-[17px] font-bold text-[var(--text-primary)] line-clamp-1">
                        {card.japanese}
                      </span>
                      {!isFromVideo ? (
                        <span className="text-[13px] text-[var(--text-muted)]">
                          {card.reading}
                        </span>
                      ) : null}
                      <span className="px-1.5 py-0.5 rounded-[6px] bg-[var(--bg-surface)] text-[10px] font-semibold text-[var(--text-muted)]">
                        {LEVEL_LABELS[card.level ?? "dasar"] ?? "Dasar"}
                      </span>
                      {isMemorized ? (
                        <span className="px-1.5 py-0.5 rounded-[6px] bg-[var(--success-bg)] text-[10px] font-semibold text-[var(--success)]">
                          Dihafal ✓
                        </span>
                      ) : null}
                    </div>
                    <div className="text-[13px] text-[var(--text-muted)] mt-0.5 line-clamp-1">
                      {card.indonesian}
                      {card.category && card.category !== "Dari Video"
                        ? ` · ${card.category}`
                        : ""}
                      {rec ? ` · Interval ${rec.intervalDays} hari` : ""}
                    </div>
                  </div>

                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleMemorizedVocab(card.id)}
                      aria-label={
                        isMemorized ? "Hapus tanda sudah dihafal" : "Tandai sudah dihafal"
                      }
                      className={`w-9 h-9 rounded-[10px] flex items-center justify-center transition-colors cursor-pointer ${
                        isMemorized
                          ? "text-[var(--success)] bg-[var(--success-bg)]"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)]"
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => speakText(card.reading, { lang: "ja-JP", rate: 0.95 })}
                      aria-label={`Dengar ${card.reading}`}
                      className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[var(--accent)] hover:bg-[var(--bg-surface)] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>

                    {isFromVideo ? (
                      <button
                        type="button"
                        onClick={() => removeCustomVocabCard(card.id)}
                        aria-label="Hapus kartu dari video"
                        className="w-9 h-9 rounded-[10px] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--error)] hover:bg-[var(--error-bg)] cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>

          {filteredCards.length > visibleLimit ? (
            <div className="mt-4">
              <ActionButton
                variant="secondary"
                onClick={() => setVisibleLimit((v) => v + 40)}
              >
                Tampilkan 40 Berikutnya (Sisa {filteredCards.length - visibleLimit})
              </ActionButton>
            </div>
          ) : null}
          </>
        )}
      </section>
    </ExploreShell>
  );
}
