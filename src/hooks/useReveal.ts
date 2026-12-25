import { useEffect, type RefObject } from "react";

/** Lines of the invitation card; each one waits for the scroll to reach it. */
const CARD_LINES = [".ganesh", ".shloka", ".over", ".lead", ".lotus", ".pname", ".pamp", ".meta"]
  .map((line) => `.card>${line}`)
  .join(",");

export function useReveal(
  enabled: boolean,
  containerRef: RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!enabled) return;

    const container = containerRef.current;
    if (!container) return;

    const elements = container.querySelectorAll<HTMLElement>(
      `.rv:not(.in),${CARD_LINES}`,
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("in"));
      return;
    }

    const reveal = (entries: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, index) => {
          const element = entry.target as HTMLElement;
          // Lines that arrive together still appear one after another.
          element.style.setProperty("--ld", `${index * 0.12}s`);
          element.classList.add("in");
          observer.unobserve(element);
        });
    };
    const onArrival = new IntersectionObserver(reveal, {
      threshold: 0.12,
      rootMargin: "0px 0px -6% 0px",
    });
    // Artwork that hangs above its own box (the invitation card's lamps and
    // branch) starts fading in just before it scrolls into view.
    const early = new IntersectionObserver(reveal, { rootMargin: "0px 0px 170px 0px" });

    elements.forEach((element) =>
      (element.dataset.reveal === "early" ? early : onArrival).observe(element),
    );
    return () => {
      onArrival.disconnect();
      early.disconnect();
    };
  }, [enabled, containerRef]);
}
