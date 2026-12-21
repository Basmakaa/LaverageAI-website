"use client";

import { useId } from "react";

const COLLAPSE_THRESHOLD = 260;

export function isLongQuote(quote: string) {
  return quote.length > COLLAPSE_THRESHOLD;
}

type ExpandableQuoteProps = {
  quote: string;
  expanded: boolean;
  onToggle: () => void;
};

export function ExpandableQuote({ quote, expanded, onToggle }: ExpandableQuoteProps) {
  const id = useId();
  const isLong = isLongQuote(quote);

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
          onClick={(event) => {
            // The whole card toggles on click too, so stop this from toggling twice.
            event.stopPropagation();
            onToggle();
          }}
          className="mt-3 cursor-pointer self-start text-sm font-medium text-fg underline underline-offset-4 decoration-white/30 transition-colors hover:decoration-white"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      ) : null}
    </>
  );
}
