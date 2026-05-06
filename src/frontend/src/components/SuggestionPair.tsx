import { SuggestionCard } from "@/components/SuggestionCard";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import type { Suggestion } from "@/types";
import { CheckCheck, ClipboardList } from "lucide-react";

interface SuggestionPairProps {
  suggestion: Suggestion;
  index: number;
}

export function SuggestionPair({ suggestion, index }: SuggestionPairProps) {
  const { copy, isCopied } = useCopyToClipboard();
  const bothCopied = isCopied(`both-${suggestion.id}`);
  const bothText = `${suggestion.title}\n\n${suggestion.description}`;

  return (
    <div
      className="flex flex-col gap-2"
      data-ocid={`suggestion.pair.${index + 1}`}
    >
      <SuggestionCard suggestion={suggestion} index={index} />
      <Button
        variant="outline"
        size="sm"
        className="w-full h-8 text-xs gap-1.5 border-dashed hover:border-primary hover:text-primary transition-smooth"
        onClick={() =>
          copy(bothText, `both-${suggestion.id}`, "Title + Description")
        }
        data-ocid={`suggestion.copy_both.${index + 1}`}
      >
        {bothCopied ? (
          <CheckCheck className="w-3.5 h-3.5" />
        ) : (
          <ClipboardList className="w-3.5 h-3.5" />
        )}
        {bothCopied ? "Copied Both!" : "Copy Title + Description"}
      </Button>
    </div>
  );
}
