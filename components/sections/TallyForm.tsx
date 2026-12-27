"use client";

import Script from "next/script";
import { useRef } from "react";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

/**
 * Embeds a Tally form. Tally's script sizes the frame to the form. If the script is
 * blocked, the frame still loads at a fixed height, and the link opens the form itself.
 */
export function TallyForm({ formId, title }: { formId: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);

  return (
    <div>
      <div className="rounded-sm bg-fg p-5 sm:p-8">
        <iframe
          ref={frame}
          data-tally-src={`https://tally.so/embed/${formId}?alignLeft=1&hideTitle=1&dynamicHeight=1`}
          loading="lazy"
          width="100%"
          height="600"
          title={title}
          className="block w-full"
        />
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted">
        Form not showing?{" "}
        <a href={`https://tally.so/r/${formId}`} className="guide-link hover:text-fg">
          Open it in a new page
        </a>
        . See our{" "}
        <a href="/privacy" className="guide-link hover:text-fg">
          privacy policy
        </a>{" "}
        for how we handle your details.
      </p>
      <Script
        src="https://tally.so/widgets/embed.js"
        onReady={() => window.Tally?.loadEmbeds()}
        onError={() => {
          const el = frame.current;
          if (el?.dataset.tallySrc && !el.src) el.src = el.dataset.tallySrc;
        }}
      />
    </div>
  );
}
