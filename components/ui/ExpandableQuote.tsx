"use client";

import { useId, useState } from "react";

const COLLAPSE_THRESHOLD = 260;

export function ExpandableQuote({ quote }: { quote: string }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  const isLong = quote.length > COLLAPSE_THRESHOLD;

  return (
    <>
      <p
        id={id}
        className={`relative text-lg leading-relaxed text-muted ${
          isLong && !expanded ? "line-clamp-5" : ""
        }`}
      >
        {quote}
      </p>
      {isLong ? (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded((value) => !value)}
          className="mt-3 cursor-pointer self-start text-sm font-medium text-fg underline underline-offset-4 decoration-white/30 transition-colors hover:decoration-white"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      ) : null}
    </>
  );
}
