import { FuriganaSegment } from "@/types/learning";
import { PRACTICE_TASK_PACKS } from "@/data/practice-tasks";
import { JLPT_N5_QUESTIONS } from "@/data/jlpt-n5-exam";
import { JLPT_N4_QUESTIONS } from "@/data/tier-n4";
import { JLPT_N3_QUESTIONS } from "@/data/tier-n3";
import { READING_EXAM_QUESTIONS } from "@/data/reading";

export interface MistakeQuestionItem {
  id: string;
  sourceLabel: string;
  promptId: string;
  promptJp?: string;
  promptSegments?: FuriganaSegment[];
  passageSegments?: FuriganaSegment[];
  audioText?: string;
  options: {
    id: string;
    label: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

function buildMistakeRegistry(): Map<string, MistakeQuestionItem> {
  const map = new Map<string, MistakeQuestionItem>();

  for (const pack of PRACTICE_TASK_PACKS) {
    for (const q of pack.questions) {
      map.set(q.id, {
        id: q.id,
        sourceLabel: pack.levelBadge,
        promptId: q.promptId,
        promptJp: q.promptJp,
        audioText: q.audioText,
        options: q.options,
        explanation: q.explanation,
      });
    }
  }

  for (const q of READING_EXAM_QUESTIONS) {
    map.set(q.id, {
      id: q.id,
      sourceLabel: "Level 2 Ujian",
      promptId: q.questionText,
      promptSegments: q.segments,
      audioText: q.audioText,
      options: q.options,
      explanation: q.explanation,
    });
  }

  const jlptGroups: { label: string; list: typeof JLPT_N5_QUESTIONS }[] = [
    { label: "Simulasi N5", list: JLPT_N5_QUESTIONS },
    { label: "Simulasi N4", list: JLPT_N4_QUESTIONS },
    { label: "Simulasi N3", list: JLPT_N3_QUESTIONS },
  ];

  for (const grp of jlptGroups) {
    for (const q of grp.list) {
      map.set(q.id, {
        id: q.id,
        sourceLabel: grp.label,
        promptId: q.promptId,
        promptSegments: q.promptSegments,
        passageSegments: q.passageSegments,
        audioText: q.audioText,
        options: q.options,
        explanation: q.explanation,
      });
    }
  }

  return map;
}

const REGISTRY = buildMistakeRegistry();

export function getMistakeQuestions(ids: string[]): MistakeQuestionItem[] {
  const result: MistakeQuestionItem[] = [];
  for (const id of ids) {
    const item = REGISTRY.get(id);
    if (item) result.push(item);
  }
  return result;
}
