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

export function LanternIcon() {
  return (
    <svg viewBox="0 0 46 62" aria-hidden="true">
      <path d="M9 5h28l6 34c0 6-9 10-20 10S3 45 3 39Z" fill="#ffb24d" />
      <path d="M9 5h28l3 16H6Z" fill="#ffd98a" />
      <path d="m15 5-3 42M31 5l3 42M23 5v44" stroke="#e7782d" strokeWidth=".9" fill="none" />
      <ellipse cx="23" cy="43" rx="9" ry="4" fill="#fff3c4" />
      <path d="M19 51h8l-1 6h-6z" fill="#8c5a1e" />
    </svg>
  );
}

export function LanternField({ count }: { count: number }) {
  const lanterns = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        key: index,
        left: `${randomBetween(4, 90)}%`,
        width: `${randomBetween(11, 20)}px`,
        duration: `${randomBetween(16, 28)}s`,
        delay: `${-randomBetween(0, 26)}s`,
        dx: `${randomBetween(-30, 30)}px`,
        up: `${-randomBetween(55, 95)}vh`,
      })),
    [count],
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

export function Flourish() {
  return (
    <svg className="flourish" viewBox="0 0 120 16" aria-hidden="true">
      <g fill="none" stroke="#b8914a" strokeWidth="1.1" strokeLinecap="round">
        <path d="M52 8H8M68 8h44" />
        <path d="M40 8c-4-5-10-5-12 0 2 5 8 5 12 0zM24 8c-3-4-8-4-10 0 2 4 7 4 10 0zM80 8c4-5 10-5 12 0-2 5-8 5-12 0zM96 8c3-4 8-4 10 0-2 4-7 4-10 0z" />
      </g>
      <path d="m60 2 5 6-5 6-5-6z" fill="#b8914a" />
      <circle cx="48" cy="8" r="1.6" fill="#c2566e" />
      <circle cx="72" cy="8" r="1.6" fill="#c2566e" />
    </svg>
  );
}

export function Lotus() {
  return (
    <svg className="lotus" viewBox="0 0 30 20" aria-hidden="true">
      <g fill="#f0b3b8" stroke="#c9806e" strokeWidth=".7">
        <path d="M15 17C7 15 3 11 2 7c5 0 9 3 13 10zM15 17c8-2 12-6 13-10-5 0-9 3-13 10z" />
        <path d="M15 17C10 13 9 8 10 3c4 3 6 8 5 14zM15 17c5-4 6-9 5-14-4 3-6 8-5 14z" />
        <path d="M15 17c-3-5-3-11 0-16 3 5 3 11 0 16z" fill="#f7cdd0" />
      </g>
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

export function GaneshSymbol() {
  return (
    <svg className="ganesh" viewBox="0 0 40 40" fill="none" stroke="#b8914a" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m20 5 3 4h-6zM13 13c0-3 3-5 7-5s7 2 7 5" />
      <path d="M13 13c-5 0-8 3-8 7s3 6 6 6M27 13c5 0 8 3 8 7s-3 6-6 6" />
      <path d="M12 15c0 6 2 10 8 10s8-4 8-10M20 20v8c0 3-2 5-5 5 2 2 6 2 8-1" />
      <path d="M16 17h.1M24 17h.1" />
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
      <path d="M40 0v10M40 8c6 8 17 8 21 17 11 4 13 17 13 30s-2 26-13 31c-6 5-15 7-21 15-6-8-15-10-21-15C8 81 6 68 6 55s2-26 13-30c4-9 15-9 21-17z" fill="#1f4f4c" />
      <path d="M40 13c5 7 15 7 18 15 10 4 12 15 12 27s-2 23-12 28c-5 4-13 6-18 13-5-7-13-9-18-13-10-5-12-16-12-28s2-23 12-27c3-8 13-8 18-15z" fill="#fbf1dc" stroke="#c9a24b" strokeWidth="1.6" />
      <path d="M40 101v9" stroke="#b8914a" strokeWidth="1.2" />
      <circle cx="40" cy="113" r="3" fill="#c98772" />
      <path d="M37 116h6l-3 9z" fill="#c9a24b" />
      <circle cx="14" cy="92" r="2.2" fill="#c9a24b" />
      <circle cx="66" cy="92" r="2.2" fill="#c9a24b" />
    </svg>
  );
}
