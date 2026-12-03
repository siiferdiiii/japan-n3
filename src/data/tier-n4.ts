import { KANJI_N4_PART_1 } from "@/data/n4/kanji-n4-1";
import { KANJI_N4_PART_2 } from "@/data/n4/kanji-n4-2";
import { GRAMMAR_N4_PART_1 } from "@/data/n4/grammar-n4-1";
import { GRAMMAR_N4_PART_2 } from "@/data/n4/grammar-n4-2";
import { JLPT_N4_QUESTIONS, JLPT_N4_SECTIONS } from "@/data/n4/exam-n4";
import { DOKKAI_N4_DATA } from "@/data/n4/dokkai-n4";

export const KANJI_N4_DATA = [...KANJI_N4_PART_1, ...KANJI_N4_PART_2];
export const GRAMMAR_N4_DATA = [...GRAMMAR_N4_PART_1, ...GRAMMAR_N4_PART_2];
export { JLPT_N4_SECTIONS, JLPT_N4_QUESTIONS, DOKKAI_N4_DATA };
