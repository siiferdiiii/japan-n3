import { VocabCard } from "@/types/learning";
import { VOCAB_DASAR } from "@/data/vocab-dasar";
import { VOCAB_N5 } from "@/data/vocab-n5";
import { VOCAB_N4 } from "@/data/vocab-n4";
import { VOCAB_N3 } from "@/data/vocab-n3";
import importedJlpt from "@/data/generated/jlpt-vocab.json";

const CURATED_CARDS: VocabCard[] = [
  ...VOCAB_DASAR,
  ...VOCAB_N5,
  ...VOCAB_N4,
  ...VOCAB_N3,
];

const curatedJapaneseSet = new Set(CURATED_CARDS.map((c) => c.japanese));

const GENERATED_CARDS: VocabCard[] = (importedJlpt as VocabCard[]).filter(
  (c) => !curatedJapaneseSet.has(c.japanese)
);

export const VOCAB_CARDS: VocabCard[] = [...CURATED_CARDS, ...GENERATED_CARDS];
