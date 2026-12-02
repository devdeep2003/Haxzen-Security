"use client";

import { useState } from "react";

type ShowMoreProps = {
  text: string;
};

/**
 * Clamps a short paragraph and reveals the rest on click.
 * The extra lines are the remainder of the copy visible in the Home screenshot.
 * There is no separate long description yet.
 */
export function ShowMore({ text }: ShowMoreProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div>
      <p
        className={
          expanded
            ? "text-sm leading-6 text-ink/80"
            : "line-clamp-4 text-sm leading-6 text-ink/80"
        }
      >
        {text}
      </p>
      <button
        type="button"
        onClick={() => setExpanded((current) => !current)}
        className="mt-3 text-sm font-medium text-white/80 transition-colors hover:text-white hover:underline"
        aria-expanded={expanded}
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </div>
  );
}
