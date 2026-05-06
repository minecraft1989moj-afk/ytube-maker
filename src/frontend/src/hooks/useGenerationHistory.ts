import type { HistoryEntry, Suggestion, TitleLength, Tone } from "@/types";
import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "yt_generation_history";
const MAX_ENTRIES = 50;

function loadHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

function saveHistory(entries: HistoryEntry[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch {
    // storage full, ignore
  }
}

export function useGenerationHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(loadHistory);

  useEffect(() => {
    saveHistory(history);
  }, [history]);

  const addEntry = useCallback(
    (params: {
      topic: string;
      tone: Tone;
      titleLength: TitleLength;
      suggestions: Suggestion[];
    }) => {
      const entry: HistoryEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        topic: params.topic,
        tone: params.tone,
        titleLength: params.titleLength,
        suggestions: params.suggestions,
        createdAt: Date.now(),
      };
      setHistory((prev) => [entry, ...prev].slice(0, MAX_ENTRIES));
      return entry;
    },
    [],
  );

  const removeEntry = useCallback((id: string) => {
    setHistory((prev) => prev.filter((e) => e.id !== id));
  }, []);

  const clearHistory = useCallback(() => {
    setHistory([]);
  }, []);

  return { history, addEntry, removeEntry, clearHistory };
}
