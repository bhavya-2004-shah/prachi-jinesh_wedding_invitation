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

export function GoldGradient({ id, vertical = false }: { id: string; vertical?: boolean }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={vertical ? "0" : "1"} y2={vertical ? "1" : "0"}>
      <stop offset="0" stopColor="#a47a2f" />
      <stop offset=".45" stopColor="#f3e0a6" />
      <stop offset=".6" stopColor="#d6b062" />
      <stop offset="1" stopColor="#9a6f25" />
    </linearGradient>
  );
}

/** A spray of magenta bougainvillea for the hero's corners. */
export function Bougainvillea({ className, flip = false }: { className: string; flip?: boolean }) {
  const id = useSvgId();
  const flowers = [
    [30, 26, 1], [52, 18, 0.8], [44, 44, 0.9], [70, 36, 1.05], [22, 52, 0.75], [88, 22, 0.8],
    [64, 60, 0.85], [96, 50, 0.95], [112, 34, 0.7], [40, 70, 0.7], [118, 64, 0.8], [84, 78, 0.7],
  ];
  return (
    <svg
      className={`bougainvillea ${className}`}
      viewBox="0 0 140 100"
      aria-hidden="true"
      style={flip ? { transform: "scaleX(-1)" } : undefined}
    >
      <defs>
        <radialGradient id={`${id}b`} cx=".5" cy=".85" r=".9">
          <stop offset="0" stopColor="#f6a6cf" />
          <stop offset=".55" stopColor="#d94a95" />
          <stop offset="1" stopColor="#a82a6e" />
        </radialGradient>
      </defs>
      <path d="M0 10C30 20 60 30 90 48s40 30 50 40M20 0c10 20 20 40 24 70M60 30c20 0 40-6 60-20" fill="none" stroke="#7c5a3a" strokeWidth="1.4" strokeLinecap="round" />
      <g fill="#6f8f4e">
        <ellipse cx="14" cy="16" rx="8" ry="3.6" transform="rotate(30 14 16)" />
        <ellipse cx="100" cy="70" rx="8" ry="3.6" transform="rotate(40 100 70)" />
        <ellipse cx="58" cy="76" rx="7" ry="3.2" transform="rotate(80 58 76)" />
        <ellipse cx="126" cy="20" rx="7" ry="3.2" transform="rotate(-20 126 20)" />
      </g>
      {flowers.map(([x, y, s]) => (
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(${s})`}>
          {[0, 120, 240].map((angle) => (
            <path key={angle} d="M0 0C-7-3-8-12 0-15 8-12 7-3 0 0z" fill={`url(#${id}b)`} transform={`rotate(${angle})`} />
          ))}
          <circle r="1.6" fill="#fff4dc" />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------------
 * Countdown: a gold-and-pearl garland with four enamel plaques hanging
 * from it. Plaque centres sit at 20.8 / 41.6 / 62.4 / 83.2 % of the width.
 * --------------------------------------------------------------------- */

function Rosette({ x, y, r, id }: { x: number; y: number; r: number; id: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 8 }, (_, index) => (
        <circle
          key={index}
          cx={Math.cos((index * Math.PI) / 4) * r * 0.72}
          cy={Math.sin((index * Math.PI) / 4) * r * 0.72}
          r={r * 0.42}
          fill={`url(#${id}g)`}
          stroke="#8f6b2a"
          strokeWidth=".4"
        />
      ))}
      <circle r={r * 0.62} fill={`url(#${id}g)`} stroke="#8f6b2a" strokeWidth=".5" />
      <circle r={r * 0.38} fill={`url(#${id}n)`} stroke="#d8b862" strokeWidth=".6" />
      <circle cx={-r * 0.12} cy={-r * 0.14} r={r * 0.1} fill="#fff" opacity=".7" />
    </g>
  );
}

function Pearl({ x, y, r, id }: { x: number; y: number; r: number; id: string }) {
  return <circle cx={x} cy={y} r={r} fill={`url(#${id}p)`} stroke="#d9cbb5" strokeWidth=".3" />;
}

function JewelDefs({ id }: { id: string }) {
  return (
    <>
      <GoldGradient id={`${id}g`} />
      <radialGradient id={`${id}p`} cx=".36" cy=".32" r=".75">
        <stop offset="0" stopColor="#fff" />
        <stop offset=".6" stopColor="#f5eee4" />
        <stop offset="1" stopColor="#cbbba6" />
      </radialGradient>
      <radialGradient id={`${id}n`} cx=".38" cy=".34" r=".7">
        <stop offset="0" stopColor="#6f8fd6" />
        <stop offset=".5" stopColor="#24438f" />
        <stop offset="1" stopColor="#11224f" />
      </radialGradient>
    </>
  );
}

export function CountdownGarland() {
  const id = useSvgId();
  const points: Array<[number, number, number]> = [
    [24, 16, 7], [117, 30, 5.5], [200, 14, 8], [283, 30, 5.5], [376, 16, 7],
  ];
  const along = (x1: number, y1: number, x2: number, y2: number, dip: number, count: number) =>
    Array.from({ length: count }, (_, index) => {
      const t = (index + 1) / (count + 1);
      const cx = (x1 + x2) / 2;
      const cy = Math.max(y1, y2) + dip;
      return {
        x: (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t ** 2 * x2,
        y: (1 - t) ** 2 * y1 + 2 * (1 - t) * t * cy + t ** 2 * y2,
      };
    });

  return (
    <svg className="cd-garland" viewBox="0 0 400 110" aria-hidden="true">
      <defs>
        <JewelDefs id={id} />
      </defs>
      {/* end chains */}
      {[24, 376].map((x) => (
        <g key={x}>
          <path d={`M${x} 22v52`} stroke="#b8914a" strokeWidth="1.2" strokeDasharray="3 1.6" />
          <path d={`M${x - 3.5} 74h7l-3.5 8z`} fill={`url(#${id}g)`} />
          <Pearl x={x} y={86} r={3.4} id={id} />
          <Pearl x={x} y={48} r={2} id={id} />
        </g>
      ))}
      {points.slice(0, -1).map(([x1, y1], index) => {
        const [x2, y2] = points[index + 1];
        const cx = (x1 + x2) / 2;
        const low = Math.max(y1, y2);
        return (
          <g key={x1}>
            <path d={`M${x1} ${y1}Q${cx} ${low + 14} ${x2} ${y2}`} fill="none" stroke="#c9a24b" strokeWidth="1.3" strokeDasharray="2.6 1.4" />
            <path d={`M${x1} ${y1}Q${cx} ${low + 26} ${x2} ${y2}`} fill="none" stroke="#c9a24b" strokeWidth=".5" />
            {along(x1, y1, x2, y2, 26, 15).map((point) => (
              <Pearl key={point.x} x={point.x} y={point.y} r={1.9} id={id} />
            ))}
            {/* small pendant at the low point of each swag */}
            <path d={`M${cx} ${low + 7}v12`} stroke="#c9a24b" strokeWidth=".8" />
            <path d={`M${cx - 3} ${low + 18}h6l-3 7z`} fill={`url(#${id}g)`} />
            <Pearl x={cx} y={low + 28} r={2.6} id={id} />
          </g>
        );
      })}
      {points.map(([x, y, r]) => (
        <Rosette key={x} x={x} y={y} r={r} id={id} />
      ))}
    </svg>
  );
}

/** Cusped-arch plaque: royal-navy enamel band, gold filigree, ivory centre. */
export function CountdownPlaque() {
  const id = useSvgId();
  const body =
    "M50 22C55 29 63 30 68 33C78 33 84 39 84 47C90 51 92 59 90 66V96C90 108 84 116 76 122C68 128 59 131 50 144C41 131 32 128 24 122C16 116 10 108 10 96V66C8 59 10 51 16 47C16 39 22 33 32 33C37 30 45 29 50 22Z";
  const inset = (scale: number) => `translate(50 84) scale(${scale}) translate(-50 -84)`;

  return (
    <svg className="cd-plaque" viewBox="0 0 100 190" aria-hidden="true">
      <defs>
        <JewelDefs id={id} />
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3a5fb0" />
          <stop offset=".5" stopColor="#1d3a82" />
          <stop offset="1" stopColor="#122a62" />
        </linearGradient>
        <radialGradient id={`${id}c`} cx=".5" cy=".42" r=".65">
          <stop offset="0" stopColor="#fffbf2" />
          <stop offset="1" stopColor="#f6ead2" />
        </radialGradient>
        <pattern id={`${id}d`} width="12" height="12" patternUnits="userSpaceOnUse">
          <path d="M6 1c2 3 2 5 0 7-2-2-2-4 0-7zM0 9c3-1 5 0 6 3M12 9c-3-1-5 0-6 3" fill="none" stroke="#ecdcbc" strokeWidth=".5" />
        </pattern>
      </defs>
      {/* hanging chain */}
      <path d="M50 0v14" stroke="#b8914a" strokeWidth="1.2" strokeDasharray="2.4 1.4" />
      {/* side pearl strands */}
      {[14, 86].map((x) => (
        <g key={x}>
          <path d={`M${x} 118v26`} stroke="#c9a24b" strokeWidth=".6" />
          <Pearl x={x} y={126} r={1.8} id={id} />
          <Pearl x={x} y={133} r={1.8} id={id} />
          <Pearl x={x} y={146} r={3} id={id} />
        </g>
      ))}
      {/* frame layers */}
      <path d={body} fill={`url(#${id}g)`} stroke="#8f6b2a" strokeWidth=".6" />
      <path d={body} fill={`url(#${id}b)`} transform={inset(0.955)} />
      <path d={body} fill="none" stroke="#e8c979" strokeWidth=".8" strokeDasharray="1.2 1.6" transform={inset(0.9)} />
      <path d={body} fill={`url(#${id}g)`} transform={inset(0.855)} />
      <path d={body} fill={`url(#${id}c)`} transform={inset(0.83)} />
      <path d={body} fill={`url(#${id}d)`} opacity=".55" transform={inset(0.83)} />
      {/* gold filigree on the shoulders */}
      <g fill="none" stroke={`url(#${id}g)`} strokeWidth="1.4" strokeLinecap="round">
        <path d="M14 47c4 2 6 6 5 10M86 47c-4 2-6 6-5 10M22 120c4 0 8 2 10 6M78 120c-4 0-8 2-10 6" />
      </g>
      {/* crest with a navy gem */}
      <path d="M50 6c4 5 10 7 16 7-4 3-6 7-6 12-4-1-7 0-10 3-3-3-6-4-10-3 0-5-2-9-6-12 6 0 12-2 16-7z" fill={`url(#${id}g)`} stroke="#8f6b2a" strokeWidth=".5" />
      <ellipse cx="50" cy="16" rx="3.6" ry="4.4" fill={`url(#${id}n)`} stroke="#e8c979" strokeWidth=".5" />
      {/* bottom point and centre drop */}
      <path d="M43 140c3 1 5 3 7 7 2-4 4-6 7-7-2 6-4 10-7 14-3-4-5-8-7-14z" fill={`url(#${id}g)`} stroke="#8f6b2a" strokeWidth=".4" />
      <circle cx="50" cy="146" r="1.6" fill={`url(#${id}n)`} />
      <path d="M50 154v16" stroke="#c9a24b" strokeWidth=".6" />
      <Pearl x={50} y={160} r={1.9} id={id} />
      <Pearl x={50} y={175} r={3.6} id={id} />
    </svg>
  );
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
