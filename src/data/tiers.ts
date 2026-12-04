import { DokkaiPassage, GrammarN5Lesson, JlptQuestion, JlptSectionId, KanjiN5Item } from "@/types/learning";
import {
  DOKKAI_N4_DATA,
  GRAMMAR_N4_DATA,
  JLPT_N4_QUESTIONS,
  JLPT_N4_SECTIONS,
  KANJI_N4_DATA,
} from "@/data/tier-n4";
import {
  DOKKAI_N3_DATA,
  GRAMMAR_N3_DATA,
  JLPT_N3_QUESTIONS,
  JLPT_N3_SECTIONS,
  KANJI_N3_DATA,
} from "@/data/tier-n3";

export type UpperTierId = "n4" | "n3";

export interface TierConfig {
  id: UpperTierId;
  title: string;
  subtitle: string;
  basePath: string;
  kanji: KanjiN5Item[];
  grammar: GrammarN5Lesson[];
  dokkai?: DokkaiPassage[];
  examSections: {
    id: JlptSectionId;
    title: string;
    subtitle: string;
    durationSeconds: number;
  }[];
  examQuestions: JlptQuestion[];
}

export const TIER_CONFIGS: Record<UpperTierId, TierConfig> = {
  n4: {
    id: "n4",
    title: "Tier JLPT N4 — Menengah Awal",
    subtitle: "200 Kanji N4, 83 Bunpou, Dokkai & Simulasi 48 Soal",
    basePath: "/n4",
    kanji: KANJI_N4_DATA,
    grammar: GRAMMAR_N4_DATA,
    dokkai: DOKKAI_N4_DATA,
    examSections: JLPT_N4_SECTIONS,
    examQuestions: JLPT_N4_QUESTIONS,
  },
  n3: {
    id: "n3",
    title: "Tier JLPT N3 — Menengah",
    subtitle: "350 Kanji N3, 84 Bunpou, Dokkai & Simulasi 48 Soal",
    basePath: "/n3",
    kanji: KANJI_N3_DATA,
    grammar: GRAMMAR_N3_DATA,
    dokkai: DOKKAI_N3_DATA,
    examSections: JLPT_N3_SECTIONS,
    examQuestions: JLPT_N3_QUESTIONS,
  },
};
