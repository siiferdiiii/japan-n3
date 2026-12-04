import { KANJI_N3_PART_1 } from "@/data/n3/kanji-n3-1";
import { KANJI_N3_PART_2 } from "@/data/n3/kanji-n3-2";
import { KANJI_N3_PART_3 } from "@/data/n3/kanji-n3-3";
import { KANJI_N3_PART_4 } from "@/data/n3/kanji-n3-4";
import { GRAMMAR_N3_PART_1 } from "@/data/n3/grammar-n3-1";
import { GRAMMAR_N3_PART_2 } from "@/data/n3/grammar-n3-2";
import { JLPT_N3_QUESTIONS, JLPT_N3_SECTIONS } from "@/data/n3/exam-n3";
import { DOKKAI_N3_DATA } from "@/data/n3/dokkai-n3";

export const KANJI_N3_DATA = [
  ...KANJI_N3_PART_1,
  ...KANJI_N3_PART_2,
  ...KANJI_N3_PART_3,
  ...KANJI_N3_PART_4,
];

export const GRAMMAR_N3_DATA = [...GRAMMAR_N3_PART_1, ...GRAMMAR_N3_PART_2];

export { JLPT_N3_SECTIONS, JLPT_N3_QUESTIONS, DOKKAI_N3_DATA };
