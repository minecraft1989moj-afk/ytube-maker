import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { TitleLength, Tone } from "@/types";
import { TONE_OPTIONS } from "@/types";
import { Loader2, Sparkles } from "lucide-react";

interface GeneratorFormProps {
  topic: string;
  tone: Tone;
  titleLength: TitleLength;
  isLoading: boolean;
  onTopicChange: (v: string) => void;
  onToneChange: (v: Tone) => void;
  onLengthChange: (v: TitleLength) => void;
  onGenerate: () => void;
}

export function GeneratorForm({
  topic,
  tone,
  titleLength,
  isLoading,
  onTopicChange,
  onToneChange,
  onLengthChange,
  onGenerate,
}: GeneratorFormProps) {
  function handleKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && topic.trim()) onGenerate();
  }

  return (
    <section className="bg-card border border-border rounded-md p-5 shadow-sm">
      <div className="flex flex-wrap gap-4 items-end">
        {/* Topic */}
        <div className="flex-1 min-w-[200px] space-y-1.5">
          <Label
            htmlFor="topic"
            className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
          >
            Video Topic or Keywords
          </Label>
          <Input
            id="topic"
            placeholder="e.g., Cooking Italian Pasta, Reviewing New Smartphone"
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            onKeyDown={handleKeyDown}
            className="h-10 text-sm"
            autoFocus
            data-ocid="generator.topic_input"
          />
        </div>

        {/* Tone */}
        <div className="space-y-1.5 min-w-[180px]">
          <Label
            htmlFor="tone-select"
            className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
          >
            Tone / Style
          </Label>
          <Select value={tone} onValueChange={(v) => onToneChange(v as Tone)}>
            <SelectTrigger
              id="tone-select"
              className="h-10 text-sm"
              data-ocid="generator.tone_select"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {TONE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Title length */}
        <div className="space-y-1.5">
          <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Title Length
          </Label>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={40}
              max={80}
              step={10}
              value={titleLength}
              onChange={(e) =>
                onLengthChange(Number(e.target.value) as TitleLength)
              }
              aria-label="Title length"
              className="w-32 accent-primary"
              data-ocid="generator.length_slider"
            />
            <span className="text-sm font-display font-semibold text-primary tabular-nums w-6 text-right">
              {titleLength}
            </span>
          </div>
          <div className="flex justify-between text-[10px] text-muted-foreground w-32">
            <span>40</span>
            <span>60</span>
            <span>80</span>
          </div>
        </div>

        {/* Generate button */}
        <Button
          className="btn-primary h-10 gap-2 shrink-0 px-5"
          onClick={onGenerate}
          disabled={!topic.trim() || isLoading}
          data-ocid="generator.submit_button"
        >
          {isLoading ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Sparkles className="w-4 h-4" />
          )}
          {isLoading ? "Generating..." : "Generate Suggestions"}
        </Button>
      </div>
    </section>
  );
}
