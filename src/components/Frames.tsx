import { useId, useLayoutEffect, useRef, useState } from "react";

/* ------------------------------------------------------------------------
 * Shared SVG helpers and ornaments, drawn at each element's measured size
 * so shapes and pearls never stretch out of shape.
 * --------------------------------------------------------------------- */

export function useBoxSize<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const measure = () =>
      setSize({ w: Math.round(element.clientWidth), h: Math.round(element.clientHeight) });
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return [ref, size] as const;
}

/** An id that is safe inside SVG url(#…) references. */
export function useSvgId() {
  return `f${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
}

/** Thin rule with gold dots and a navy diamond, under the countdown heading. */
export function JewelRule() {
  return (
    <svg className="jewel-rule" viewBox="0 0 200 12" aria-hidden="true">
      <path d="M8 6h72M120 6h72" stroke="#c9a24b" strokeWidth=".7" />
      <g fill="#c9a24b">
        <circle cx="86" cy="6" r="1.3" />
        <circle cx="114" cy="6" r="1.3" />
        <circle cx="8" cy="6" r="1" />
        <circle cx="192" cy="6" r="1" />
      </g>
      <path d="M100 1l5 5-5 5-5-5z" fill="#284a96" stroke="#c9a24b" strokeWidth=".6" />
    </svg>
  );
}
