import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/useCopyToClipboard";
import type { Suggestion } from "@/types";
import { Bookmark, CheckCheck, Clipboard } from "lucide-react";
import { useState } from "react";

interface SuggestionCardProps {
  suggestion: Suggestion;
  index: number;
}

export function SuggestionCard({ suggestion, index }: SuggestionCardProps) {
  const { copy, isCopied } = useCopyToClipboard();
  const [savedTitle, setSavedTitle] = useState(false);
  const [savedDesc, setSavedDesc] = useState(false);

  const titleCopied = isCopied(`title-${suggestion.id}`);
  const descCopied = isCopied(`desc-${suggestion.id}`);

  return (
    <div
      className="bg-card border border-border rounded-md overflow-hidden card-elevated"
      data-ocid={`suggestion.card.${index + 1}`}
    >
      {/* Title section */}
      <div className="p-4 pb-3">
        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          Card {index + 1}
        </p>
        <h3 className="font-display font-bold text-foreground text-lg leading-snug mb-3">
          {suggestion.title}
        </h3>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="btn-primary text-xs h-8 gap-1.5"
            onClick={() =>
              copy(suggestion.title, `title-${suggestion.id}`, "Title")
            }
            data-ocid={`suggestion.copy_title.${index + 1}`}
          >
            {titleCopied ? (
              <CheckCheck className="w-3.5 h-3.5" />
            ) : (
              <Clipboard className="w-3.5 h-3.5" />
            )}
            {titleCopied ? "Copied!" : "Copy Title"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`h-8 text-xs gap-1.5 transition-smooth ${
              savedTitle
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setSavedTitle((p) => !p)}
            data-ocid={`suggestion.save_title.${index + 1}`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${savedTitle ? "fill-primary" : ""}`}
            />
            {savedTitle ? "Saved" : "Save"}
          </Button>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-border mx-4" />

      {/* Description section */}
      <div className="p-4 pt-3">
        <p className="text-xs font-semibold text-muted-foreground mb-2">
          Description
        </p>
        <p className="text-sm text-foreground leading-relaxed mb-3">
          {suggestion.description}
        </p>
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            className="btn-primary text-xs h-8 gap-1.5"
            onClick={() =>
              copy(
                suggestion.description,
                `desc-${suggestion.id}`,
                "Description",
              )
            }
            data-ocid={`suggestion.copy_description.${index + 1}`}
          >
            {descCopied ? (
              <CheckCheck className="w-3.5 h-3.5" />
            ) : (
              <Clipboard className="w-3.5 h-3.5" />
            )}
            {descCopied ? "Copied!" : "Copy Description"}
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`h-8 text-xs gap-1.5 transition-smooth ${
              savedDesc
                ? "text-primary"
                : "text-muted-foreground hover:text-foreground"
            }`}
            onClick={() => setSavedDesc((p) => !p)}
            data-ocid={`suggestion.save_desc.${index + 1}`}
          >
            <Bookmark
              className={`w-3.5 h-3.5 ${savedDesc ? "fill-primary" : ""}`}
            />
            {savedDesc ? "Saved" : "Save"}
          </Button>
        </div>
      </div>
    </div>
  );
}
