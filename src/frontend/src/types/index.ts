export type Tone =
  | "catchy"
  | "informational"
  | "clickbait"
  | "professional"
  | "funny";
export type TitleLength = 40 | 50 | 60 | 70 | 80;

export interface GenerationRequest {
  topic: string;
  tone: Tone;
  titleLength: TitleLength;
  additionalContext?: string;
}

export interface Suggestion {
  title: string;
  description: string;
  id: string;
}

export interface Suggestions {
  items: Suggestion[];
  requestedAt: number;
}

export interface HistoryEntry {
  id: string;
  topic: string;
  tone: Tone;
  titleLength: TitleLength;
  suggestions: Suggestion[];
  createdAt: number;
}

export const TONE_LABELS: Record<Tone, string> = {
  catchy: "Catchy & Engaging",
  informational: "Informational & Clear",
  clickbait: "Clickbait & Buzzworthy",
  professional: "Professional & Expert",
  funny: "Funny & Entertaining",
};

export const TONE_OPTIONS: { value: Tone; label: string }[] = Object.entries(
  TONE_LABELS,
).map(([value, label]) => ({ value: value as Tone, label }));
