import { useEffect } from "react";

/** Speed through empty space between moments, in pixels per second. */
const CRUISE_SPEED = 84;
/** Speed while a card or heading sits in the middle of the screen. */
const DWELL_SPEED = 34;
/** How quickly the speed eases between the two (per second). */
const EASING = 2.2;
const RESUME_DELAY = 2500;

const smoothstep = (value: number) => {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
};

/**
 * Scrolls the page like a slow camera move: it glides through gaps and
 * lingers on each element marked with `data-dwell` (event cards, headings,
 * the countdown), so every detail gets time on screen. Any touch, wheel,
 * key or click hands control back to the guest; it resumes after a pause.
 */
export function useAutoScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const activeInteractions = new Set<string>();
    let animationFrame = 0;
    let resumeTimer = 0;
    let previousFrameTime = 0;
    let fractionalDistance = 0;
    let currentSpeed = 0;

    const targetSpeed = () => {
      const viewportCentre = window.innerHeight * 0.5;
      const reach = window.innerHeight * 0.42;
      let nearest = Infinity;

      document.querySelectorAll<HTMLElement>("[data-dwell]").forEach((element) => {
        const bounds = element.getBoundingClientRect();
        if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
        // Distance from the screen's centre to the element; zero while the
        // centre falls inside a short element or inside the middle of a tall one.
        const inset = Math.max(0, (bounds.height - window.innerHeight * 0.55) / 2);
        const top = bounds.top + inset;
        const bottom = bounds.bottom - inset;
        const distance =
          viewportCentre < top ? top - viewportCentre
          : viewportCentre > bottom ? viewportCentre - bottom
          : 0;
        nearest = Math.min(nearest, distance);
      });

      const openness = smoothstep(nearest / reach);
      return DWELL_SPEED + (CRUISE_SPEED - DWELL_SPEED) * openness;
    };

    const stop = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      previousFrameTime = 0;
      fractionalDistance = 0;
      currentSpeed = 0;
    };

    const scroll = (now: number) => {
      if (document.hidden || activeInteractions.size > 0) {
        animationFrame = 0;
        previousFrameTime = 0;
        return;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll - 1) {
        stop();
        return;
      }

      if (previousFrameTime) {
        const elapsed = Math.min(50, now - previousFrameTime) / 1000;
        // Ease towards the target so the camera never jerks; starting from
        // zero also gives a gentle take-off after every pause.
        currentSpeed += (targetSpeed() - currentSpeed) * Math.min(1, elapsed * EASING);
        fractionalDistance += currentSpeed * elapsed;
        const distance = Math.floor(fractionalDistance);
        if (distance > 0) {
          window.scrollBy(0, distance);
          fractionalDistance -= distance;
        }
      }

      previousFrameTime = now;
      animationFrame = window.requestAnimationFrame(scroll);
    };

    const start = () => {
      if (resumeTimer) window.clearTimeout(resumeTimer);
      resumeTimer = 0;
      stop();
      if (!document.hidden && activeInteractions.size === 0) {
        animationFrame = window.requestAnimationFrame(scroll);
      }
    };

    const resumeAfterIdle = () => {
      if (document.hidden || activeInteractions.size > 0) return;
      if (resumeTimer) window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(start, RESUME_DELAY);
    };

    const beginInteraction = (id: string) => {
      activeInteractions.add(id);
      if (resumeTimer) window.clearTimeout(resumeTimer);
      resumeTimer = 0;
      stop();
    };

    const endInteraction = (id: string) => {
      activeInteractions.delete(id);
      if (activeInteractions.size === 0) resumeAfterIdle();
    };

    const onPointerDown = (event: PointerEvent) =>
      beginInteraction(`pointer:${event.pointerId}`);
    const onPointerUp = (event: PointerEvent) =>
      endInteraction(`pointer:${event.pointerId}`);
    const onWheel = () => {
      stop();
      resumeAfterIdle();
    };
    const onKeyDown = (event: KeyboardEvent) =>
      beginInteraction(`key:${event.code}`);
    const onKeyUp = (event: KeyboardEvent) =>
      endInteraction(`key:${event.code}`);
    const onClick = () => {
      stop();
      resumeAfterIdle();
    };
    const onBlur = () => {
      activeInteractions.clear();
      resumeAfterIdle();
    };
    const onVisibilityChange = () => {
      if (document.hidden) {
        activeInteractions.clear();
        stop();
        if (resumeTimer) window.clearTimeout(resumeTimer);
        resumeTimer = 0;
      } else {
        resumeAfterIdle();
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerup", onPointerUp);
    document.addEventListener("pointercancel", onPointerUp);
    document.addEventListener("wheel", onWheel, { passive: true });
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("keyup", onKeyUp);
    document.addEventListener("click", onClick);
    window.addEventListener("blur", onBlur);
    document.addEventListener("visibilitychange", onVisibilityChange);
    start();

    return () => {
      stop();
      if (resumeTimer) window.clearTimeout(resumeTimer);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("pointercancel", onPointerUp);
      document.removeEventListener("wheel", onWheel);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("keyup", onKeyUp);
      document.removeEventListener("click", onClick);
      window.removeEventListener("blur", onBlur);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [enabled]);
}
