import { useCallback, useState } from "react";
import { toast } from "sonner";

export function useCopyToClipboard() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const copy = useCallback(
    async (text: string, id?: string, label?: string) => {
      try {
        await navigator.clipboard.writeText(text);
        const resolvedId = id ?? text.slice(0, 20);
        setCopiedId(resolvedId);
        toast.success(label ? `${label} copied!` : "Copied to clipboard!", {
          duration: 3000,
        });
        setTimeout(() => setCopiedId(null), 2000);
      } catch {
        toast.error("Failed to copy. Please try again.");
      }
    },
    [],
  );

  const isCopied = useCallback((id: string) => copiedId === id, [copiedId]);

  return { copy, isCopied };
}
