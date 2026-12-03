import { KanjiN5Item } from "@/types/learning";
import { KANJI_N5_PART_1 } from "@/data/n5/kanji-n5-1";
import { KANJI_N5_PART_2 } from "@/data/n5/kanji-n5-2";

export const KANJI_N5_DATA: KanjiN5Item[] = [
  ...KANJI_N5_PART_1,
  ...KANJI_N5_PART_2,
];
