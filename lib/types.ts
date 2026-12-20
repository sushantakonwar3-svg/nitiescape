export type SourceChoice = "both" | "gita" | "arthashastra";

export interface Passage {
  citation: string;
  passage: string;
  teaching: string;
  application: string;
}

export interface Step {
  title: string;
  detail: string;
}

export interface Reading {
  title: string;
  summary: string;
  gita: Passage;
  arthashastra: Passage;
  steps: Step[];
  reflection: string;
}

export interface GuideResponse {
  reading: Reading;
  meta: {
    demo: boolean;
    model: string | null;
    source: SourceChoice;
  };
}

export interface ErrorResponse {
  error: string;
}

export const SOURCE_CHOICES: { value: SourceChoice; label: string }[] = [
  { value: "both", label: "Both texts" },
  { value: "gita", label: "Bhagavad Gita" },
  { value: "arthashastra", label: "Arthashastra" },
];

export const MAX_QUESTION_LENGTH = 600;
export const MIN_QUESTION_LENGTH = 10;
