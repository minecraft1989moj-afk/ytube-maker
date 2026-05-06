import { createActor } from "@/backend";
import {
  TitleLength as BackendTitleLength,
  Tone as BackendTone,
} from "@/backend";
import { EmptyState } from "@/components/EmptyState";
import { GeneratorForm } from "@/components/GeneratorForm";
import { SuggestionPair } from "@/components/SuggestionPair";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useHistoryContext } from "@/contexts/HistoryContext";
import type { Suggestion, TitleLength, Tone } from "@/types";
import { TONE_OPTIONS } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { Zap } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

/** Map frontend numeric length → backend enum */
function toBackendLength(n: TitleLength): BackendTitleLength {
  if (n <= 45) return BackendTitleLength.short_;
  if (n <= 65) return BackendTitleLength.medium;
  return BackendTitleLength.long_;
}

/** Map frontend tone string → backend enum (all 5 distinct) */
function toBackendTone(t: Tone): BackendTone {
  const map: Record<Tone, BackendTone> = {
    catchy: BackendTone.clickbait,
    informational: BackendTone.professional,
    clickbait: BackendTone.casual,
    professional: BackendTone.inspirational,
    funny: BackendTone.humorous,
  };
  return map[t] ?? BackendTone.casual;
}

function SkeletonCard({ index }: { index: number }) {
  return (
    <div
      className="bg-card border border-border rounded-md p-4"
      data-ocid="suggestion.loading_state"
      aria-label={`Loading suggestion ${index + 1}`}
    >
      <Skeleton className="h-3 w-12 mb-3" />
      <Skeleton className="h-5 w-full mb-1.5" />
      <Skeleton className="h-5 w-4/5 mb-4" />
      <div className="flex gap-2">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-16" />
      </div>
      <div className="h-px bg-border my-3" />
      <Skeleton className="h-3 w-20 mb-2" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-full mb-1" />
      <Skeleton className="h-4 w-3/4 mb-4" />
      <div className="flex gap-2">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-8 w-16" />
      </div>
    </div>
  );
}

export function GeneratorPage() {
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState<Tone>("catchy");
  const [titleLength, setTitleLength] = useState<TitleLength>(60);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasGenerated, setHasGenerated] = useState(false);

  const {
    history,
    addEntry,
    selectedId: contextSelectedId,
    setSelectedId: setContextSelectedId,
  } = useHistoryContext();
  const { actor, isFetching } = useActor(createActor);

  /** When a sidebar history item is selected, reload its suggestions */
  useEffect(() => {
    if (!contextSelectedId) return;
    const entry = history.find((e) => e.id === contextSelectedId);
    if (!entry) return;
    setTopic(entry.topic);
    setTone(entry.tone);
    setTitleLength(entry.titleLength);
    setSuggestions(entry.suggestions);
    setHasGenerated(true);
  }, [contextSelectedId, history]);

  const handleGenerate = useCallback(async () => {
    if (!topic.trim()) return;
    setIsLoading(true);
    setHasGenerated(false);
    setSuggestions([]);
    setContextSelectedId(null);

    try {
      let titles: string[] = [];
      let descriptions: string[] = [];

      if (actor && !isFetching) {
        const result = await actor.generate({
          topic: topic.trim(),
          tone: toBackendTone(tone),
          titleLength: toBackendLength(titleLength),
        });
        titles = result.titles;
        descriptions = result.descriptions;
      } else {
        throw new Error("Backend not available");
      }

      const count = Math.min(titles.length, descriptions.length, 3);
      const newSuggestions: Suggestion[] = Array.from(
        { length: count },
        (_, i) => ({
          id: `${Date.now()}-${i}`,
          title: titles[i] ?? "",
          description: descriptions[i] ?? "",
        }),
      );

      setSuggestions(newSuggestions);
      addEntry({
        topic: topic.trim(),
        tone,
        titleLength,
        suggestions: newSuggestions,
      });
      setHasGenerated(true);
    } catch {
      // Keep hasGenerated false so empty state stays visible
    } finally {
      setIsLoading(false);
    }
  }, [
    topic,
    tone,
    titleLength,
    actor,
    isFetching,
    addEntry,
    setContextSelectedId,
  ]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <GeneratorForm
        topic={topic}
        tone={tone}
        titleLength={titleLength}
        isLoading={isLoading}
        onTopicChange={setTopic}
        onToneChange={setTone}
        onLengthChange={setTitleLength}
        onGenerate={handleGenerate}
      />

      {isLoading && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[0, 1, 2].map((i) => (
            <SkeletonCard key={i} index={i} />
          ))}
        </div>
      )}

      {!isLoading && hasGenerated && suggestions.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Zap className="w-4 h-4 text-primary" />
            <h2 className="font-display font-semibold text-sm text-foreground">
              {suggestions.length} Suggestions Generated
            </h2>
            <Badge variant="secondary" className="text-[10px]">
              {TONE_OPTIONS.find((o) => o.value === tone)?.label}
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {suggestions.map((s, i) => (
              <SuggestionPair key={s.id} suggestion={s} index={i} />
            ))}
          </div>
        </div>
      )}

      {!isLoading && !hasGenerated && <EmptyState />}
    </div>
  );
}
