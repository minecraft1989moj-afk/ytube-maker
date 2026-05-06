import { useGenerationHistory } from "@/hooks/useGenerationHistory";
import type { HistoryEntry } from "@/types";
import { type ReactNode, createContext, useContext, useState } from "react";

interface HistoryContextValue {
  history: HistoryEntry[];
  addEntry: ReturnType<typeof useGenerationHistory>["addEntry"];
  removeEntry: (id: string) => void;
  clearHistory: () => void;
  selectedId: string | null;
  setSelectedId: (id: string | null) => void;
}

const HistoryContext = createContext<HistoryContextValue | null>(null);

export function HistoryProvider({ children }: { children: ReactNode }) {
  const { history, addEntry, removeEntry, clearHistory } =
    useGenerationHistory();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <HistoryContext.Provider
      value={{
        history,
        addEntry,
        removeEntry,
        clearHistory,
        selectedId,
        setSelectedId,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
}

export function useHistoryContext(): HistoryContextValue {
  const ctx = useContext(HistoryContext);
  if (!ctx) {
    throw new Error("useHistoryContext must be used inside HistoryProvider");
  }
  return ctx;
}
