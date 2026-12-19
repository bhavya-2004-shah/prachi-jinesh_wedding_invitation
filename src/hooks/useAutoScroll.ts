import { useEffect } from "react";

const SCROLL_SPEED = 18;
const RESUME_DELAY = 2000;

export function useAutoScroll(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;

    const activeInteractions = new Set<string>();
    let animationFrame = 0;
    let resumeTimer = 0;
    let previousFrameTime = 0;
    let fractionalDistance = 0;

    const stop = () => {
      if (animationFrame) window.cancelAnimationFrame(animationFrame);
      animationFrame = 0;
      previousFrameTime = 0;
      fractionalDistance = 0;
    };

    const scroll = (now: number) => {
      if (document.hidden || activeInteractions.size > 0) {
        animationFrame = 0;
        previousFrameTime = 0;
        return;
      }

      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      if (window.scrollY >= maxScroll) {
        stop();
        return;
      }

      if (previousFrameTime) {
        fractionalDistance +=
          (Math.min(50, now - previousFrameTime) * SCROLL_SPEED) / 1000;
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
