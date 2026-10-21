import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

import Link from "next/link";
import React from "react";

/**
 * Utility for combining Tailwind classes cleanly with clsx and tailwind-merge.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Parses markdown [label](href) links inside text strings into Next.js <Link> elements.
 */
export function formatTextWithLinks(text: string): React.ReactNode {
  if (!text || !text.includes("[")) return text;
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.substring(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const isExternal = href.startsWith("http://") || href.startsWith("https://");
    parts.push(
      React.createElement(
        isExternal ? "a" : Link,
        {
          key: `${href}-${match.index}`,
          href: href,
          className:
            "text-fuchsia-400 hover:text-fuchsia-300 underline underline-offset-4 font-medium transition-colors",
          ...(isExternal ? { target: "_blank", rel: "noopener" } : {}),
        },
        label
      )
    );
    lastIndex = linkRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.substring(lastIndex));
  }

  return parts.length > 0 ? parts : text;
}
