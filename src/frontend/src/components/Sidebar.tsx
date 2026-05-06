import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { HistoryEntry } from "@/types";
import { TONE_LABELS } from "@/types";
import { ChevronLeft, ChevronRight, Clock, Trash2, X } from "lucide-react";

interface SidebarProps {
  history: HistoryEntry[];
  selectedId: string | null;
  onSelect: (entry: HistoryEntry) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
  collapsed: boolean;
  onToggle: () => void;
  isMobile: boolean;
}

function formatTime(ts: number): string {
  const d = new Date(ts);
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function Sidebar({
  history,
  selectedId,
  onSelect,
  onRemove,
  onClear,
  collapsed,
  onToggle,
  isMobile,
}: SidebarProps) {
  if (isMobile && collapsed) return null;

  return (
    <aside
      className={[
        "flex flex-col bg-card border-r border-border transition-smooth relative",
        isMobile
          ? "fixed inset-0 z-40 w-full"
          : collapsed
            ? "w-12"
            : "w-72 min-w-[18rem]",
      ].join(" ")}
      data-ocid="sidebar.panel"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border min-h-[52px]">
        {!collapsed && (
          <div className="flex items-center gap-2 min-w-0">
            <Clock className="w-4 h-4 text-primary shrink-0" />
            <span className="font-display font-semibold text-sm text-foreground truncate">
              Recent Generations
            </span>
          </div>
        )}
        {isMobile ? (
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto shrink-0 h-8 w-8"
            onClick={onToggle}
            aria-label="Close sidebar"
            data-ocid="sidebar.close_button"
          >
            <X className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="icon"
            className="ml-auto shrink-0 h-8 w-8"
            onClick={onToggle}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            data-ocid="sidebar.toggle"
          >
            {collapsed ? (
              <ChevronRight className="w-4 h-4" />
            ) : (
              <ChevronLeft className="w-4 h-4" />
            )}
          </Button>
        )}
      </div>

      {/* Collapsed icon strip */}
      {!isMobile && collapsed && (
        <div className="flex-1 flex flex-col items-center py-4 gap-1">
          {history.slice(0, 8).map((entry) => (
            <button
              type="button"
              key={entry.id}
              onClick={() => onSelect(entry)}
              className="w-8 h-8 rounded-sm bg-muted hover:bg-primary/10 flex items-center justify-center transition-smooth text-xs font-display font-bold text-muted-foreground hover:text-primary"
              title={entry.topic}
              data-ocid="sidebar.collapsed_item"
            >
              {entry.topic.charAt(0).toUpperCase()}
            </button>
          ))}
        </div>
      )}

      {/* Full list */}
      {(isMobile || !collapsed) && (
        <>
          <ScrollArea className="flex-1">
            {history.length === 0 ? (
              <div
                className="flex flex-col items-center justify-center py-12 px-4 text-center"
                data-ocid="sidebar.empty_state"
              >
                <Clock className="w-8 h-8 text-muted-foreground mb-3" />
                <p className="text-sm font-medium text-muted-foreground">
                  No generations yet
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Your history will appear here
                </p>
              </div>
            ) : (
              <ul className="p-2 space-y-1">
                {history.map((entry, idx) => (
                  <li key={entry.id} className="flex items-stretch gap-1">
                    <button
                      type="button"
                      className={[
                        "flex-1 text-left rounded-sm p-2.5 cursor-pointer transition-smooth min-w-0",
                        selectedId === entry.id
                          ? "bg-primary/10 border border-primary/30"
                          : "hover:bg-muted/60 border border-transparent",
                      ].join(" ")}
                      onClick={() => onSelect(entry)}
                      data-ocid={`sidebar.item.${idx + 1}`}
                    >
                      <p className="text-sm font-medium text-foreground truncate leading-snug">
                        {entry.topic}
                      </p>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <Badge
                          variant="secondary"
                          className="text-[10px] px-1.5 py-0 h-4 leading-none"
                        >
                          {TONE_LABELS[entry.tone].split(" ")[0]}
                        </Badge>
                        <span className="text-[10px] text-muted-foreground">
                          {formatTime(entry.createdAt)}
                        </span>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(entry.id)}
                      className="shrink-0 flex items-center justify-center w-7 text-muted-foreground hover:text-destructive transition-smooth opacity-30 hover:opacity-100 focus:opacity-100"
                      aria-label="Remove entry"
                      data-ocid={`sidebar.delete_button.${idx + 1}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>

          {history.length > 0 && (
            <div className="p-2 border-t border-border">
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-muted-foreground hover:text-destructive text-xs h-7"
                onClick={onClear}
                data-ocid="sidebar.clear_button"
              >
                <Trash2 className="w-3 h-3 mr-1.5" />
                Clear all history
              </Button>
            </div>
          )}
        </>
      )}
    </aside>
  );
}
