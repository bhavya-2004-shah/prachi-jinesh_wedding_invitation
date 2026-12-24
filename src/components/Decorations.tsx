import { useMemo, type CSSProperties } from "react";
import type { EventImageKey } from "../data/invitation";

type CustomProperties = CSSProperties & {
  [key: `--${string}`]: string | number;
};

const randomBetween = (min: number, max: number) =>
  min + Math.random() * (max - min);

export function PetalField({
  count,
  className = "petals",
  id,
}: {
  count: number;
  className?: string;
  id?: string;
}) {
  const petals = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => {
        const scale = randomBetween(0.6, 1.3);
        return {
          key: index,
          left: `${randomBetween(0, 96)}%`,
          width: 14 * scale,
          height: 18 * scale,
          dx: `${randomBetween(-60, 80)}px`,
          duration: `${randomBetween(9, 17)}s`,
          delay: `${-randomBetween(0, 16)}s`,
          opacity: randomBetween(0.45, 0.9),
        };
      }),
    [count],
  );

  return (
    <div className={className} id={id} aria-hidden="true">
      {petals.map((petal) => (
        <span
          className="petal"
          key={petal.key}
          style={
            {
              left: petal.left,
              width: petal.width,
              height: petal.height,
              opacity: petal.opacity,
              animationDuration: petal.duration,
              animationDelay: petal.delay,
              "--dx": petal.dx,
            } as CustomProperties
          }
        />
      ))}
    </div>
  );
}

/** A glowing paper sky lantern: rounded crown, tapering to a lit opening. */
export function LanternIcon() {
  return (
    <svg viewBox="0 0 40 50" aria-hidden="true">
      <defs>
        <radialGradient id="lantern-glow" cx=".5" cy=".86" r=".95">
          <stop offset="0" stopColor="#fffbe0" />
          <stop offset=".3" stopColor="#ffe08e" />
          <stop offset=".7" stopColor="#f8ad55" />
          <stop offset="1" stopColor="#e9853a" />
        </radialGradient>
      </defs>
      <path d="M4 16C4 4 36 4 36 16L31 43Q20 48 9 43Z" fill="url(#lantern-glow)" />
      <path d="M12 7c-2 10-2 24 1 37M28 7c2 10 2 24-1 37" stroke="#f3a04e" strokeWidth=".5" fill="none" opacity=".45" />
      <ellipse cx="20" cy="43.5" rx="10.5" ry="2.6" fill="#fff0b8" />
      <ellipse cx="20" cy="44" rx="3.5" ry="1.4" fill="#fffdf0" />
    </svg>
  );
}

export function LanternField({
  count,
  minSize = 20,
  maxSize = 42,
}: {
  count: number;
  minSize?: number;
  maxSize?: number;
}) {
  const lanterns = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        key: index,
        left: `${randomBetween(4, 90)}%`,
        width: `${randomBetween(minSize, maxSize)}px`,
        duration: `${randomBetween(16, 28)}s`,
        delay: `${-randomBetween(0, 26)}s`,
        dx: `${randomBetween(-30, 30)}px`,
        up: `${-randomBetween(55, 95)}vh`,
      })),
    [count, minSize, maxSize],
  );

  return (
    <div className="lanterns" aria-hidden="true">
      {lanterns.map((lantern) => (
        <span
          key={lantern.key}
          style={
            {
              left: lantern.left,
              "--w": lantern.width,
              "--t": lantern.duration,
              "--dl": lantern.delay,
              "--dx": lantern.dx,
              "--up": lantern.up,
            } as CustomProperties
          }
        >
          <LanternIcon />
        </span>
      ))}
    </div>
  );
}

/** Gold scrollwork with a small pink lotus at its heart. */
export function Flourish() {
  const half = (
    <g fill="none" stroke="url(#flourish-gold)" strokeWidth="1.3" strokeLinecap="round">
      <path d="M92 15C80 15 72 9 62 9S46 17 38 17 24 11 16 13C10 15 8 21 13 22s7-5 3-7" />
      <path d="M62 9c-4-6-12-6-14-1 3 4 9 3 11-1M38 17c-3 4-1 8 3 8 2-3 0-6-3-8M84 15c-2-4-6-5-9-3M24 13c-4-3-9-2-10 1" />
      <path d="M92 15C82 20 72 22 62 20" strokeWidth=".8" />
    </g>
  );
  return (
    <svg className="flourish" viewBox="0 0 220 30" aria-hidden="true">
      <defs>
        <linearGradient id="flourish-gold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#b8914a" />
          <stop offset=".5" stopColor="#e9cd84" />
          <stop offset="1" stopColor="#a47a2f" />
        </linearGradient>
      </defs>
      {half}
      <g transform="translate(220 0) scale(-1 1)">{half}</g>
      <g transform="translate(110 16)">
        <path d="M0 6C-6 4-9 0-9-4c4 0 7 3 9 10zM0 6c6-2 9-6 9-10-4 0-7 3-9 10z" fill="#f2b0a6" stroke="#c9806e" strokeWidth=".5" />
        <path d="M0 6c-3-4-3-9 0-13 3 4 3 9 0 13z" fill="#f7c9bd" stroke="#c9806e" strokeWidth=".5" />
        <path d="M-8 7h16" stroke="#8fa07a" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      <circle cx="6" cy="15" r="1.4" fill="#c9a24b" />
      <circle cx="214" cy="15" r="1.4" fill="#c9a24b" />
    </svg>
  );
}

export function Chatri({
  color,
  className,
}: {
  color: string;
  className: string;
}) {
  return (
    <svg className={`chatri ${className}`} viewBox="0 0 74 150" aria-hidden="true">
      <path d="M37 0v62" stroke="#b8914a" strokeWidth="1.4" />
      <circle cx="37" cy="62" r="3" fill="#b8914a" />
      <path d="M37 64C18 66 6 80 3 98h68C68 80 56 66 37 64z" fill={color} stroke="#b8914a" />
      <path d="M37 64C30 72 26 84 25 98M37 64c7 8 11 20 12 34M37 64c-14 6-20 18-22 34M37 64c14 6 20 18 22 34" fill="none" stroke="#fff" strokeWidth=".7" opacity=".7" />
      <path d="M3 98q5 7 10 0q5 7 10 0q5 7 10 0q5 7 10 0q5 7 10 0q5 7 10 0q5 7 8 0" fill="#fbf3e4" stroke="#b8914a" strokeWidth=".9" />
      {Array.from({ length: 7 }, (_, index) => {
        const x = 7 + index * 10;
        return (
          <g key={x}>
            <path d={`M${x} 102v9`} stroke="#b8914a" strokeWidth=".8" />
            <circle cx={x} cy="114" r="2.4" fill="#f4c9c9" stroke="#c9806e" strokeWidth=".5" />
          </g>
        );
      })}
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M7 1C4.2 1 2 3.2 2 5.9 2 9.4 7 13 7 13s5-3.6 5-7.1C12 3.2 9.8 1 7 1Z" />
      <circle cx="7" cy="5.8" r="1.7" />
    </svg>
  );
}

export function Tassel() {
  return (
    <svg viewBox="0 0 120 56" preserveAspectRatio="none" aria-hidden="true">
      <path d="M2 4Q30 26 60 8Q90 26 118 4" fill="none" stroke="#b8914a" strokeWidth="1.2" />
      {[
        [12, 12, 16],
        [36, 17, 22],
        [60, 9, 30],
        [84, 17, 22],
        [108, 12, 16],
      ].map(([x, y, length]) => (
        <g key={x}>
          <path d={`M${x} ${y}v${length}`} stroke="#b8914a" />
          <circle cx={x} cy={y + length * 0.45} r="2" fill="#c98772" />
          <path d={`M${x - 3} ${y + length}h6l-3 9z`} fill="#c9a24b" />
          <circle cx={x} cy={y + length} r="2.6" fill="#b8914a" />
        </g>
      ))}
    </svg>
  );
}

export function FloralCorner() {
  return (
    <svg viewBox="0 0 54 50" aria-hidden="true">
      <g stroke="#7a9a6a" strokeWidth="1.2" fill="none" strokeLinecap="round">
        <path d="M4 48c6-14 16-22 30-26M10 48c2-10 0-20-6-28M20 40c8 0 16 2 24 8" />
      </g>
      <g fill="#7a9a6a">
        <ellipse cx="8" cy="26" rx="3" ry="6" transform="rotate(-25 8 26)" />
        <ellipse cx="38" cy="43" rx="6" ry="3" transform="rotate(20 38 43)" />
      </g>
      <g>
        <circle cx="20" cy="34" r="8" fill="#ef9fb0" />
        <circle cx="20" cy="34" r="5" fill="#f7c6cf" />
        <circle cx="20" cy="34" r="2" fill="#d9697f" />
        <circle cx="34" cy="26" r="5.5" fill="#f4b9bd" />
        <circle cx="34" cy="26" r="2.2" fill="#fbe1e4" />
        <circle cx="9" cy="42" r="4.5" fill="#f7c6cf" />
        <circle cx="9" cy="42" r="1.6" fill="#d9697f" />
      </g>
    </svg>
  );
}

export function Jhoomar() {
  return (
    <svg viewBox="0 0 40 70" fill="none" stroke="#c9a24b" strokeWidth="1.1" aria-hidden="true">
      <path d="M20 0v10M8 22c0-7 5-12 12-12s12 5 12 12z" fill="#f6dfd6" />
      <path d="M5 22h30l-3 8H8z" fill="#f4c9c9" />
      <path d="M9 30v10M15 30v16M20 30v22M25 30v16M31 30v10" />
      <g fill="#e7a9b4" stroke="none">
        <circle cx="9" cy="42" r="2" />
        <circle cx="15" cy="48" r="2" />
        <circle cx="20" cy="55" r="2.6" />
        <circle cx="25" cy="48" r="2" />
        <circle cx="31" cy="42" r="2" />
      </g>
    </svg>
  );
}

export function EventIcon({ type }: { type: EventImageKey }) {
  const sharedProps = {
    fill: "none",
    stroke: "#b8914a",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg viewBox="0 0 40 40" {...sharedProps} aria-hidden="true">
      {type === "kalash" && (
        <>
          <path d="M13 16h14M12 16c-4 4-4 14 8 18 12-4 12-14 8-18" fill="#f6d9c6" />
          <path d="M15 16c0-3 2-4 5-4s5 1 5 4M20 12V6M20 9c-3-1-5-3-5-5M20 9c3-1 5-3 5-5" stroke="#7a9a6a" />
          <path d="M16 24h8M20 21v6" stroke="#c2566e" />
        </>
      )}
      {type === "doli" && (
        <>
          <path d="M3 14h34M10 14c0-5 4-8 10-8s10 3 10 8" fill="#f4b9bd" />
          <path d="M10 14v16h20V14" fill="#fbe6dc" />
          <path d="M15 30V20c0-3 2-4 5-4s5 1 5 4v10M8 30h24" stroke="#c2566e" />
        </>
      )}
      {type === "music" && (
        <>
          <ellipse cx="9" cy="20" rx="4" ry="9" fill="#f6d9c6" />
          <ellipse cx="31" cy="20" rx="4" ry="9" fill="#f6d9c6" />
          <path d="M9 11h22M9 29h22M13 13l14 14M27 13 13 27M20 11v18" stroke="#c2566e" />
        </>
      )}
      {type === "diya" && (
        <>
          <path d="M6 22c2 8 8 11 14 11s12-3 14-11z" fill="#f4b9bd" />
          <path d="M20 22c-4-5-3-10 0-15 3 5 4 10 0 15z" fill="#ffd98a" stroke="#e7782d" />
          <path d="M12 36h16" />
        </>
      )}
      {type === "horse" && (
        <>
          <path d="M8 34V20c0-6 5-10 12-10l6-6 2 6c4 2 6 5 6 9l-5 1-4-3" fill="#fbe6dc" />
          <path d="M8 20c-3 1-4 4-4 8M16 34V24M26 22v12" />
          <path d="M12 14h8v8h-8z" fill="#f4b9bd" stroke="#c2566e" />
        </>
      )}
      {type === "mandap" && (
        <>
          <path d="M6 14c4-7 9-9 14-9s10 2 14 9z" fill="#f4b9bd" />
          <path d="M8 14v20M32 14v20M4 34h32" />
          <path d="M20 30c-3-4-2-8 0-11 2 3 3 7 0 11z" fill="#ffd98a" stroke="#e7782d" />
          <path d="M15 34h10" stroke="#c2566e" />
        </>
      )}
      {type === "thali" && (
        <>
          <ellipse cx="20" cy="22" rx="16" ry="10" fill="#fbe6dc" />
          <circle cx="13" cy="20" r="3" fill="#ffd98a" />
          <circle cx="22" cy="18" r="3" fill="#f4b9bd" />
          <circle cx="27" cy="24" r="3" fill="#cfe0c4" />
          <path d="M14 27c2 2 6 2 8 0" stroke="#c2566e" />
        </>
      )}
      {type === "car" && (
        <>
          <path d="M4 27v-6l4-2 4-7h16l4 7 4 2v6z" fill="#fbe6dc" />
          <circle cx="12" cy="28" r="3" fill="#fff" />
          <circle cx="28" cy="28" r="3" fill="#fff" />
          <path d="M12 19h16M20 9c-2-3-6-1-4 2l4 4 4-4c2-3-2-5-4-2z" fill="#f4b9bd" stroke="#c2566e" />
        </>
      )}
    </svg>
  );
}

export function Skyline() {
  return (
    <svg className="skyline" viewBox="0 0 480 120" preserveAspectRatio="none" aria-hidden="true">
      <path fill="#9a6fae" d="M0 120V92h20V78h8V66c0-9 7-15 14-17v-6h2v6c7 2 14 8 14 17v12h10V70h6V56c0-13 10-22 22-25v-9h3v9c12 3 22 12 22 25v14h8v12h14V64h5V48c0-17 14-29 30-32V6h3v10c16 3 30 15 30 32v16h5v18h14V70h8V56c0-13 10-22 22-25v-9h3v9c12 3 22 12 22 25v14h6v8h10V66c0-9 7-15 14-17v-6h2v6c7 2 14 8 14 17v12h8v14h20v28z" />
    </svg>
  );
}

export function CountdownCellDecoration() {
  return (
    <svg viewBox="0 0 80 126" aria-hidden="true">
      <path d="M40 0v10M40 8c6 8 17 8 21 17 11 4 13 17 13 30s-2 26-13 31c-6 5-15 7-21 15-6-8-15-10-21-15C8 81 6 68 6 55s2-26 13-30c4-9 15-9 21-17z" fill="#c98772" />
      <path d="M40 13c5 7 15 7 18 15 10 4 12 15 12 27s-2 23-12 28c-5 4-13 6-18 13-5-7-13-9-18-13-10-5-12-16-12-28s2-23 12-27c3-8 13-8 18-15z" fill="#fbf1dc" stroke="#c9a24b" strokeWidth="1.6" />
      <path d="M40 101v9" stroke="#b8914a" strokeWidth="1.2" />
      <circle cx="40" cy="113" r="3" fill="#c98772" />
      <path d="M37 116h6l-3 9z" fill="#c9a24b" />
      <circle cx="14" cy="92" r="2.2" fill="#c9a24b" />
      <circle cx="66" cy="92" r="2.2" fill="#c9a24b" />
    </svg>
  );
}
