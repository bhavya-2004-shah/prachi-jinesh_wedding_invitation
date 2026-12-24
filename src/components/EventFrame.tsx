import { useBoxSize, useSvgId } from "./Frames";

/** Warm amber gold, sampled from the reference card. */
function WarmGold({ id, vertical = false }: { id: string; vertical?: boolean }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2={vertical ? "0" : "1"} y2={vertical ? "1" : "0"}>
      <stop offset="0" stopColor="#a0621f" />
      <stop offset=".3" stopColor="#e4a860" />
      <stop offset=".45" stopColor="#f6c98a" />
      <stop offset=".65" stopColor="#c0843c" />
      <stop offset=".85" stopColor="#e8ad66" />
      <stop offset="1" stopColor="#96561a" />
    </linearGradient>
  );
}

const GOLD_EDGE = "#84400c";

function PearlGradient({ id }: { id: string }) {
  return (
    <radialGradient id={id} cx=".36" cy=".32" r=".75">
      <stop offset="0" stopColor="#fffaf0" />
      <stop offset=".55" stopColor="#efe2cf" />
      <stop offset="1" stopColor="#b9a07c" />
    </radialGradient>
  );
}

/* ------------------------------------------------------------------------
 * Event card frame: dusty-mauve band between gold rails with a gold chain
 * along its centre, stepped (notched, rounded-tip) corners, gold crests,
 * pink damask lace, painted bouquets, an ivory scroll rod and a fringe of
 * gold kalash beads and pearls.
 * --------------------------------------------------------------------- */

type Point = [number, number];

const NOTCH = 14;
const TIP = 9;
export const EVENT_BAND = 13;

/** Top-left corner, from the left side round to the top edge, inset by i. */
function cornerPoints(i: number): Point[] {
  const radius = NOTCH + i;
  const reach = Math.sqrt(radius * radius - i * i);
  const base = Math.asin(i / radius);
  const turn = TIP / radius;
  const points: Point[] = [];
  const quad = (p0: Point, p1: Point, p2: Point) => {
    for (let step = 1; step <= 5; step++) {
      const t = step / 5;
      points.push([
        (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t ** 2 * p2[0],
        (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t ** 2 * p2[1],
      ]);
    }
  };
  const onCircle = (angle: number): Point => [radius * Math.cos(angle), radius * Math.sin(angle)];

  const start: Point = [i, reach + TIP];
  const nearSide = Math.PI / 2 - base - turn;
  const nearTop = base + turn;
  points.push(start);
  quad(start, [i, reach], onCircle(nearSide));
  for (let step = 1; step <= 12; step++) {
    points.push(onCircle(nearSide + ((nearTop - nearSide) * step) / 12));
  }
  quad(onCircle(nearTop), [reach, i], [reach + TIP, i]);
  return points;
}

function framePath(w: number, h: number, inset: number) {
  const tl = cornerPoints(inset);
  const tr = tl.map(([x, y]): Point => [w - x, y]).reverse();
  const br = tl.map(([x, y]): Point => [w - x, h - y]);
  const bl = tl.map(([x, y]): Point => [x, h - y]).reverse();
  return `M${[...tl, ...tr, ...br, ...bl].map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L")}Z`;
}

function MetalDefs({ id, w, h }: { id: string; w: number; h: number }) {
  return (
    <>
      <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={w} y2={h}>
        <stop offset="0" stopColor="#c48a45" />
        <stop offset=".15" stopColor="#f6c98a" />
        <stop offset=".35" stopColor="#cd9451" />
        <stop offset=".55" stopColor="#efb878" />
        <stop offset=".75" stopColor="#c18645" />
        <stop offset="1" stopColor="#e4ac6f" />
      </linearGradient>
      <radialGradient id={`${id}i`} cx=".5" cy=".42" r=".75">
        <stop offset="0" stopColor="#fcf4e9" />
        <stop offset=".7" stopColor="#faeee2" />
        <stop offset="1" stopColor="#f4e3d2" />
      </radialGradient>
    </>
  );
}

export function EventFrame() {
  const [ref, { w, h }] = useBoxSize<HTMLDivElement>();
  const id = useSvgId();
  const band = EVENT_BAND;
  const path = (inset: number) => framePath(w, h, inset);

  return (
    <div className="event-frame" ref={ref} aria-hidden="true">
      {w > 0 && h > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          <defs>
            <MetalDefs id={id} w={w} h={h} />
            <clipPath id={`${id}c`}>
              <path d={path(band)} />
            </clipPath>
          </defs>
          {/* outer gold rail */}
          <path d={path(0)} fill="#965b3b" />
          <path d={path(0.6)} fill={`url(#${id}g)`} />
          <path d={path(2.6)} fill="#8f4f2c" />
          {/* terracotta-rose band with darker edges */}
          <path d={path(3.1)} fill="#b67464" />
          <path d={path(4)} fill="#c7877e" />
          {/* peach-gold braid along the centre */}
          <g fill="none">
            <path d={path(band / 2)} stroke="#dea079" strokeWidth="3.2" opacity=".75" />
            <path d={path(band / 2)} stroke="#f2bd8c" strokeWidth="1.3" strokeDasharray="2.2 1.4" />
            <path d={path(band / 2)} stroke="#c98a5e" strokeWidth=".5" strokeDasharray="1.1 2.5" />
          </g>
          <path d={path(band - 3.4)} fill="#c27d76" />
          {/* inner gold rail */}
          <path d={path(band - 2.7)} fill="#a66553" />
          <path d={path(band - 2.2)} fill={`url(#${id}g)`} />
          <path d={path(band - 0.5)} fill="#b18a53" />
          {/* ivory panel with a soft inner shadow */}
          <path d={path(band)} fill={`url(#${id}i)`} />
          <path d={path(band)} fill="none" stroke="rgba(130,80,50,.12)" strokeWidth="7" clipPath={`url(#${id}c)`} />
        </svg>
      )}
    </div>
  );
}

/** Spiral scroll as a polyline, winding inwards from radius r. */
function spiralPath(cx: number, cy: number, r: number, flip: boolean, start = -Math.PI / 2) {
  const turns = 2.1 * Math.PI;
  const points = Array.from({ length: 36 }, (_, index) => {
    const t = (index / 35) * turns;
    const radius = r * (1 - (t / turns) * 0.85);
    const angle = start + (flip ? -t : t);
    return `${(cx + radius * Math.cos(angle)).toFixed(2)} ${(cy + radius * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${points.join("L")}`;
}

/**
 * Gold filigree crest from the reference: a scrolled triangle with a knob,
 * four C-scroll spirals, curled base tips and a beaded edge, a pearl in a
 * gold bezel on the band, and a smaller scrolled drop beneath the band.
 * Drawn in units of 1/10 of the reference crop; the band centre is y = 38.
 */
export function Crest({ position }: { position: "top" | "bottom" }) {
  const id = useSvgId();
  const top = position === "top";
  const Scroll = ({ cx, cy, r, flip, start }: { cx: number; cy: number; r: number; flip: boolean; start?: number }) => {
    const d = spiralPath(cx, cy, r, flip, start);
    return (
      <>
        <circle cx={cx} cy={cy} r={r + 0.8} fill={`url(#${id}r)`} stroke="#8a4a10" strokeWidth=".45" />
        <path d={d} fill="none" stroke="#7a3c08" strokeWidth="1.3" strokeLinecap="round" />
        <path d={d} fill="none" stroke="#fde3a8" strokeWidth=".6" strokeLinecap="round" transform="translate(-.35 -.4)" />
        <circle cx={cx} cy={cy} r={r * 0.22} fill="#7a3c08" />
      </>
    );
  };
  const upperEdge: Array<[number, number]> = [
    [24, 31.4], [27.5, 29.6], [31, 27.6], [34, 25.2], [37, 22.4], [40, 19.2], [43, 15.6], [46, 11.8],
  ];

  return (
    <svg className={`crest ${position}`} viewBox={top ? "0 0 99 71" : "0 0 99 36"} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}r`} cx=".5" cy=".45" r=".7">
          <stop offset="0" stopColor="#fcd27c" />
          <stop offset=".55" stopColor="#e3a33f" />
          <stop offset="1" stopColor="#b06d1c" />
        </radialGradient>
        <WarmGold id={`${id}g`} />
        <PearlGradient id={`${id}p`} />
      </defs>
      {/* upper scrolled triangle */}
      <path
        d="M20.5 33C23 31.2 26 30.4 28 29C30 27.6 31.5 26.4 33 25.2C35 23 37 21.2 39 19.4C41 17.2 42.5 15 44 13C46 11 47.6 9.4 48.6 8L49.5 6L50.4 8C51.4 9.4 53 11 55 13C56.5 15 58 17.2 60 19.4C62 21.2 64 23 66 25.2C67.5 26.4 69 27.6 71 29C73 30.4 76 31.2 78.5 33Z"
        fill={`url(#${id}r)`}
        stroke="#8a4a10"
        strokeWidth=".6"
      />
      <g fill={`url(#${id}g)`} stroke="#8a4a10" strokeWidth=".35">
        {upperEdge.map(([x, y]) => (
          <g key={x}>
            <circle cx={x} cy={y - 0.6} r=".95" />
            <circle cx={99 - x} cy={y - 0.6} r=".95" />
          </g>
        ))}
        <circle cx="49.5" cy="5.6" r="1.9" />
        <circle cx="49.5" cy="2.8" r="1" />
      </g>
      <circle cx="49.5" cy="10.6" r="2.6" fill={`url(#${id}r)`} stroke="#8a4a10" strokeWidth=".5" />
      <path d="M49.5 8.4V19" stroke="#8a4a10" strokeWidth=".9" />
      <path d="M49.2 8.6V18.6" stroke="#fbd79a" strokeWidth=".4" />
      <Scroll cx={45} cy={16.2} r={3.1} flip={false} start={0} />
      <Scroll cx={54} cy={16.2} r={3.1} flip start={Math.PI} />
      <Scroll cx={39} cy={25.2} r={4.2} flip={false} start={0} />
      <Scroll cx={60} cy={25.2} r={4.2} flip start={Math.PI} />
      <Scroll cx={28.5} cy={30} r={2.4} flip start={0} />
      <Scroll cx={70.5} cy={30} r={2.4} flip={false} start={Math.PI} />
      <path d="M21 32.6c1-1.6 2.6-2.2 4-1.6M78 32.6c-1-1.6-2.6-2.2-4-1.6" fill="none" stroke="#8a4a10" strokeWidth=".7" strokeLinecap="round" />
      {/* pearl in a gold bezel, sitting on the band's top rail */}
      <circle cx="49.5" cy="27" r="7.8" fill={`url(#${id}g)`} stroke="#8a4a10" strokeWidth=".5" />
      <circle cx="49.5" cy="27" r="6.7" fill={`url(#${id}p)`} />
      <ellipse cx="47.3" cy="24.6" rx="2" ry="1.4" fill="#fff" opacity=".9" />
      {top && (
        <g>
          {/* scrolled drop beneath the band */}
          <path
            d="M31 47.6C35.5 48.4 39 50 41.6 53C44 56 46 59 47.6 62.4L49.5 67L51.4 62.4C53 59 55 56 57.4 53C60 50 63.5 48.4 68 47.6Z"
            fill={`url(#${id}r)`}
            stroke="#8a4a10"
            strokeWidth=".6"
          />
          <circle cx="49.5" cy="61" r="2.6" fill={`url(#${id}r)`} stroke="#8a4a10" strokeWidth=".5" />
          <Scroll cx={42.6} cy={52.4} r={3.6} flip start={Math.PI} />
          <Scroll cx={56.4} cy={52.4} r={3.6} flip={false} start={0} />
          <path d="M49.5 49V63" stroke="#8a4a10" strokeWidth=".8" />
          <path d="M49.2 49.2V62.6" stroke="#fbd79a" strokeWidth=".35" />
          <g fill={`url(#${id}g)`} stroke="#8a4a10" strokeWidth=".35">
            <circle cx="33.6" cy="49.2" r="1.5" />
            <circle cx="65.4" cy="49.2" r="1.5" />
            <circle cx="49.5" cy="57.5" r="1" />
            <circle cx="49.5" cy="67.4" r=".9" />
          </g>
        </g>
      )}
    </svg>
  );
}

/* ---- pink damask lace ---------------------------------------------- */

const LACE = "#ebb7b2";
const LACE_LINE = "#e4aaa6";

function Leaf({ x, y, size = 1, rotate = 0 }: { x: number; y: number; size?: number; rotate?: number }) {
  return (
    <path
      d="M0 0C2.5-3 7.5-3.4 10.5 0C7.5 3.4 2.5 3 0 0Z"
      transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size * 1.3})`}
    />
  );
}

function Blossom({ x, y, r = 3 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(1.2)`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse key={angle} cx="0" cy={-r} rx={r * 0.55} ry={r * 0.9} transform={`rotate(${angle})`} />
      ))}
      <circle r={r * 0.45} fill="#f8e0d4" />
    </g>
  );
}

/** Damask lace filling a top corner and running down the side. */
export function DamaskCorner({ className }: { className: string }) {
  return (
    <svg className={`damask-corner ${className}`} viewBox="0 0 70 112" aria-hidden="true">
      <g fill="none" stroke={LACE_LINE} strokeLinecap="round">
        <path d="M70 4C58 2 46 7 34 4C26 2 18 4 12 8" strokeWidth="1.1" />
        <path d="M5 6C20 8 28 16 28 27C28 37 19 41 13 37C9 34 11 28 16 29" strokeWidth="1.3" />
        <path d="M4 12C8 32 3 52 7 72C9 84 5 96 7 110" strokeWidth="1.1" />
        <path d="M6 40c7 0 11 5 10 10c-1 4-6 4-7 1" strokeWidth="0.96" />
        <path d="M6 70c6 1 9 6 7 10c-2 3-6 2-6-1" strokeWidth="0.84" />
        <path d="M40 5c-1 6 3 11 9 11c4 0 5-4 2-6" strokeWidth="0.96" />
        <path d="M30 27c6 3 13 2 18-3" strokeWidth="0.78" />
      </g>
      <g fill={LACE}>
        <Leaf x={58} y={4} rotate={170} />
        <Leaf x={48} y={6} rotate={-160} size={0.9} />
        <Leaf x={30} y={4} rotate={20} size={0.9} />
        <Leaf x={22} y={14} rotate={60} size={0.8} />
        <Leaf x={30} y={30} rotate={10} size={0.85} />
        <Leaf x={40} y={26} rotate={-30} size={0.75} />
        <Leaf x={7} y={22} rotate={80} size={0.8} />
        <Leaf x={6} y={50} rotate={60} size={0.9} />
        <Leaf x={5} y={58} rotate={100} size={0.8} />
        <Leaf x={7} y={84} rotate={70} size={0.85} />
        <Leaf x={6} y={92} rotate={110} size={0.7} />
        <Leaf x={14} y={46} rotate={-40} size={0.7} />
        <Leaf x={12} y={78} rotate={-50} size={0.65} />
        <Blossom x={14} y={14} r={3.6} />
        <Blossom x={50} y={15} r={2.4} />
        <Blossom x={10} y={62} r={2.2} />
        <Blossom x={7} y={100} r={2} />
        <circle cx="22" cy="40" r="1.4" />
        <circle cx="36" cy="14" r="1.2" />
        <circle cx="15" cy="88" r="1.2" />
      </g>
    </svg>
  );
}

/** Symmetric damask that hangs below the top crest. */
export function DamaskDrop({ className = "" }: { className?: string }) {
  const half = (
    <>
      <g fill="none" stroke={LACE_LINE} strokeLinecap="round">
        <path d="M50 4C42 7 34 8 26 6C19 5 13 8 13 14C13 19 18 21 21 18" strokeWidth="1.2" />
        <path d="M50 12C45 18 40 24 33 24C27 24 25 18 29 16C32 15 34 18 32 20" strokeWidth="1" />
        <path d="M44 26C40 32 40 38 44 42" strokeWidth="0.78" />
      </g>
      <g fill={LACE}>
        <Leaf x={36} y={7} rotate={185} size={0.9} />
        <Leaf x={22} y={6} rotate={200} size={0.8} />
        <Leaf x={16} y={20} rotate={70} size={0.7} />
        <Leaf x={40} y={22} rotate={150} size={0.8} />
        <Leaf x={25} y={25} rotate={20} size={0.65} />
        <Leaf x={42} y={34} rotate={110} size={0.6} />
        <Blossom x={27} y={14} r={2.4} />
        <circle cx="10" cy="11" r="1.2" />
      </g>
    </>
  );
  return (
    <svg className={`damask-drop ${className}`} viewBox="0 0 100 60" aria-hidden="true">
      {half}
      <g transform="translate(100 0) scale(-1 1)">{half}</g>
      <g fill={LACE}>
        <path d="M50 6C45.5 14 45.5 24 50 32C54.5 24 54.5 14 50 6Z" />
        <path d="M50 33C47 39 47 45 50 52C53 45 53 39 50 33Z" />
        <circle cx="50" cy="56" r="1.8" />
        <Blossom x={50} y={30} r={2.6} />
      </g>
    </svg>
  );
}

/* ---- painted bouquet for the bottom corners ------------------------- */
/* Muted watercolour palette sampled from the reference: salmon peony,
 * blush lotus, cream star flowers, olive-sage leaves, amber berries and
 * pink bud spikes. Drawn with the panel's inner corner at (0, 120). */

function SageLeaf({ x, y, size, rotate, light = false }: { x: number; y: number; size: number; rotate: number; light?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}>
      <path
        d="M0 0C-7-1-12-7-11-13C-10-18-4-20 0-16C4-20 10-18 11-13C12-7 7-1 0 0Z"
        fill={light ? "#9da084" : "#848b68"}
        stroke="#6d7354"
        strokeWidth=".5"
      />
      <path d="M-6-6C-8-10-6-15-2-15" fill="none" stroke="#b9b796" strokeWidth="1.4" opacity=".55" />
      <path d="M0-1V-15M0-5l-5-5M0-5l5-5M0-10l-3.5-4M0-10l3.5-4" fill="none" stroke="#c9c6a6" strokeWidth=".55" opacity=".85" />
    </g>
  );
}

function Peony({ x, y, r }: { x: number; y: number; r: number }) {
  const ring = (count: number, dist: number, rx: number, ry: number, fill: string, offset = 0) =>
    Array.from({ length: count }, (_, index) => {
      const angle = (index * 360) / count + offset;
      return (
        <ellipse key={`${dist}-${index}`} cx="0" cy={-dist} rx={rx} ry={ry} fill={fill} transform={`rotate(${angle})`} />
      );
    });
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#e49090" />
      {ring(10, r * 0.62, r * 0.42, r * 0.4, "#f0b4a8")}
      {ring(10, r * 0.66, r * 0.28, r * 0.3, "#fcc4bc", 18)}
      {ring(8, r * 0.4, r * 0.32, r * 0.3, "#e49c90", 10)}
      {ring(6, r * 0.22, r * 0.24, r * 0.22, "#d88484")}
      <circle r={r * 0.2} fill="#cc6c6c" />
      {[0, 72, 144, 216, 288].map((angle) => (
        <circle key={angle} cx={Math.cos((angle * Math.PI) / 180) * r * 0.12} cy={Math.sin((angle * Math.PI) / 180) * r * 0.12} r={r * 0.06} fill="#e4a860" />
      ))}
    </g>
  );
}

function StarFlower({ x, y, r }: { x: number; y: number; r: number }) {
  const petal = (length: number) => `M0 0C${-r * 0.2} ${-length * 0.4} ${-r * 0.12} ${-length * 0.85} 0 ${-length}C${r * 0.12} ${-length * 0.85} ${r * 0.2} ${-length * 0.4} 0 0Z`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 12 }, (_, index) => (
        <path key={`o${index}`} d={petal(r)} fill="#f0d8c0" stroke="#e4c0a8" strokeWidth=".35" transform={`rotate(${index * 30})`} />
      ))}
      {Array.from({ length: 10 }, (_, index) => (
        <path key={`i${index}`} d={petal(r * 0.72)} fill="#fce8d4" stroke="#ecd0b8" strokeWidth=".3" transform={`rotate(${index * 36 + 15})`} />
      ))}
      <circle r={r * 0.26} fill="#e5a94a" />
      <circle r={r * 0.12} fill="#b9782a" />
    </g>
  );
}

function BlushLotus({ x, y, size, id }: { x: number; y: number; size: number; id: string }) {
  const petal = "M0 0C-4.2-5-4.4-12 0-18C4.4-12 4.2-5 0 0Z";
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      {[-64, 64, -34, 34].map((angle) => (
        <path key={angle} d={petal} fill={`url(#${id}l)`} stroke="#d88484" strokeWidth=".35" transform={`rotate(${angle}) scale(.85)`} />
      ))}
      <path d={petal} fill={`url(#${id}l)`} stroke="#d88484" strokeWidth=".35" />
      <path d="M0-2V-14M-2-3l-3-8M2-3l3-8" stroke="#fce4dc" strokeWidth=".5" fill="none" opacity=".8" />
      <path d="M-8 1C-4 4 4 4 8 1C4 5-4 5-8 1Z" fill="#94946f" />
    </g>
  );
}

/** Stem with alternating pink buds, smaller towards the tip. */
function BudSpike({ points, buds }: { points: string; buds: Array<[number, number, number, number]> }) {
  return (
    <>
      <path d={points} fill="none" stroke="#b07a3c" strokeWidth=".7" strokeLinecap="round" />
      {buds.map(([x, y, size, angle]) => (
        <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={1.55 * size} ry={2.6 * size} fill={size > 0.9 ? "#d97088" : "#e895a6"} transform={`rotate(${angle} ${x} ${y})`} />
      ))}
    </>
  );
}

function Berries({ id, points }: { id: string; points: Array<[number, number, number?]> }) {
  return (
    <>
      {points.map(([x, y, r = 1.8]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r * 1.25} fill={`url(#${id}b)`} stroke="#9c540c" strokeWidth=".3" />
      ))}
    </>
  );
}

export function PaintedBouquet({ className }: { className: string }) {
  const id = useSvgId();
  return (
    <svg className={`painted-bouquet ${className}`} viewBox="0 0 90 110" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}l`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fce4dc" />
          <stop offset=".55" stopColor="#f0b4a8" />
          <stop offset="1" stopColor="#e08890" />
        </linearGradient>
        <radialGradient id={`${id}b`} cx=".36" cy=".32" r=".75">
          <stop offset="0" stopColor="#fce0a8" />
          <stop offset=".5" stopColor="#e4a860" />
          <stop offset="1" stopColor="#a86c24" />
        </radialGradient>
      </defs>
      {/* faint blush blossoms behind */}
      <g fill="#f3d4cc" opacity=".7">
        <circle cx="36" cy="80" r="3" />
        <circle cx="11" cy="78" r="2.6" />
        <circle cx="45" cy="88" r="2.4" />
        <circle cx="50" cy="98" r="2" />
      </g>
      {/* gold sprigs */}
      <g fill="none" stroke="#c0843c" strokeLinecap="round">
        <path d="M13 76C15 56 18 36 21 5" strokeWidth=".8" />
        <path d="M19 28C22 28 24 27 26 27M18 38C17 36 18 35 19 34M20 42C22 41 24 40 25 40M17 50C16 48 16 47 16 46" strokeWidth=".55" />
        <path d="M31 76C34 65 38 55 42 44" strokeWidth=".7" />
        <path d="M38 58C42 59 45 60 47 60M40 54C42 53 43 52 44 52" strokeWidth=".55" />
        <path d="M40 90C52 94 64 98 80 101" strokeWidth=".7" />
        <path d="M58 96C60 91 61 86 60 81M64 97C65 94 66 92 66 90M52 93C52 92 52 92 52 92" strokeWidth=".55" />
        <path d="M8 52C6 42 5 32 4 21" strokeWidth=".55" />
      </g>
      <Berries id={id} points={[[26, 27, 1.8], [19, 34, 1.5], [25, 40, 1.5], [16, 46, 1.3], [47, 60, 1.8], [44, 52, 1.4], [66, 90, 1.7], [52, 92, 1.3], [70, 96, 1.3]]} />
      {/* pink bud spikes */}
      <BudSpike points="M21 5C21 4 21 3 21 2" buds={[[21, 2, 0.7, 0], [19, 6, 0.8, -30], [23, 8, 0.8, 30], [18, 11, 0.9, -30], [23, 14, 0.9, 35], [17, 18, 0.9, -30], [22, 21, 0.9, 30], [18, 25, 0.85, -20]]} />
      <BudSpike points="M4 21C4 20 4 19 4 18" buds={[[4, 18, 0.7, 0], [6, 23, 0.8, 30], [3, 27, 0.85, -30], [7, 31, 0.9, 30], [4, 35, 0.9, -25], [8, 39, 0.85, 30], [5, 44, 0.8, -20]]} />
      <BudSpike points="M42 44C42 42 43 40 43 39" buds={[[43, 39, 0.7, 10], [41, 43, 0.8, -30], [44, 46, 0.8, 40], [40, 48, 0.85, -30]]} />
      <BudSpike points="M60 81C60 80 61 79 61 78" buds={[[61, 78, 0.7, 20], [58, 82, 0.8, -30], [62, 84, 0.8, 40]]} />
      <BudSpike points="M80 101C82 100 83 99 85 97" buds={[[85, 97, 0.7, 60], [81, 98, 0.75, 30], [83, 102, 0.8, 100], [78, 99, 0.85, 20], [79, 104, 0.8, 110]]} />
      {/* leaves */}
      <SageLeaf x={8} y={64} size={0.95} rotate={-38} />
      <SageLeaf x={8} y={86} size={1} rotate={-70} light />
      <SageLeaf x={5} y={104} size={0.8} rotate={-100} />
      <SageLeaf x={25} y={108} size={0.9} rotate={-14} />
      <SageLeaf x={44} y={106} size={0.85} rotate={58} />
      <SageLeaf x={26} y={64} size={0.62} rotate={20} light />
      <SageLeaf x={40} y={88} size={0.66} rotate={46} />
      <SageLeaf x={16} y={74} size={0.55} rotate={-20} light />
      {/* flowers */}
      {/* pink heather packed round the flowers */}
      <g fill="#e48aa0">
        {[[38, 74, 0.9], [41, 78, 0.8], [36, 70, 0.75], [45, 86, 0.85], [48, 90, 0.75], [10, 60, 0.8], [13, 56, 0.75], [52, 99, 0.8], [56, 96, 0.7]].map(([x, y, size]) => (
          <ellipse key={`${x}-${y}`} cx={x} cy={y} rx={1.5 * size} ry={2.4 * size} transform={`rotate(${x * 7} ${x} ${y})`} />
        ))}
      </g>
      <SageLeaf x={20} y={56} size={0.55} rotate={-30} light />
      <BlushLotus x={21} y={50} size={1.1} id={id} />
      <Peony x={27} y={83} r={11} />
      <Peony x={44} y={96} r={4.8} />
      <StarFlower x={16} y={99} r={9.4} />
      <StarFlower x={33} y={100} r={9} />
      <StarFlower x={6} y={84} r={4.6} />
      <circle cx="44" cy="102" r="2" fill="#f0d8c0" stroke="#e4c0a8" strokeWidth=".3" />
    </svg>
  );
}

/* ---- ivory scroll rod ----------------------------------------------- */

export function IvoryRod() {
  const [ref, { h }] = useBoxSize<HTMLSpanElement>();
  const id = useSvgId();
  
  const capTop = 28;
  const capBottom = 36;

  const TopCap = () => (
    <g>
      <circle cx="12" cy="3" r="2.3" fill={`url(#${id}g)`} />
      <path d="M10.8 4.6h2.4l.7 2.8h-3.8z" fill={`url(#${id}g)`} />
      <ellipse cx="12" cy="15" rx="8.4" ry="8.2" fill={`url(#${id}d)`} stroke={GOLD_EDGE} strokeWidth=".5" />
      <path d="M12 7v16M7.4 8.2c-2.6 4.4-2.6 9.4 0 13.6M16.6 8.2c2.6 4.4 2.6 9.4 0 13.6" fill="none" stroke={GOLD_EDGE} strokeWidth=".45" opacity=".7" />
      <rect x="2.5" y="21.5" width="19" height="3.2" rx="1.6" fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".4" />
      <rect x="3.5" y="24.6" width="17" height="2.6" rx="1.3" fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".4" />
    </g>
  );

  const FootCap = () => (
    <g transform={`translate(0 ${h}) scale(1 -1)`}>
      <circle cx="12" cy="6.4" r="6.2" fill={`url(#${id}p)`} stroke="#c9b08c" strokeWidth=".4" />
      <path d="M10.4 12.2h3.2l.8 2.4h-4.8z" fill={`url(#${id}g)`} />
      <path d="M5 23C5 18 8 15 12 14.6C16 15 19 18 19 23Z" fill={`url(#${id}d)`} stroke={GOLD_EDGE} strokeWidth=".5" />
      <path d="M8.4 22.6c-.4-2.6.4-5 2-6.6M15.6 22.6c.4-2.6-.4-5-2-6.6M12 15v7.6" fill="none" stroke={GOLD_EDGE} strokeWidth=".45" opacity=".7" />
      <rect x="2.5" y="23" width="19" height="3.2" rx="1.6" fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".4" />
      <rect x="3.5" y="26.2" width="17" height="2.6" rx="1.3" fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".4" />
      <rect x="4.5" y="28.8" width="15" height="2.4" rx="1.2" fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".4" />
    </g>
  );

  return (
    <span className="rod" ref={ref} aria-hidden="true">
      {h > 0 && (
        <svg width="34" height={h} viewBox={`0 0 34 ${h}`}>
          <defs>
            <WarmGold id={`${id}g`} />
            <radialGradient id={`${id}d`} cx=".36" cy=".32" r=".8">
              <stop offset="0" stopColor="#fbd79a" />
              <stop offset=".45" stopColor="#d39348" />
              <stop offset="1" stopColor="#8a4a10" />
            </radialGradient>
            <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#dccbb0" />
              <stop offset=".3" stopColor="#fbf3e6" />
              <stop offset=".5" stopColor="#fffbf3" />
              <stop offset=".75" stopColor="#f1e6d4" />
              <stop offset="1" stopColor="#cdb895" />
            </linearGradient>
            <pattern id={`${id}v`} width="12" height="24" patternUnits="userSpaceOnUse" x="6" y="0">
              <path d="M6 2C8.6 5 8.6 8 6 11C3.4 8 3.4 5 6 2Z" fill="#c0843c" />
              <path d="M6 11C9 12 10.5 14.5 10 17C8 16.4 6.6 14.4 6 11ZM6 11C3 12 1.5 14.5 2 17C4 16.4 5.4 14.4 6 11Z" fill="#d39348" />
              <path d="M6 11V22" stroke="#c0843c" strokeWidth=".6" />
              <circle cx="6" cy="21" r="1.1" fill="#e4a860" />
            </pattern>
            <PearlGradient id={`${id}p`} />
          </defs>
          {/* brackets to the frame */}
          {[capTop + 18, h - capBottom - 22].map((y) => (
            <g key={y}>
              <rect x="18" y={y} width="16" height="3.2" rx="1.6" fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".4" />
              <circle cx="20" cy={y + 1.6} r="3" fill={`url(#${id}d)`} />
            </g>
          ))}
          {/* ivory shaft with gold engraving */}
          <rect x="5" y={capTop - 1} width="14" height={h - capTop - capBottom + 4} fill={`url(#${id}s)`} />
          <rect x="6" y={capTop - 1} width="12" height={h - capTop - capBottom + 4} fill={`url(#${id}v)`} />
          <path d={`M5 ${capTop}V${h - capBottom + 2}M19 ${capTop}V${h - capBottom + 2}`} stroke="#a07a48" strokeWidth=".5" />
          <TopCap />
          <FootCap />
        </svg>
      )}
    </span>
  );
}

/* ---- fringe of gold kalash beads and pearls ------------------------- */

function KalashBead({ x, y, w, h, id }: { x: number; y: number; w: number; h: number; id: string }) {
  const body = `M${x - w * 0.16} ${y + h * 0.12}C${x - w * 0.55} ${y + h * 0.3} ${x - w * 0.56} ${y + h * 0.7} ${x - w * 0.3} ${y + h * 0.9}H${x + w * 0.3}C${x + w * 0.56} ${y + h * 0.7} ${x + w * 0.55} ${y + h * 0.3} ${x + w * 0.16} ${y + h * 0.12}Z`;
  return (
    <g>
      <ellipse cx={x} cy={y + h * 0.08} rx={w * 0.2} ry={h * 0.08} fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".35" />
      <path d={body} fill={`url(#${id}k)`} stroke={GOLD_EDGE} strokeWidth=".4" />
      <path d={body} fill={`url(#${id}x)`} opacity=".75" />
      <ellipse cx={x} cy={y + h * 0.92} rx={w * 0.32} ry={h * 0.07} fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".35" />
      <path d={`M${x - w * 0.18} ${y + h * 0.36}q${w * 0.06} -${h * 0.1} ${w * 0.16} -${h * 0.12}`} stroke="#fbd79a" strokeWidth=".6" fill="none" />
    </g>
  );
}

function FringePearl({ x, y, r, id }: { x: number; y: number; r: number; id: string }) {
  return <circle cx={x} cy={y} r={r} fill={`url(#${id}p)`} stroke="#c9b08c" strokeWidth=".3" />;
}

export function PearlFringe() {
  const id = useSvgId();
  const anchors = [21, 45.5, 80.6, 131, 181.4, 216.5, 241];

  const swag = (x1: number, x2: number) => {
    const count = Math.round((x2 - x1) / 3.8);
    return Array.from({ length: count - 1 }, (_, index) => {
      const t = (index + 1) / count;
      return {
        x: x1 + (x2 - x1) * t,
        y: 6 + 4 * t * (1 - t) * 20,
      };
    });
  };

  const chain = (x: number, y1: number, y2: number) => (
    <>
      <path d={`M${x} ${y1}V${y2}`} stroke="#a8691f" strokeWidth=".6" />
      <path d={`M${x} ${y1 + 1}V${y2}`} stroke="#d39348" strokeWidth="2.1" strokeDasharray="0 2.6" strokeLinecap="round" />
    </>
  );

  const tip = (x: number, y: number) => (
    <path d={`M${x - 2} ${y}h4l-2 4.2z`} fill={`url(#${id}g)`} />
  );

  return (
    <svg className="pearl-fringe" viewBox="0 0 262 104" aria-hidden="true">
      <defs>
        <WarmGold id={`${id}g`} />
        <radialGradient id={`${id}k`} cx=".38" cy=".38" r=".75">
          <stop offset="0" stopColor="#fbd79a" />
          <stop offset=".45" stopColor="#d39348" />
          <stop offset="1" stopColor="#8a4a10" />
        </radialGradient>
        <pattern id={`${id}x`} width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <path d="M0 0V3M0 0H3" stroke={GOLD_EDGE} strokeWidth=".35" />
        </pattern>
        <PearlGradient id={`${id}p`} />
      </defs>
      {/* pearl swags */}
      {anchors.slice(0, -1).map((x, index) =>
        swag(x, anchors[index + 1]).map((point) => (
          <FringePearl key={`${x}-${point.x}`} x={point.x} y={point.y} r={1.8} id={id} />
        )),
      )}
      {anchors.map((x, index) => {
        const reach = Math.abs(index - 3);
        return (
          <g key={x}>
            {reach === 3 && (
              <>
                {chain(x, 6, 21)}
                <path d={`M${x - 2.6} 21h5.2l-2.6 3.6z`} fill={`url(#${id}g)`} />
                <FringePearl x={x} y={30.5} r={4.6} id={id} />
                {tip(x, 35)}
              </>
            )}
            {reach === 2 && (
              <>
                {chain(x, 6, 33)}
                <KalashBead x={x} y={33} w={13} h={18} id={id} />
                <FringePearl x={x} y={57} r={6} id={id} />
                {tip(x, 62.8)}
              </>
            )}
            {reach === 1 && (
              <>
                {chain(x, 6, 51)}
                <KalashBead x={x} y={51} w={13} h={19} id={id} />
                <FringePearl x={x} y={76} r={6} id={id} />
                {tip(x, 81.8)}
              </>
            )}
            {reach === 0 && (
              <>
                {chain(x, 6, 40)}
                <FringePearl x={x} y={46} r={5} id={id} />
                {chain(x, 51, 68)}
                <KalashBead x={x} y={68} w={13} h={19} id={id} />
                <FringePearl x={x} y={93} r={6} id={id} />
                {tip(x, 98.8)}
              </>
            )}
            {/* diamond clasp on the band */}
            <path d={`M${x} 0.5l3.2 3.6-3.2 3.6-3.2-3.6z`} fill={`url(#${id}g)`} stroke={GOLD_EDGE} strokeWidth=".4" />
          </g>
        );
      })}
    </svg>
  );
}
