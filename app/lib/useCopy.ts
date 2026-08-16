"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";

export interface UseCopyReturn {
  copiedId: string | number | null;
  copy: (id: string | number, text: string, label?: string) => Promise<boolean>;
  isCopied: (id: string | number) => boolean;
}

/**
 * Standardized clipboard copy hook with toast notification and timing feedback.
 * @param timeout Duration in ms to keep the copied state active (default: 1800ms)
 */
export function useCopy(timeout: number = 1800): UseCopyReturn {
  const [copiedId, setCopiedId] = useState<string | number | null>(null);

  const copy = useCallback(
    async (id: string | number, text: string, label?: string): Promise<boolean> => {
      try {
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          await navigator.clipboard.writeText(text);
        } else {
          // Fallback for older browsers
          const textArea = document.createElement("textarea");
          textArea.value = text;
          textArea.style.position = "fixed";
          textArea.style.opacity = "0";
          document.body.appendChild(textArea);
          textArea.focus();
          textArea.select();
          document.execCommand("copy");
          document.body.removeChild(textArea);
        }

        setCopiedId(id);
        toast.success(label ? `${label} copied! ✨` : "Copied to clipboard ✨");

        window.setTimeout(() => {
          setCopiedId((current) => (current === id ? null : current));
        }, timeout);

        return true;
      } catch (err) {
        toast.error("Failed to copy. Please try again.");
        return false;
      }
    },
    [timeout]
  );

  const isCopied = useCallback(
    (id: string | number): boolean => copiedId === id,
    [copiedId]
  );

  return { copiedId, copy, isCopied };
}
