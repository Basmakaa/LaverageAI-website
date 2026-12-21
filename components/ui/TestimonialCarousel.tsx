"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { ArrowButton } from "@/components/ui/ArrowButton";
import { ExpandableQuote, isLongQuote } from "@/components/ui/ExpandableQuote";
import type { Testimonial } from "@/types";

type Metrics = {
  visible: number;
  firstIndex: number;
  atStart: boolean;
  atEnd: boolean;
  measured: boolean;
};

const INITIAL: Metrics = { visible: 1, firstIndex: 0, atStart: true, atEnd: false, measured: false };

function TestimonialCard({
  item,
  index,
  total,
  expanded,
  onToggle,
}: {
  item: Testimonial;
  index: number;
  total: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  const expandable = isLongQuote(item.quote);
  const toggle = onToggle;

  return (
    <div
      role="group"
      aria-roledescription="slide"
      aria-label={`${index + 1} of ${total}`}
      onClick={() => {
        // Clicking anywhere on the card toggles it, but not while selecting text.
        if (expandable && !window.getSelection()?.toString()) toggle();
      }}
      className={`group relative flex min-w-0 basis-full shrink-0 snap-start flex-col border border-line bg-card/40 p-7 pt-14 transition-colors duration-500 hover:border-white/20 sm:p-9 sm:pt-16 md:basis-[calc((100%-1.5rem)/2)] ${
        expandable ? "cursor-pointer" : ""
      }`}
    >
      <span
        aria-hidden="true"
        className="absolute top-3 left-6 text-7xl leading-none font-semibold text-white/10 transition-colors duration-500 select-none group-hover:text-white/25 sm:left-8"
      >
        “
      </span>
      <blockquote className="flex flex-1 flex-col">
        <ExpandableQuote quote={item.quote} expanded={expanded} onToggle={toggle} />
        <footer className="mt-auto pt-6">
          <cite className="not-italic">
            <span className="block font-medium text-fg">{item.name}</span>
            <span className="mt-1 block text-sm text-faint">{item.title}</span>
          </cite>
        </footer>
      </blockquote>
    </div>
  );
}

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef(0);
  const [metrics, setMetrics] = useState<Metrics>(INITIAL);

  const measure = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const slides = Array.from(scroller.children) as HTMLElement[];
    const first = slides[0];
    if (!first) return;

    // Distance between two slide origins (card width + gap) drives everything,
    // so the layout stays purely CSS and we never hard-code breakpoints in JS.
    const step = slides[1] ? slides[1].offsetLeft - first.offsetLeft : first.offsetWidth;
    const visible = Math.max(1, Math.round((scroller.clientWidth + (step - first.offsetWidth)) / step));
    const maxScroll = scroller.scrollWidth - scroller.clientWidth;
    const firstIndex = Math.min(items.length - 1, Math.round(scroller.scrollLeft / step));

    setMetrics((prev) => {
      const next: Metrics = {
        visible,
        firstIndex,
        atStart: scroller.scrollLeft <= 1,
        atEnd: scroller.scrollLeft >= maxScroll - 1,
        measured: true,
      };
      return prev.visible === next.visible &&
        prev.firstIndex === next.firstIndex &&
        prev.atStart === next.atStart &&
        prev.atEnd === next.atEnd &&
        prev.measured
        ? prev
        : next;
    });
  }, [items.length]);

  const scheduleMeasure = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = requestAnimationFrame(measure);
  }, [measure]);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    measure();
    const observer = new ResizeObserver(scheduleMeasure);
    observer.observe(scroller);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameRef.current);
    };
  }, [measure, scheduleMeasure]);

  const scrollToIndex = useCallback((index: number) => {
    const scroller = scrollerRef.current;
    const slide = scroller?.children[index] as HTMLElement | undefined;
    if (!scroller || !slide) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    scroller.scrollTo({
      left: slide.offsetLeft - (scroller.children[0] as HTMLElement).offsetLeft,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  }, []);

  const { visible, firstIndex, atStart, atEnd, measured } = metrics;

  // Expanded cards live here (not in each card) so they can all snap back to
  // their collapsed state as soon as the carousel slides to another position.
  const [expandedNames, setExpandedNames] = useState<ReadonlySet<string>>(new Set());
  const toggleExpanded = useCallback((name: string) => {
    setExpandedNames((prev) => {
      const next = new Set(prev);
      if (!next.delete(name)) next.add(name);
      return next;
    });
  }, []);

  useEffect(() => {
    setExpandedNames((prev) => (prev.size === 0 ? prev : new Set()));
  }, [firstIndex]);

  const lastStart = Math.max(0, items.length - visible);
  const pageCount = Math.max(1, Math.ceil(items.length / visible));
  const activePage = firstIndex >= lastStart ? pageCount - 1 : Math.floor(firstIndex / visible);
  const goToPage = (page: number) => scrollToIndex(Math.min(page * visible, lastStart));

  if (items.length === 0) return null;

  return (
    <div role="region" aria-roledescription="carousel" aria-label="Customer testimonials">
      <div
        ref={scrollerRef}
        tabIndex={0}
        onScroll={scheduleMeasure}
        className="flex snap-x snap-mandatory items-stretch gap-6 overflow-x-auto overscroll-x-contain [scrollbar-width:none] focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-white/40 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((item, i) => (
          <TestimonialCard
            key={item.name}
            item={item}
            index={i}
            total={items.length}
            expanded={expandedNames.has(item.name)}
            onToggle={() => toggleExpanded(item.name)}
          />
        ))}
      </div>

      {measured && pageCount > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-4">
          <ArrowButton
            direction="prev"
            label="Previous testimonials"
            disabled={atStart}
            onClick={() => goToPage(activePage - 1)}
          />

          <div className="flex items-center gap-2">
            {Array.from({ length: pageCount }, (_, page) => {
              const active = page === activePage;
              const from = Math.min(page * visible, lastStart) + 1;
              const to = Math.min(from + visible - 1, items.length);
              return (
                <button
                  key={page}
                  type="button"
                  aria-label={`Show testimonials ${from} to ${to}`}
                  aria-current={active ? "true" : undefined}
                  onClick={() => goToPage(page)}
                  className="group/dot grid h-6 place-items-center px-0.5"
                >
                  <span
                    className={`block h-1.5 transition-all duration-300 ${
                      active ? "w-6 bg-white" : "w-1.5 bg-white/25 group-hover/dot:bg-white/45"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <ArrowButton
            direction="next"
            label="Next testimonials"
            disabled={atEnd}
            onClick={() => goToPage(activePage + 1)}
          />
        </div>
      ) : null}
    </div>
  );
}
