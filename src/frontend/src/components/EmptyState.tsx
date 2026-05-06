import { Sparkles } from "lucide-react";

export function EmptyState() {
  return (
    <div
      className="flex flex-col items-center justify-center py-20 text-center"
      data-ocid="generator.empty_state"
    >
      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5">
        <Sparkles className="w-7 h-7 text-primary" />
      </div>
      <h2 className="font-display font-bold text-xl text-foreground mb-2">
        Generate Your First Suggestions
      </h2>
      <p className="text-sm text-muted-foreground max-w-sm">
        Enter your video topic, choose a tone, and hit{" "}
        <strong className="text-foreground">Generate Suggestions</strong> to get
        three tailored title and description combos.
      </p>
      <div className="mt-8 flex items-center gap-6 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-sm bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px]">
            3
          </span>
          Title options
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-sm bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px]">
            3
          </span>
          Description options
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-5 h-5 rounded-sm bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px]">
            1
          </span>
          Click to copy
        </div>
      </div>
    </div>
  );
}
