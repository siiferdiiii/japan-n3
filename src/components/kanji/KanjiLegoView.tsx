"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Blocks,
  CheckCircle2,
  PenTool,
  Search,
  Sparkles,
  Volume2,
} from "lucide-react";
import { KanjiN5Item, StrokePoint } from "@/types/learning";
import {
  buildJukugoQuiz,
  buildLegoChoices,
  extractTierRadicals,
  getKanjiFamilyByRadical,
  KANJI_DETECTIVE_CHALLENGES,
  RadicalBlockInfo,
} from "@/data/kanji-lego";
import { FocusShell, MobileFrame } from "@/components/layout/MobileShell";
import { KanaCanvas } from "@/components/canvas/KanaCanvas";
import { ActionButton } from "@/components/ui/Primitives";
import { StrokeValidationResult, validateKanaStrokes } from "@/lib/stroke-validator";
import { speakText } from "@/lib/audio";

type SessionPhase = "study" | "build" | "jukugo" | "write";

interface KanjiLegoViewProps {
  tier: "n5" | "n4" | "n3";
  title: string;
  backHref: string;
  items: KanjiN5Item[];
  masteredIds: string[];
  onMarkMastered: (kanjiId: string) => void;
}

export function KanjiLegoView({
  tier,
  title,
  backHref,
  items,
  masteredIds,
  onMarkMastered,
}: KanjiLegoViewProps) {
  const isN5 = tier === "n5";
  const masteredSet = useMemo(() => new Set(masteredIds), [masteredIds]);
  const tierRadicals = useMemo(() => extractTierRadicals(items), [items]);

  // Menu navigation states
  const [selectedRadical, setSelectedRadical] = useState<RadicalBlockInfo | null>(null);
  const [detectiveMode, setDetectiveMode] = useState(false);
  const [detIdx, setDetIdx] = useState(0);
  const [detSelected, setDetSelected] = useState<string | null>(null);
  const [detSubmitted, setDetSubmitted] = useState(false);

  // Study session states
  const [sessionItems, setSessionItems] = useState<KanjiN5Item[] | null>(null);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<SessionPhase>("study");

  // Lego Builder ("build") state
  const [pickedRadicals, setPickedRadicals] = useState<string[]>([]);
  const [buildResult, setBuildResult] = useState<{ passed: boolean; message: string } | null>(
    null
  );

  // Jukugo quiz ("jukugo") state
  const [jukugoSelected, setJukugoSelected] = useState<string | null>(null);
  const [jukugoSubmitted, setJukugoSubmitted] = useState(false);

  // Canvas ("write") state
  const [strokes, setStrokes] = useState<StrokePoint[][]>([]);
  const [resetSignal, setResetSignal] = useState(0);
  const [checkResult, setCheckResult] = useState<StrokeValidationResult | null>(null);

  const grouped = useMemo(() => {
    const map = new Map<string, KanjiN5Item[]>();
    for (const k of items) {
      const list = map.get(k.group) ?? [];
      list.push(k);
      map.set(k.group, list);
    }
    return Array.from(map.entries());
  }, [items]);

  const startSession = (list: KanjiN5Item[], startIndex = 0) => {
    if (list.length === 0) return;
    setSessionItems(list);
    setIndex(startIndex);
    setPhase("study");
    setPickedRadicals([]);
    setBuildResult(null);
    setJukugoSelected(null);
    setJukugoSubmitted(false);
    setStrokes([]);
    setCheckResult(null);
    setResetSignal((s) => s + 1);
  };

  const resetToMenu = () => {
    setSessionItems(null);
    setDetectiveMode(false);
  };

  // DETECTIVE MINI-GAME MODE
  if (detectiveMode) {
    const challenge = KANJI_DETECTIVE_CHALLENGES[detIdx];
    const chosenObj = challenge.options.find((o) => o.id === detSelected);
    const isLastDet = detIdx + 1 >= KANJI_DETECTIVE_CHALLENGES.length;

    return (
      <FocusShell
        onCloseClick={() => setDetectiveMode(false)}
        progressPercent={((detIdx + (detSubmitted ? 1 : 0)) / KANJI_DETECTIVE_CHALLENGES.length) * 100}
        counterLabel={`${detIdx + 1}/${KANJI_DETECTIVE_CHALLENGES.length}`}
        centerStage={
          <div className="space-y-4">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-3">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                {challenge.badge}
              </span>
              <div className="font-jp text-[44px] font-bold text-[var(--text-primary)] leading-tight">
                {challenge.targetKanji}
              </div>
              <div className="inline-block px-3 py-1 rounded-[10px] bg-[var(--bg-surface)] text-[12px] font-semibold text-[var(--accent)]">
                Keping LEGO: {challenge.highlightedPart}
              </div>
              <p className="text-[12px] text-[var(--text-muted)]">{challenge.knownPartHint}</p>
              <p className="text-[14px] font-semibold text-[var(--text-primary)] pt-1">
                {challenge.promptId}
              </p>
            </div>

            <div className="space-y-2.5">
              {challenge.options.map((opt) => {
                const isSelected = detSelected === opt.id;
                let style =
                  "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
                if (detSubmitted) {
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
                    disabled={detSubmitted}
                    onClick={() => setDetSelected(opt.id)}
                    className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left text-[14px] font-semibold cursor-pointer transition-colors ${style}`}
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
            {detSubmitted && chosenObj ? (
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

            {!detSubmitted ? (
              <ActionButton
                disabled={!detSelected}
                onClick={() => {
                  setDetSubmitted(true);
                  if (chosenObj?.isCorrect) {
                    speakText(challenge.audioText, { lang: "ja-JP", rate: 0.95 });
                  }
                }}
              >
                Periksa Deduksi LEGO
              </ActionButton>
            ) : isLastDet ? (
              <ActionButton variant="success" onClick={() => setDetectiveMode(false)}>
                Selesai Latihan Detektif
              </ActionButton>
            ) : (
              <ActionButton
                onClick={() => {
                  setDetIdx((i) => i + 1);
                  setDetSelected(null);
                  setDetSubmitted(false);
                }}
              >
                Tantangan Berikutnya
              </ActionButton>
            )}
          </div>
        }
      />
    );
  }

  // MENU VIEW
  if (!sessionItems) {
    const familyList = selectedRadical ? getKanjiFamilyByRadical(selectedRadical.symbol) : [];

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
              {masteredSet.size}/{items.length} Kanji · Metode LEGO (Radikal &amp; Pola Bunyi)
            </p>
          </div>
        </header>

        <main className="flex-1 px-5 py-5 space-y-5">
          <ActionButton onClick={() => startSession(items, 0)}>
            <Blocks className="w-4 h-4" />
            <span>Mulai Sesi Kanji LEGO ({items.length} Karakter)</span>
          </ActionButton>

          {/* Pohon Keluarga LEGO (Radical Explorer) */}
          <section className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div>
                <div className="text-[14px] font-bold text-[var(--text-primary)]">
                  Pohon Keluarga LEGO (Blok Radikal)
                </div>
                <p className="text-[12px] text-[var(--text-muted)] mt-0.5">
                  Ketuk salah satu blok untuk melihat semua Kanji yang memakai komponen itu.
                </p>
              </div>
              <Blocks className="w-5 h-5 text-[var(--accent)] shrink-0" />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {tierRadicals.map((rad) => {
                const active = selectedRadical?.symbol === rad.symbol;
                return (
                  <button
                    key={rad.symbol}
                    type="button"
                    onClick={() =>
                      setSelectedRadical(active ? null : rad)
                    }
                    className={`h-9 px-3 rounded-[10px] border text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                      active
                        ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                        : "bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="font-jp text-[16px] font-bold">{rad.symbol}</span>
                    <span className="text-[11px] opacity-80">{rad.nameId}</span>
                  </button>
                );
              })}
            </div>

            {selectedRadical ? (
              <div className="pt-3 border-t border-[var(--border-subtle)] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="text-[13px] font-bold text-[var(--text-primary)]">
                    Blok <span className="font-jp text-[16px] text-[var(--accent)]">{selectedRadical.symbol}</span> ({selectedRadical.nameId})
                  </div>
                  {selectedRadical.phoneticReading ? (
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)]">
                      Bunyi: {selectedRadical.phoneticReading}
                    </span>
                  ) : null}
                </div>
                <p className="text-[12px] text-[var(--text-muted)]">
                  {selectedRadical.meaningHint}
                </p>

                <div className="space-y-1.5">
                  {familyList.map(({ tier: kTier, item: kItem }) => (
                    <button
                      key={kItem.id}
                      type="button"
                      onClick={() =>
                        speakText(kItem.examples[0]?.reading ?? kItem.char, {
                          lang: "ja-JP",
                          rate: 0.95,
                        })
                      }
                      className="w-full px-3 py-2 rounded-[10px] bg-[var(--bg-surface)] flex items-center justify-between text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="font-jp text-[20px] font-bold text-[var(--text-primary)]">
                          {kItem.char}
                        </span>
                        <div>
                          <div className="text-[13px] font-semibold text-[var(--text-primary)]">
                            {kItem.meaningId}{" "}
                            <span className="text-[11px] font-normal text-[var(--text-muted)]">
                              ({kTier})
                            </span>
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)]">
                            {kItem.examples.map((e) => `${e.word} (${e.reading})`).join(" · ")}
                          </div>
                        </div>
                      </div>
                      <Volume2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            ) : null}
          </section>

          {/* Mini-Game Detektif Kanji Asing */}
          <section className="p-4 rounded-[16px] bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-2.5">
            <div className="flex items-center gap-2 text-[14px] font-bold text-[var(--text-primary)]">
              <Search className="w-4 h-4 text-[var(--accent)]" />
              <span>Mini-Game: Detektif Kanji Asing</span>
            </div>
            <p className="text-[12px] text-[var(--text-muted)] leading-relaxed">
              Latih insting menebak arti &amp; bunyi Onyomi (*Keisei-moji*) kanji yang belum pernah
              dipelajari hanya bermodal keping LEGO-nya.
            </p>
            <ActionButton
              variant="secondary"
              onClick={() => {
                setDetIdx(0);
                setDetSelected(null);
                setDetSubmitted(false);
                setDetectiveMode(true);
              }}
            >
              <Sparkles className="w-4 h-4" />
              <span>Main Tantangan Detektif ({KANJI_DETECTIVE_CHALLENGES.length} Soal)</span>
            </ActionButton>
          </section>

          {/* Theme / Group List */}
          <section className="space-y-3">
            <h2 className="text-[14px] font-semibold text-[var(--text-muted)]">
              Pilih Tema atau Kanji
            </h2>
            {grouped.map(([groupName, groupItems]) => {
              const done = groupItems.filter((i) => masteredSet.has(i.id)).length;
              return (
                <div
                  key={groupName}
                  className="p-4 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[15px] font-bold text-[var(--text-primary)]">
                        {groupName}
                      </div>
                      <div className="text-[12px] text-[var(--text-muted)]">
                        {done}/{groupItems.length} karakter dikuasai
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => startSession(groupItems, 0)}
                      className="h-9 px-3 rounded-[10px] bg-[var(--accent-soft)] text-[var(--accent)] text-[12px] font-semibold cursor-pointer"
                    >
                      Latih Bab Ini
                    </button>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {groupItems.map((k, kIdx) => {
                      const isDone = masteredSet.has(k.id);
                      return (
                        <button
                          key={k.id}
                          type="button"
                          onClick={() => startSession(groupItems, kIdx)}
                          className={`relative p-2.5 rounded-[12px] border text-center cursor-pointer transition-colors ${
                            isDone
                              ? "bg-[var(--success-bg)]/50 border-[var(--success)]/40"
                              : "bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--accent)]"
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success)] absolute top-1.5 right-1.5" />
                          ) : null}
                          <div className="font-jp text-[24px] font-bold text-[var(--text-primary)] leading-tight">
                            {k.char}
                          </div>
                          <div className="text-[11px] text-[var(--text-muted)] truncate mt-0.5">
                            {k.meaningId.split("/")[0].trim()}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </section>
        </main>
      </MobileFrame>
    );
  }

  // FOCUS MODE SESSION
  const kanji = sessionItems[index];
  const canBuildLego = kanji.radicals.length >= 2;
  const legoChoices = buildLegoChoices(kanji, items);
  const jukugoQuiz = buildJukugoQuiz(kanji, items);

  const compLabel =
    kanji.compositionType === "keisei"
      ? "Pola Bunyi (Keisei-moji)"
      : kanji.compositionType === "kaii"
      ? "Rakitan Logika (Kaii-moji)"
      : "Piktograf Bentuk Alam";

  const moveToNextKanji = () => {
    if (index + 1 < sessionItems.length) {
      setIndex(index + 1);
      setPhase("study");
      setPickedRadicals([]);
      setBuildResult(null);
      setJukugoSelected(null);
      setJukugoSubmitted(false);
      setStrokes([]);
      setCheckResult(null);
      setResetSignal((s) => s + 1);
    } else {
      resetToMenu();
    }
  };

  const togglePickRadical = (symbol: string) => {
    if (buildResult?.passed) return;
    setBuildResult(null);
    setPickedRadicals((prev) =>
      prev.includes(symbol) ? prev.filter((s) => s !== symbol) : [...prev, symbol]
    );
  };

  const checkLegoBuild = () => {
    const required = new Set(kanji.radicals.map((r) => r.symbol));
    const picked = new Set(pickedRadicals);
    const exactMatch =
      required.size === picked.size && Array.from(required).every((s) => picked.has(s));

    if (exactMatch) {
      setBuildResult({
        passed: true,
        message: `Tepat! ${kanji.radicals.map((r) => r.symbol).join(" + ")} menyatu menjadi ${kanji.char} (${kanji.meaningId}).`,
      });
      speakText(kanji.examples[0]?.reading ?? kanji.char, { lang: "ja-JP", rate: 0.95 });
    } else {
      setBuildResult({
        passed: false,
        message: `Belum pas. Kanji ${kanji.char} tersusun dari ${kanji.radicals.length} keping (${kanji.radicals.map((r) => r.nameId).join(" + ")}).`,
      });
    }
  };

  const handleCheckStroke = () => {
    const res = validateKanaStrokes(strokes, kanji.strokes, false);
    setCheckResult(res);
    if (res.passed) {
      onMarkMastered(kanji.id);
      speakText(kanji.examples[0]?.reading ?? kanji.char, { lang: "ja-JP", rate: 0.95 });
    }
  };

  const phaseOrder: SessionPhase[] = isN5
    ? canBuildLego
      ? ["study", "build", "write"]
      : ["study", "jukugo", "write"]
    : canBuildLego
    ? ["study", "build", "jukugo"]
    : ["study", "jukugo"];
  const phaseStepIdx = Math.max(0, phaseOrder.indexOf(phase));
  const progressPct =
    ((index + phaseStepIdx / Math.max(1, phaseOrder.length)) / sessionItems.length) * 100;

  return (
    <FocusShell
      onCloseClick={resetToMenu}
      progressPercent={progressPct}
      counterLabel={`${index + 1}/${sessionItems.length}`}
      centerStage={
        phase === "study" ? (
          <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--accent-soft)] text-[var(--accent)] mb-2">
                {compLabel}
              </span>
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

            {/* Visual LEGO Equation */}
            <div className="pt-3 border-t border-[var(--border-subtle)] text-left space-y-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Rakitan Blok LEGO
              </div>
              <div className="p-3 rounded-[12px] bg-[var(--bg-surface)] flex flex-wrap items-center justify-center gap-1.5 text-[13px]">
                {kanji.radicals.map((rad, rIdx) => (
                  <React.Fragment key={rIdx}>
                    {rIdx > 0 ? <span className="font-bold text-[var(--text-muted)]">+</span> : null}
                    <span
                      className={`px-2.5 py-1 rounded-[8px] border text-[12px] font-medium ${
                        rad.role === "phonetic"
                          ? "bg-[var(--accent-soft)] border-[var(--accent)]/40 text-[var(--accent)]"
                          : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="font-jp font-bold mr-1">{rad.symbol}</span>
                      {rad.nameId}
                    </span>
                  </React.Fragment>
                ))}
                <span className="font-bold text-[var(--text-muted)]">=</span>
                <span className="font-jp text-[18px] font-bold text-[var(--text-primary)]">
                  {kanji.char}
                </span>
              </div>

              {kanji.phoneticBase ? (
                <div className="text-[12px] font-medium text-[var(--accent)] text-center">
                  Pola Bunyi: blok <span className="font-jp font-bold">{kanji.phoneticBase.symbol}</span>{" "}
                  memberi petunjuk bacaan Onyomi <span className="font-jp font-bold">{kanji.phoneticBase.reading}</span>
                </div>
              ) : null}

              <p className="text-[13px] text-[var(--text-muted)] leading-relaxed">
                {kanji.mnemonic}
              </p>
            </div>

            {/* Jukugo Real Words */}
            <div className="pt-3 border-t border-[var(--border-subtle)] text-left space-y-2">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                Kosakata Nyata (Jukugo)
              </div>
              {kanji.examples.map((ex, eIdx) => (
                <button
                  key={eIdx}
                  type="button"
                  onClick={() => speakText(ex.reading, { lang: "ja-JP", rate: 0.95 })}
                  className="w-full px-3 py-2 rounded-[10px] bg-[var(--bg-surface)] flex items-center justify-between text-left cursor-pointer hover:opacity-90"
                >
                  <div>
                    <span className="font-jp text-[16px] font-bold text-[var(--text-primary)]">
                      {ex.word}
                    </span>
                    <span className="text-[13px] text-[var(--text-muted)] ml-2">
                      ({ex.reading}) — {ex.meaning}
                    </span>
                  </div>
                  <Volume2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        ) : phase === "build" ? (
          <div className="space-y-4">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-3">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                Mini-Game Rakit LEGO
              </div>
              <p className="text-[14px] text-[var(--text-muted)]">
                Pilih <strong>{kanji.radicals.length} keping komponen</strong> yang merakit Kanji:
              </p>
              <div className="text-[22px] font-bold text-[var(--text-primary)]">
                “{kanji.meaningId}”
              </div>

              <div className="pt-2 flex items-center justify-center gap-2 min-h-[52px]">
                {pickedRadicals.length === 0 ? (
                  <span className="text-[13px] text-[var(--text-muted)]">
                    Ketuk keping LEGO di bawah...
                  </span>
                ) : (
                  pickedRadicals.map((sym, i) => (
                    <React.Fragment key={sym}>
                      {i > 0 ? <span className="text-[var(--text-muted)] font-bold">+</span> : null}
                      <span className="w-11 h-11 rounded-[10px] bg-[var(--accent-soft)] border border-[var(--accent)] font-jp text-[22px] font-bold text-[var(--accent)] flex items-center justify-center">
                        {sym}
                      </span>
                    </React.Fragment>
                  ))
                )}
                {buildResult?.passed ? (
                  <>
                    <span className="text-[var(--success)] font-bold">=</span>
                    <span className="w-12 h-12 rounded-[12px] bg-[var(--success-bg)] border border-[var(--success)] font-jp text-[26px] font-bold text-[var(--success)] flex items-center justify-center">
                      {kanji.char}
                    </span>
                  </>
                ) : null}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {legoChoices.map((rad) => {
                const picked = pickedRadicals.includes(rad.symbol);
                return (
                  <button
                    key={rad.symbol}
                    type="button"
                    disabled={Boolean(buildResult?.passed)}
                    onClick={() => togglePickRadical(rad.symbol)}
                    className={`min-h-[54px] px-3 py-2 rounded-[12px] border text-left flex items-center gap-2.5 cursor-pointer transition-colors ${
                      picked
                        ? "bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--accent)]"
                        : "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]"
                    }`}
                  >
                    <span className="font-jp text-[22px] font-bold shrink-0">{rad.symbol}</span>
                    <span className="text-[12px] font-medium leading-tight">{rad.nameId}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : phase === "jukugo" ? (
          <div className="space-y-4">
            <div className="p-5 rounded-[16px] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center space-y-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--accent)]">
                Uji Bacaan Kata Nyata (Jukugo)
              </div>
              <div className="font-jp text-[40px] font-bold text-[var(--text-primary)]">
                {jukugoQuiz.word}
              </div>
              <p className="text-[14px] text-[var(--text-muted)]">
                Arti: <strong className="text-[var(--text-primary)]">{jukugoQuiz.meaning}</strong>. Bagaimana cara bacanya?
              </p>
            </div>

            <div className="space-y-2.5">
              {jukugoQuiz.options.map((opt) => {
                const isSelected = jukugoSelected === opt.id;
                let style =
                  "bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-primary)]";
                if (jukugoSubmitted) {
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
                    disabled={jukugoSubmitted}
                    onClick={() => setJukugoSelected(opt.id)}
                    className={`w-full min-h-[50px] px-4 py-3 rounded-[12px] border text-left font-jp text-[16px] font-semibold cursor-pointer transition-colors ${style}`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center">
            <div className="text-center mb-3">
              <div className="text-[12px] font-semibold uppercase tracking-wide text-[var(--text-muted)]">
                {isN5 ? "Latihan Tulis Kanji" : "Latihan Tulis Opsional"} ({kanji.meaningId})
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
          <div className="space-y-2">
            <ActionButton
              onClick={() => {
                if (canBuildLego) {
                  setPhase("build");
                } else {
                  setPhase("jukugo");
                }
              }}
            >
              {canBuildLego ? "Rakit Komponen LEGO" : "Uji Bacaan Kata Nyata"}
            </ActionButton>
            {!isN5 ? (
              <button
                type="button"
                onClick={() => {
                  setPhase("write");
                  setStrokes([]);
                  setCheckResult(null);
                  setResetSignal((s) => s + 1);
                }}
                className="w-full py-2 text-[12px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <PenTool className="w-3.5 h-3.5" />
                <span>Latih Tulis di Canvas (Opsional)</span>
              </button>
            ) : null}
          </div>
        ) : phase === "build" ? (
          <div className="space-y-3">
            {buildResult ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  buildResult.passed
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {buildResult.message}
              </div>
            ) : null}

            {!buildResult?.passed ? (
              <ActionButton
                disabled={pickedRadicals.length === 0}
                onClick={checkLegoBuild}
              >
                Satukan Blok LEGO
              </ActionButton>
            ) : isN5 ? (
              <ActionButton
                variant="success"
                onClick={() => {
                  setPhase("write");
                  setStrokes([]);
                  setCheckResult(null);
                  setResetSignal((s) => s + 1);
                }}
              >
                Lanjut Tulis Goresan di Canvas
              </ActionButton>
            ) : (
              <ActionButton variant="success" onClick={() => setPhase("jukugo")}>
                Lanjut Uji Kata Majemuk (Jukugo)
              </ActionButton>
            )}
          </div>
        ) : phase === "jukugo" ? (
          <div className="space-y-3">
            {jukugoSubmitted ? (
              <div
                className={`p-3 rounded-[12px] text-[13px] font-medium ${
                  jukugoQuiz.options.find((o) => o.id === jukugoSelected)?.isCorrect
                    ? "bg-[var(--success-bg)] text-[var(--success)]"
                    : "bg-[var(--error-bg)] text-[var(--error)]"
                }`}
              >
                {jukugoQuiz.options.find((o) => o.id === jukugoSelected)?.isCorrect
                  ? `Benar! ${jukugoQuiz.word} dibaca ${jukugoQuiz.correctReading} (${jukugoQuiz.meaning}).`
                  : `Kurang tepat. Cara baca ${jukugoQuiz.word} adalah ${jukugoQuiz.correctReading}.`}
              </div>
            ) : null}

            {!jukugoSubmitted ? (
              <ActionButton
                disabled={!jukugoSelected}
                onClick={() => {
                  setJukugoSubmitted(true);
                  const ok = jukugoQuiz.options.find((o) => o.id === jukugoSelected)?.isCorrect;
                  if (ok) {
                    speakText(jukugoQuiz.correctReading, { lang: "ja-JP", rate: 0.95 });
                    if (!isN5) {
                      onMarkMastered(kanji.id);
                    }
                  }
                }}
              >
                Cek Bacaan Jukugo
              </ActionButton>
            ) : jukugoQuiz.options.find((o) => o.id === jukugoSelected)?.isCorrect ? (
              isN5 ? (
                <ActionButton
                  variant="success"
                  onClick={() => {
                    setPhase("write");
                    setStrokes([]);
                    setCheckResult(null);
                    setResetSignal((s) => s + 1);
                  }}
                >
                  Lanjut Tulis di Canvas
                </ActionButton>
              ) : (
                <div className="space-y-2">
                  <ActionButton variant="success" onClick={moveToNextKanji}>
                    {index + 1 < sessionItems.length ? "Kanji Berikutnya" : "Selesai Modul"}
                  </ActionButton>
                  <button
                    type="button"
                    onClick={() => {
                      setPhase("write");
                      setStrokes([]);
                      setCheckResult(null);
                      setResetSignal((s) => s + 1);
                    }}
                    className="w-full py-1.5 text-[12px] font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    Atau coba tulis di Canvas (Opsional)
                  </button>
                </div>
              )
            ) : (
              <ActionButton
                variant="secondary"
                onClick={() => {
                  setJukugoSelected(null);
                  setJukugoSubmitted(false);
                }}
              >
                Coba Pilih Lagi
              </ActionButton>
            )}
          </div>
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
              <div className="space-y-2">
                <ActionButton onClick={handleCheckStroke} disabled={strokes.length === 0}>
                  Periksa Goresan Kanji
                </ActionButton>
                {!isN5 ? (
                  <ActionButton variant="ghost" onClick={moveToNextKanji}>
                    Lewati Canvas &amp; Lanjut
                  </ActionButton>
                ) : null}
              </div>
            ) : checkResult.passed ? (
              <ActionButton variant="success" onClick={moveToNextKanji}>
                {index + 1 < sessionItems.length ? "Kanji Berikutnya" : "Selesai Modul"}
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
        )
      }
    />
  );
}
