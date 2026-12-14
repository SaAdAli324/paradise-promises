"use client";

import { useEffect } from "react";

/** Observes [data-reveal] elements after hydration and triggers one-shot scroll entrances. */
export function ScrollRevealObserver() {
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]")
    );
    if (elements.length === 0) {
      return;
    }

    const fallbackTimers = new Set<number>();
    const cleanupListeners = new Set<() => void>();

    const revealElement = (el: HTMLElement) => {
      if (el.dataset.revealState !== "hidden") {
        return;
      }

      el.dataset.revealState = "revealing";

      let settled = false;
      const handleTransitionEnd = (event: TransitionEvent) => {
        if (
          event.target === el &&
          (event.propertyName === "opacity" || event.propertyName === "transform")
        ) {
          finishReveal();
        }
      };

      const removeListener = () => {
        el.removeEventListener("transitionend", handleTransitionEnd);
        cleanupListeners.delete(removeListener);
      };

      const finishReveal = () => {
        if (settled) {
          return;
        }
        settled = true;
        el.dataset.revealState = "done";
        removeListener();
      };

      el.addEventListener("transitionend", handleTransitionEnd);
      cleanupListeners.add(removeListener);

      const isCompact = window.innerWidth < 768;
      const rawDelay = Number(el.dataset.revealDelay ?? "0");
      const delayStep = Number.isFinite(rawDelay) ? Math.max(0, rawDelay) : 0;
      const timerId = window.setTimeout(() => {
        fallbackTimers.delete(timerId);
        finishReveal();
      }, isCompact ? 520 : 750 + delayStep * 70);

      fallbackTimers.add(timerId);
    };

    const isCompactViewport = window.innerWidth < 768;
    const foldLine = window.innerHeight * 0.94;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight * 0.94
          ) {
            revealElement(entry.target as HTMLElement);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        rootMargin: isCompactViewport ? "0px 0px 40px 0px" : "0px 0px -4% 0px",
        threshold: 0.01,
      }
    );

    // Batch all layout reads before DOM writes to prevent forced synchronous reflows.
    const tops = elements.map((el) => el.getBoundingClientRect().top);
    for (let i = 0; i < elements.length; i += 1) {
      const el = elements[i];
      if (!el) continue;
      if ((tops[i] ?? 0) < foldLine) {
        el.dataset.revealState = "done";
      } else {
        el.dataset.revealState = "hidden";
        observer.observe(el);
      }
    }

    return () => {
      observer.disconnect();
      for (const timerId of fallbackTimers) {
        window.clearTimeout(timerId);
      }
      fallbackTimers.clear();
      for (const cleanup of Array.from(cleanupListeners)) {
        cleanup();
      }
      cleanupListeners.clear();
      for (const el of elements) {
        if (
          el.dataset.revealState === "hidden" ||
          el.dataset.revealState === "revealing"
        ) {
          delete el.dataset.revealState;
        }
      }
    };
  }, []);

  return null;
}
