import { useBoxSize, useSvgId } from "./Frames";

/* ------------------------------------------------------------------------
 * Invitation card artwork. Every measurement below is in "reference
 * pixels": the card's arch is 290.7 wide on a 393px-wide phone, and the
 * whole drawing scales uniformly with the card's real width.
 * --------------------------------------------------------------------- */

export const ARCH_WIDTH = 290.7;
const BAND = 16;

type Point = [number, number];

/** Arc samples around (cx, cy) from angle a0 to a1 (radians). */
function arc(cx: number, cy: number, r: number, a0: number, a1: number, steps = 14): Point[] {
  return Array.from({ length: steps + 1 }, (_, index) => {
    const angle = a0 + ((a1 - a0) * index) / steps;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  });
}

/** Chaikin smoothing that keeps both end points. */
function smooth(points: Point[], rounds = 2): Point[] {
  let result = points;
  for (let round = 0; round < rounds; round++) {
    const next: Point[] = [result[0]];
    for (let index = 0; index < result.length - 1; index++) {
      const [x0, y0] = result[index];
      const [x1, y1] = result[index + 1];
      next.push([x0 * 0.75 + x1 * 0.25, y0 * 0.75 + y1 * 0.25], [x0 * 0.25 + x1 * 0.75, y0 * 0.25 + y1 * 0.75]);
    }
    next.push(result[result.length - 1]);
    result = next;
  }
  return result;
}

/**
 * Inner edge of the Mughal arch, traced from the reference: an ogee from the
 * apex down to a cusp, a small round lobe, a second cusp, then a wide
 * shoulder that flows into the straight sides.
 */
function archInnerPath(height: number) {
  const w = ARCH_WIDTH;
  const ogee: Point[] = smooth([
    [92, 73.5], [93.3, 70.7], [94, 66.7], [95.3, 62.7], [96.7, 58.7], [98, 56.7], [100, 54.7],
    [102, 52.7], [104, 50.7], [108, 48.7], [111.3, 46.7], [117.3, 44.7], [122.7, 42.7], [128, 40.7],
    [132, 38.7], [135.3, 36.7], [138, 34.7], [140, 32.7], [142.7, 30.4], [w / 2, 27.3],
  ]);
  const left: Point[] = [
    ...arc(BAND + 10, height - BAND - 10, 10, Math.PI / 2, Math.PI, 8),
    ...arc(42, 131, 26, Math.PI, Math.PI * 1.5, 16),
    [56.5, 104.4],
    ...arc(72, 88.7, 14.7, Math.PI, Math.PI * 1.5, 12),
    ...ogee,
  ];
  const right = left.slice(0, -1).reverse().map(([x, y]): Point => [w - x, y]);
  return `M${[...left, ...right].map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;
}

/** The arch frame: gold rails, coral band with a cream chain, ivory panel. */
export function MughalArch() {
  const [ref, { w, h }] = useBoxSize<HTMLDivElement>();
  const id = useSvgId();
  const scale = w / ARCH_WIDTH;
  const height = scale ? h / scale : 0;
  const d = height ? archInnerPath(height) : "";

  // Strokes centred on the inner edge and masked to the outside, widest
  // first, so each ring keeps a constant depth all the way round the arch.
  const rings: Array<[number, string]> = [
    [16.7, "#c8ab8d"],
    [16, "#e6c4a0"],
    [15.1, "#f6e2c2"],
    [14.4, "#fff8dc"],
    [13.5, "#ffe4c1"],
    [12.7, "#d8a27e"],
    [12.1, "#e08b6d"],
    [9.6, `url(#${id}c)`],
    [7.2, "#e08b6d"],
    [3.4, "#c9926b"],
    [2.9, "#eec198"],
    [2.1, "#fcd9af"],
    [1.3, "#d4b48b"],
    [0.7, "#b69872"],
  ];

  return (
    <div className="arch-frame" ref={ref} aria-hidden="true">
      {d && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          <defs>
            <radialGradient id={`${id}i`} cx=".5" cy=".38" r=".8">
              <stop offset="0" stopColor="#fdf8ee" />
              <stop offset=".75" stopColor="#faf2e3" />
              <stop offset="1" stopColor="#f6ebd9" />
            </radialGradient>
            <pattern id={`${id}c`} width="5" height="5" patternUnits="userSpaceOnUse">
              <rect width="5" height="5" fill="#e08b6d" />
              <path d="M2.5.5 4.5 2.5 2.5 4.5.5 2.5Z" fill="#f3b795" />
              <circle cx="2.5" cy="2.5" r=".7" fill="#fbe0c4" />
            </pattern>
            <mask id={`${id}m`} maskUnits="userSpaceOnUse" x="-60" y="-60" width={ARCH_WIDTH + 120} height={height + 120}>
              <rect x="-60" y="-60" width={ARCH_WIDTH + 120} height={height + 120} fill="#fff" />
              <path d={d} fill="#000" />
            </mask>
          </defs>
          <g transform={`scale(${scale})`}>
            <path d={d} fill={`url(#${id}i)`} />
            <g mask={`url(#${id}m)`} fill="none" strokeLinejoin="miter" strokeMiterlimit="12">
              {rings.map(([depth, color]) => (
                <path key={depth} d={d} stroke={color} strokeWidth={depth * 2} />
              ))}
            </g>
            {/* small gold bud on the apex */}
            <circle cx={ARCH_WIDTH / 2} cy="3.2" r="2.6" fill="#e3bd99" stroke="#b69872" strokeWidth=".6" />
            <circle cx={ARCH_WIDTH / 2 - 0.7} cy="2.5" r=".8" fill="#fff8dc" />
          </g>
        </svg>
      )}
    </div>
  );
}

/* ---- jhumar (hanging parasol) ---------------------------------------- */

/** Gold fleur-de-lis, about 6 tall at size 1; sx squeezes it toward the dome's sides. */
function Fleur({ x, y, size = 1, sx = 1 }: { x: number; y: number; size?: number; sx?: number }) {
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(size * sx).toFixed(3)} ${size})`} fill="#c99a3e">
      <path d="M0-3.4C1-2.2 1.2-.8.5.5H-.5C-1.2-.8-1-2.2 0-3.4Z" />
      <path d="M.5.6C.8-1.2 2.5-2 3.2-.8 3.7.2 2.8 1.2 1.9.6 2.3.2 2.2-.4 1.8-.5 1.2-.6.9.1.9.9Z" />
      <path d="M-.5.6C-.8-1.2-2.5-2-3.2-.8-3.7.2-2.8 1.2-1.9.6-2.3.2-2.2-.4-1.8-.5-1.2-.6-.9.1-.9.9Z" />
      <rect x="-1.6" y=".7" width="3.2" height=".75" rx=".3" />
      <path d="M-.45 1.45 0 3 .45 1.45ZM-.4 1.6C-1 2.4-1.8 2.5-2.1 2M.4 1.6C1 2.4 1.8 2.5 2.1 2" stroke="#c99a3e" strokeWidth=".35" />
    </g>
  );
}

/** Small gold cross with bud ends (botonnée). */
function Cross({ x, y, sx = 1 }: { x: number; y: number; sx?: number }) {
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${sx.toFixed(3)} 1)`} fill="#d1a548">
      <path d="M0-2.5V2.6M-1.9-.5H1.9" stroke="#d1a548" strokeWidth=".75" />
      <circle cy="-2.7" r=".6" />
      <circle cx="-2.1" cy="-.5" r=".6" />
      <circle cx="2.1" cy="-.5" r=".6" />
      <circle cy="2.8" r=".5" />
    </g>
  );
}

/** Gold six-petal flower for the coral band. */
function BandFlower({ x, y, sx }: { x: number; y: number; sx: number }) {
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(1.3 * sx).toFixed(3)} 1.3)`} fill="#f4d48c">
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse key={angle} cy="-1.25" rx=".6" ry="1.05" transform={`rotate(${angle})`} />
      ))}
      <circle r=".6" fill="#d9a646" />
    </g>
  );
}

/* Jhumar geometry, in drawing units (the lamp is 110 wide). Proportions
   follow the reference lamp: dome 33 deep, a narrow band arcing up 4 at the
   centre, a deep translucent skirt whose front rim dips 14, and drops 20-26
   long hanging from that rim. */
const DOME_TOP = 33;
const DOME_DEPTH = 32;
const BAND_TOP = DOME_TOP + DOME_DEPTH; // at the sides
const BAND_BOTTOM = BAND_TOP + 10;
const ARC = 4; // how far the band rises at the centre
const SKIRT = 14.5; // how far the front rim dips at the centre

// measured on the reference: 63% of full width a quarter of the way down, 90% halfway
// fitted to the reference silhouette, row by row: half-width 28 a quarter of
// the way down, 38.7 halfway, 46 three quarters down, 49.3 at the band
const domeHalf = (d: number) => 12 + 37.5 * (1 - (1 - Math.min(d, DOME_DEPTH) / DOME_DEPTH) ** 1.85);
const domeX = (t: number, d: number) => 55 + t * domeHalf(d);
const bandLift = (x: number) => ARC * (1 - ((x - 55) / 51) ** 2);
const frontRim = (x: number) => BAND_BOTTOM + SKIRT * (1 - ((x - 55) / 51) ** 2);

function domePath() {
  const steps = Array.from({ length: 49 }, (_, index) => DOME_DEPTH * (index / 48) ** 1.6);
  const left = [...steps].reverse().map((d) => `${(55 - domeHalf(d)).toFixed(2)} ${(DOME_TOP + d).toFixed(2)}`);
  const right = steps.map((d) => `${(55 + domeHalf(d)).toFixed(2)} ${(DOME_TOP + d).toFixed(2)}`);
  return `M${left.join("L")}L${right.join("L")}Z`;
}

function ribPath(t: number) {
  const steps = Array.from({ length: 34 }, (_, index) => 2 + (index * (DOME_DEPTH - 2)) / 33);
  return (
    "M" +
    steps
      .map((d) => {
        const x = domeX(t, d);
        const y = DOME_TOP + d - (d / DOME_DEPTH) ** 3 * bandLift(x);
        return `${x.toFixed(2)} ${y.toFixed(2)}`;
      })
      .join("L")
  );
}

/** Egg-shaped drop: pearl, gold cap, fat pink teardrop, pearl. */
function PearlDrop({ x, y, long, id }: { x: number; y: number; long: boolean; id: string }) {
  const top = y + (long ? 9.4 : 5.4);
  return (
    <g transform={`translate(${x} ${y}) scale(.95) translate(${-x} ${-y})`}>
      <path d={`M${x} ${y}V${top}`} stroke="#c9a24b" strokeWidth=".7" />
      <circle cx={x} cy={y + 0.8} r="1" fill={`url(#${id}g)`} />
      <circle cx={x} cy={y + 3.4} r="1.9" fill={`url(#${id}w)`} />
      {long ? (
        <>
          <circle cx={x} cy={y + 6} r=".8" fill={`url(#${id}g)`} />
          <circle cx={x} cy={y + 7.8} r="1.6" fill={`url(#${id}w)`} />
        </>
      ) : null}
      <path d={`M${x - 1.9} ${top}h3.8l-.7 1.6h-2.4Z`} fill={`url(#${id}g)`} />
      <path
        d={`M${x} ${top + 1.2}C${x + 1.8} ${top + 2.6} ${x + 4} ${top + 5.6} ${x + 3.8} ${top + 8.2}C${x + 3.6} ${top + 10.6} ${x + 2} ${top + 11.6} ${x} ${top + 11.6}C${x - 2} ${top + 11.6} ${x - 3.6} ${top + 10.6} ${x - 3.8} ${top + 8.2}C${x - 4} ${top + 5.6} ${x - 1.8} ${top + 2.6} ${x} ${top + 1.2}Z`}
        fill={`url(#${id}p)`}
        stroke="#d98a9c"
        strokeWidth=".35"
      />
      <ellipse cx={x - 1.3} cy={top + 6.4} rx=".9" ry="1.8" fill="#fff" opacity=".7" />
      <circle cx={x} cy={top + 12.2} r=".7" fill={`url(#${id}g)`} />
      <circle cx={x} cy={top + 14.4} r="1.8" fill={`url(#${id}w)`} />
    </g>
  );
}

/**
 * Domed jhumar on a gold chain: a scrolled gold crown and bell cap, a round
 * dome (ivory with gold fleurs, or pink satin with gold crosses), a narrow
 * patterned band, a deep translucent skirt with pearls inside, a ring of
 * fat pink pearl drops and a long centre drop.
 * `chain` is the chain's length above the crown, in drawing units.
 */
export function Jhumar({ tone, className, chain }: { tone: "ivory" | "pink"; className: string; chain: number }) {
  const id = useSvgId();
  const pink = tone === "pink";
  // 12 panels, ribs evenly spaced in longitude: t = sin(angle)
  const ribs = Array.from({ length: 13 }, (_, index) => Math.sin(((-90 + index * 15) * Math.PI) / 180));
  const panels = Array.from({ length: 12 }, (_, index) => (-90 + 7.5 + index * 15) * (Math.PI / 180)).map((angle) => ({
    t: Math.sin(angle),
    sx: Math.max(0.25, Math.cos(angle)),
  }));
  const BAND_HALF = 50.5;
  const front = Array.from({ length: 9 }, (_, index) => 6 + index * 12.25);
  const inner = [18, 31, 43, 55, 67, 79, 92];

  return (
    <svg className={`jhumar ${className}`} viewBox="0 0 110 160" overflow="visible" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="0">
          {pink ? (
            <>
              <stop offset="0" stopColor="#dc8c70" />
              <stop offset=".28" stopColor="#f2ad95" />
              <stop offset=".42" stopColor="#fccab7" />
              <stop offset=".7" stopColor="#eea38b" />
              <stop offset="1" stopColor="#d6876b" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#e7d3bb" />
              <stop offset=".32" stopColor="#fdf6ec" />
              <stop offset=".45" stopColor="#fffcf7" />
              <stop offset=".72" stopColor="#f6eadb" />
              <stop offset="1" stopColor="#dfcab0" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dcb991" />
          <stop offset=".45" stopColor="#f8e9d4" />
          <stop offset="1" stopColor="#eed6b6" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a8782c" />
          <stop offset=".45" stopColor="#f6dc98" />
          <stop offset=".7" stopColor="#d1aa52" />
          <stop offset="1" stopColor="#9c6e26" />
        </linearGradient>
        <radialGradient id={`${id}sh`} cx=".42" cy=".05" r="1.05">
          <stop offset=".45" stopColor="#fff" stopOpacity="0" />
          <stop offset=".8" stopColor={pink ? "#b9604a" : "#a9875a"} stopOpacity=".26" />
          <stop offset="1" stopColor={pink ? "#a2503c" : "#977548"} stopOpacity=".38" />
        </radialGradient>
        <radialGradient id={`${id}w`} cx=".34" cy=".3" r=".78">
          <stop offset="0" stopColor="#fffdf8" />
          <stop offset=".35" stopColor="#f8f1e6" />
          <stop offset=".75" stopColor="#e6d9c8" />
          <stop offset="1" stopColor="#c9b59c" />
        </radialGradient>
        <radialGradient id={`${id}p`} cx=".36" cy=".34" r=".78">
          <stop offset="0" stopColor="#fff6f5" />
          <stop offset=".28" stopColor="#f9d3d6" />
          <stop offset=".65" stopColor="#efabb5" />
          <stop offset="1" stopColor="#d4848f" />
        </radialGradient>
      </defs>

      {/* gold link chain */}
      <path d={`M55 1V${-chain}`} stroke="#a8782c" strokeWidth="2.6" strokeDasharray="3.4 1.4" />
      <path d={`M55 1V${-chain}`} stroke="#f3d68f" strokeWidth=".9" strokeDasharray="3.4 1.4" />

      {/* crown: ring, bead, scrolled gold setting with pearls, neck, bell cap */}
      <g transform="translate(55 2) scale(1.02 1.1) translate(-55 0)">
      <circle cx="55" cy="1.6" r="1.5" fill="none" stroke="#b88a3a" strokeWidth=".9" />
      <g fill={`url(#${id}g)`} stroke="#8f6420" strokeWidth=".35">
        <circle cx="55" cy="5.2" r="2.2" />
        <path d="M55 9C49 6 43.4 9.4 44.6 14.4 45.4 17.6 49.4 18.2 50.6 15.8 51.6 13.8 49.6 11.8 48.2 13" fill="none" stroke={`url(#${id}g)`} strokeWidth="2" strokeLinecap="round" />
        <path d="M55 9C61 6 66.6 9.4 65.4 14.4 64.6 17.6 60.6 18.2 59.4 15.8 58.4 13.8 60.4 11.8 61.8 13" fill="none" stroke={`url(#${id}g)`} strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="55" cy="13.6" rx="3.8" ry="5" />
        <path d="M49.6 18.6C51 21.4 59 21.4 60.4 18.6L58.6 22.4H51.4Z" />
        <path d="M52 22.2H58L57.2 24.6H52.8Z" />
        <ellipse cx="55" cy="25" rx="5" ry="1.3" />
        <path d="M45.4 31.4C46 27.4 50 25.4 55 25.4S64 27.4 64.6 31.4C60.6 32.8 49.4 32.8 45.4 31.4Z" />
      </g>
      <path d="M47 29.6C49.4 27.4 52 26.6 55 26.6" fill="none" stroke="#fff2cc" strokeWidth=".7" opacity=".8" />
      <g fill={`url(#${id}w)`}>
        <circle cx="45.4" cy="14.8" r="2" />
        <circle cx="64.6" cy="14.8" r="2" />
        <circle cx="55" cy="12.4" r="1.9" />
        <circle cx="55" cy="18.8" r="1.6" />
        <circle cx="50.4" cy="20.4" r="1.1" />
        <circle cx="59.6" cy="20.4" r="1.1" />
      </g>
      </g>

      {/* dome */}
      <path d={domePath()} fill={`url(#${id}d)`} stroke="#b88a3a" strokeWidth=".7" />
      <path d={domePath()} fill={`url(#${id}sh)`} />
      {/* satin highlight on each panel */}
      <g fill="#fff" opacity={pink ? 0.22 : 0.4}>
        {panels.map(({ t, sx }) => (
          <path key={t} d={ribPath(t)} stroke="#fff" strokeWidth={2.4 * sx} fill="none" opacity=".6" />
        ))}
      </g>
      <g fill="none" stroke="#b98d3c" strokeWidth="1.1">
        {ribs.map((t) => (
          <path key={t} d={ribPath(t)} />
        ))}
      </g>
      <g fill="none" stroke="#f6e0a4" strokeWidth=".4" opacity=".95">
        {ribs.map((t) => (
          <path key={t} d={ribPath(t)} transform="translate(.45 0)" />
        ))}
      </g>
      {/* pearls round the cap */}
      <g fill={`url(#${id}w)`}>
        {Array.from({ length: 9 }, (_, index) => {
          const t = -1 + index / 4;
          return <circle key={t} cx={55 + t * 11} cy={36 + (1 - t * t) * 0.9} r=".85" />;
        })}
      </g>
      {/* gold motifs on the panels: one row of bud crosses above the band
          (pink), or two rows of fleurs-de-lis (ivory) */}
      {panels.map(({ t, sx }) => {
        if (pink) {
          const x = domeX(t, 27.5);
          return <Cross key={t} x={x} y={DOME_TOP + 27.5 - bandLift(x) * 0.62} sx={sx} />;
        }
        const x1 = domeX(t, 9);
        const x2 = domeX(t, 21);
        return (
          <g key={t}>
            <Fleur x={x1} y={DOME_TOP + 9 - bandLift(x1) * 0.03} size={0.85} sx={sx} />
            <Fleur x={x2} y={DOME_TOP + 21 - bandLift(x2) * 0.3} size={1.3} sx={sx} />
          </g>
        );
      })}

      {/* skirt: the inside of the lamp, seen below the band */}
      <path
        d={`M4 ${BAND_BOTTOM}Q55 ${BAND_BOTTOM - 2 * ARC} 106 ${BAND_BOTTOM}Q55 ${BAND_BOTTOM + 2 * SKIRT} 4 ${BAND_BOTTOM}Z`}
        fill={`url(#${id}s)`}
        stroke="#c9a24b"
        strokeWidth=".5"
      />
      <g stroke="#d6b064" strokeWidth=".45">
        {front.map((x) => (
          <path key={x} d={`M${x} ${frontRim(x)}L55 ${BAND_BOTTOM - ARC + 1}`} />
        ))}
      </g>
      {/* pearls hanging inside, behind the front rim */}
      {inner.map((x, index) => {
        const y = BAND_BOTTOM - bandLift(x);
        const length = index % 2 ? 7 : 10;
        return (
          <g key={x} opacity=".9">
            <path d={`M${x} ${y}V${y + length}`} stroke="#c9a24b" strokeWidth=".5" />
            <circle cx={x} cy={y + length - 2} r="1.3" fill={`url(#${id}w)`} />
            <ellipse cx={x} cy={y + length + 2} rx="2.6" ry="3.4" fill={`url(#${id}p)`} />
          </g>
        );
      })}

      {/* band, arcing gently up across the front */}
      <path
        d={`M${(55 - domeHalf(DOME_DEPTH)).toFixed(2)} ${BAND_TOP}Q55 ${BAND_TOP - 2 * ARC} ${(55 + domeHalf(DOME_DEPTH)).toFixed(2)} ${BAND_TOP}L106 ${BAND_BOTTOM}Q55 ${BAND_BOTTOM - 2 * ARC} 4 ${BAND_BOTTOM}Z`}
        fill={pink ? "#fbf0e4" : "#df9273"}
        stroke="#b88a3a"
        strokeWidth=".8"
      />
      <g fill={`url(#${id}w)`}>
        {Array.from({ length: 21 }, (_, index) => {
          const x = 5 + index * 5;
          return <circle key={x} cx={x} cy={BAND_TOP - bandLift(x) + 0.2} r=".75" />;
        })}
      </g>
      <path
        d={`M4.6 ${BAND_TOP + 1.6}Q55 ${BAND_TOP + 1.6 - 2 * ARC} 105.4 ${BAND_TOP + 1.6}M4 ${BAND_BOTTOM - 1.4}Q55 ${BAND_BOTTOM - 1.4 - 2 * ARC} 106 ${BAND_BOTTOM - 1.4}`}
        fill="none"
        stroke="#d6b064"
        strokeWidth=".5"
      />
      {/* gold dividers in line with the ribs */}
      <g stroke="#c99a3e" strokeWidth=".55">
        {ribs.slice(1, -1).map((t) => {
          const x = 55 + t * BAND_HALF;
          return <path key={t} d={`M${x.toFixed(2)} ${(BAND_TOP + 1.6 - bandLift(x)).toFixed(2)}V${(BAND_BOTTOM - 1.4 - bandLift(x)).toFixed(2)}`} />;
        })}
      </g>
      {panels.map(({ t, sx }) => {
        const x = 55 + t * BAND_HALF;
        const y = (BAND_TOP + BAND_BOTTOM) / 2 - bandLift(x) + 0.1;
        const quarter = 3.1 * sx;
        return pink ? (
          <g key={t}>
            <path d={`M${x} ${y - 2.7}l${2.4 * sx} 2.7-${2.4 * sx} 2.7-${2.4 * sx}-2.7Z`} fill="#f0a3b0" stroke="#c99a3e" strokeWidth=".45" />
            <path d={`M${x} ${y - 1}l${0.9 * sx} 1-${0.9 * sx} 1-${0.9 * sx}-1Z`} fill="#fff4f2" />
            <circle cx={x - quarter} cy={y} r=".55" fill="#d1a548" />
            <circle cx={x + quarter} cy={y} r=".55" fill="#d1a548" />
          </g>
        ) : (
          <g key={t}>
            <BandFlower x={x} y={y} sx={sx} />
            <circle cx={x - quarter} cy={y} r=".45" fill="#f4d48c" />
            <circle cx={x + quarter} cy={y} r=".45" fill="#f4d48c" />
          </g>
        );
      })}

      {/* centre shaft, pearl cluster and long drop */}
      <path d={`M55 ${BAND_BOTTOM - ARC}V118`} stroke="#c9a24b" strokeWidth="1.9" />
      <path d={`M54.5 ${BAND_BOTTOM - ARC}V118`} stroke="#f3d68f" strokeWidth=".6" />
      {/* gold front rim */}
      <path d={`M4 ${BAND_BOTTOM}Q55 ${BAND_BOTTOM + 2 * SKIRT} 106 ${BAND_BOTTOM}`} fill="none" stroke={`url(#${id}g)`} strokeWidth="1.3" />
      <g fill={`url(#${id}w)`}>
        <circle cx="51.6" cy="121.6" r="2.5" />
        <circle cx="58.4" cy="121.6" r="2.5" />
        <circle cx="55" cy="118.4" r="2.5" />
        <circle cx="55" cy="124.8" r="2.5" />
      </g>
      <circle cx="55" cy="121.6" r="1.4" fill={`url(#${id}g)`} />
      <path d="M52.6 127.6h4.8l-.9 2h-3Z" fill={`url(#${id}g)`} />
      <path
        d="M55 129C58 131.4 61.4 137 61 141.6 60.6 145.6 58 147.6 55 147.6S49.4 145.6 49 141.6C48.6 137 52 131.4 55 129Z"
        fill={`url(#${id}p)`}
        stroke="#d98a9c"
        strokeWidth=".4"
      />
      <ellipse cx="53" cy="138.4" rx="1.3" ry="3" fill="#fff" opacity=".65" />
      <circle cx="55" cy="148.4" r=".9" fill={`url(#${id}g)`} />
      <circle cx="55" cy="151.4" r="2.2" fill={`url(#${id}w)`} />

      {/* ring of pearl drops on the front rim, short and long in turn */}
      {front.map((x, index) => (
        <PearlDrop key={x} x={x} y={frontRim(x)} long={index % 2 === 1} id={id} />
      ))}
    </svg>
  );
}

/* ---- pale branch with a bird's nest ---------------------------------- */

type Twig = { points: Point[]; leaves: number; size?: number; droop?: number; start?: number };

/** Point and direction at fraction f along a polyline. */
function along(points: Point[], f: number) {
  const lengths = points.slice(1).map(([x, y], index) => Math.hypot(x - points[index][0], y - points[index][1]));
  let rest = f * lengths.reduce((sum, length) => sum + length, 0);
  for (let index = 0; index < lengths.length; index += 1) {
    if (rest <= lengths[index] || index === lengths.length - 1) {
      const [x0, y0] = points[index];
      const [x1, y1] = points[index + 1];
      const k = Math.min(1, rest / lengths[index]);
      return { x: x0 + (x1 - x0) * k, y: y0 + (y1 - y0) * k, angle: (Math.atan2(y1 - y0, x1 - x0) * 180) / Math.PI };
    }
    rest -= lengths[index];
  }
  return { x: points[0][0], y: points[0][1], angle: 0 };
}

function curve(points: Point[]) {
  // Catmull-Rom through the points, as cubic Béziers
  let d = `M${points[0][0]} ${points[0][1]}`;
  for (let index = 0; index < points.length - 1; index += 1) {
    const p0 = points[Math.max(0, index - 1)];
    const [x1, y1] = points[index];
    const [x2, y2] = points[index + 1];
    const p3 = points[Math.min(points.length - 1, index + 2)];
    d += `C${(x1 + (x2 - p0[0]) / 6).toFixed(1)} ${(y1 + (y2 - p0[1]) / 6).toFixed(1)} ${(x2 - (p3[0] - x1) / 6).toFixed(1)} ${(y2 - (p3[1] - y1) / 6).toFixed(1)} ${x2} ${y2}`;
  }
  return d;
}

/** Broad, pointed sage leaf on a short stalk, pointing along +y. */
function SageLeaf({ x, y, rotate, size }: { x: number; y: number; rotate: number; size: number }) {
  return (
    <g transform={`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rotate.toFixed(0)}) scale(${size})`}>
      <path d="M0 0V2" stroke="#b9b8a8" strokeWidth=".5" />
      <path d="M0 2C3.6 3.4 4.6 7.6 3 11.2 2 13.2 .6 14.4 0 15.2-.6 14.4-2 13.2-3 11.2-4.6 7.6-3.6 3.4 0 2Z" fill="url(#nest-leaf)" stroke="#c2c9bb" strokeWidth=".35" />
      <path d="M0 2.6C.4 7 .3 11 0 14.4" fill="none" stroke="#b3bcab" strokeWidth=".35" />
    </g>
  );
}

function Blossom({ x, y, r, faint = false }: { x: number; y: number; r: number; faint?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`} opacity={faint ? 0.55 : 1}>
      {[0, 72, 144, 216, 288].map((angle) => (
        <path
          key={angle}
          transform={`rotate(${angle + 18})`}
          d={`M0 0C${r * 0.55} ${-r * 0.3} ${r * 0.62} ${-r * 0.92} 0 ${-r}C${-r * 0.62} ${-r * 0.92} ${-r * 0.55} ${-r * 0.3} 0 0Z`}
          fill="url(#nest-petal)"
          stroke="#ecd0cc"
          strokeWidth=".3"
        />
      ))}
      <circle r={r * 0.24} fill="#e6a4a0" />
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <circle key={angle} cx={Math.cos((angle * Math.PI) / 180) * r * 0.36} cy={Math.sin((angle * Math.PI) / 180) * r * 0.36} r={r * 0.05} fill="#d9a46a" />
      ))}
    </g>
  );
}

/**
 * Pale blossom branch with a bird's nest, laid out from the reference:
 * a woody limb rising from the left edge, the nest in its first fork and
 * sprays of sage leaves drooping from thin twigs.
 */
export function NestBranch() {
  const limb: Point[] = [[0, 54], [18, 50], [36, 45], [58, 37], [80, 31], [112, 26], [150, 13], [188, 5], [224, 2], [262, 0]];
  const twigs: Twig[] = [
    { points: [[86, 33], [104, 48], [124, 64], [146, 88]], leaves: 13, size: 1.05, droop: 1, start: 0.12 },
    { points: [[30, 47], [44, 60], [60, 78], [78, 98]], leaves: 10, size: 1, droop: 1, start: 0.15 },
    { points: [[18, 51], [10, 60], [2, 72], [-4, 86]], leaves: 7, size: 0.95, droop: -1 },
    { points: [[128, 21], [146, 26], [164, 36], [180, 48]], leaves: 7, size: 0.85, droop: 1, start: 0.2 },
    { points: [[176, 8], [196, 16], [214, 28], [226, 40]], leaves: 7, size: 0.8, droop: 1, start: 0.2 },
    { points: [[60, 36], [72, 30], [88, 26]], leaves: 3, size: 0.8, droop: -1, start: 0.3 },
    { points: [[150, 13], [170, 9], [196, 6], [230, 4], [270, 2]], leaves: 9, size: 0.75, droop: 1, start: 0.1 },
  ];

  return (
    <svg className="nest-branch" viewBox="0 0 280 110" overflow="visible" aria-hidden="true">
      <defs>
        <linearGradient id="nest-leaf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8ebe4" />
          <stop offset=".6" stopColor="#d9ded4" />
          <stop offset="1" stopColor="#c8cfc2" />
        </linearGradient>
        <radialGradient id="nest-petal" cx="0" cy="0" r="1" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#f2c8c6" />
          <stop offset=".6" stopColor="#fbecea" />
          <stop offset="1" stopColor="#fff9f6" />
        </radialGradient>
      </defs>
      {/* woody limb and twigs */}
      <g fill="none" stroke="#d9d1c8" strokeLinecap="round">
        <path d={curve(limb)} strokeWidth="3.4" />
        <path d={curve(limb)} stroke="#e8e2da" strokeWidth="1.2" transform="translate(0 -.7)" />
        {twigs.map((twig) => (
          <path key={twig.points.join()} d={curve(twig.points)} strokeWidth="1" stroke="#d3ccc2" />
        ))}
      </g>
      {/* leaves alternate along each twig, hanging down and outward */}
      {twigs.map((twig) =>
        Array.from({ length: twig.leaves }, (_, index) => {
          const f = (twig.start ?? 0) + ((1 - (twig.start ?? 0)) * (index + 0.5)) / twig.leaves;
          const { x, y, angle } = along(twig.points, Math.min(f, 0.98));
          const side = index % 2 ? 1 : -1;
          const rotate = angle - 90 + side * 48 + (twig.droop ?? 1) * 10;
          return <SageLeaf key={`${twig.points[0].join()}-${index}`} x={x} y={y} rotate={rotate} size={(twig.size ?? 1) * (0.82 + 0.18 * f)} />;
        }),
      )}
      {/* nest of twigs in the first fork, with two pale blue eggs */}
      <g transform="translate(80 26)">
        <path d="M-17 -2C-15 6 -7 10 0 10S15 6 17 -2C10 1-10 1-17 -2Z" fill="#dacdbd" />
        <g fill="none" stroke="#bfae99" strokeWidth=".55" strokeLinecap="round">
          <path d="M-16 0C-8 5 8 5 16 0M-14 3.6C-6 8 6 8 14 3.6M-11 6.6C-4 9.6 4 9.6 11 6.6" />
          <path d="M-18 -1.6L-12 1M18 -1.4L12 1.4M-9 9 -4 6M9 9 4 6M-17 -3.4-11-1M17-3 10-.6" />
        </g>
        <ellipse cx="-4" cy="-2.4" rx="4.4" ry="3.2" fill="#dde9ec" stroke="#c3d2d6" strokeWidth=".4" />
        <ellipse cx="3.8" cy="-2" rx="4" ry="3" fill="#e6eef0" stroke="#c3d2d6" strokeWidth=".4" />
        <path d="M-16.4 -2.4C-10 .4 10 .4 16.4 -2.4" fill="none" stroke="#cbbba6" strokeWidth="1.3" />
      </g>
      <Blossom x={11} y={58} r={8} />
      <Blossom x={2} y={44} r={5} faint />
      <Blossom x={130} y={52} r={4.2} faint />
      <Blossom x={202} y={30} r={5} faint />
      <Blossom x={240} y={14} r={4} faint />
    </svg>
  );
}

/* ---- seated Ganesha line art and the lotus emblem ------------------- */

export function SeatedGanesh() {
  const id = useSvgId();
  return (
    <svg className="ganesh" viewBox="5 -1 65 76" fill="none" stroke={`url(#${id}s)`} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        {/* userSpaceOnUse keeps the colour on perfectly straight strokes too */}
        <linearGradient id={`${id}s`} gradientUnits="userSpaceOnUse" x1="10" y1="0" x2="62" y2="74">
          <stop offset="0" stopColor="#cf7350" />
          <stop offset=".45" stopColor="#bd8440" />
          <stop offset="1" stopColor="#c9783f" />
        </linearGradient>
      </defs>
      {/* crown */}
      <g stroke="#cc6f52">
        <path d="M28 15.4C28.2 13.6 29.4 12.8 30.6 12.2 30.4 9.6 32.4 8.2 34.2 7.4 34.2 5.6 35.6 5 36.4 4.4 36.4 2.6 37 1.2 38 .4 39 1.2 39.6 2.6 39.6 4.4 40.4 5 41.8 5.6 41.8 7.4 43.6 8.2 45.6 9.6 45.4 12.2 46.6 12.8 47.8 13.6 48 15.4" />
        <path d="M28 15.4Q38 13.4 48 15.4" />
        <path d="M34.4 14.2C34.4 8.6 41.6 8.6 41.6 14.2" strokeWidth="1" />
        <path d="M36 6.2H40M31.4 12.4 33.4 10.2M44.6 12.4 42.6 10.2" strokeWidth=".9" />
        <g fill="#cc6f52" stroke="none">
          <circle cx="38" cy="2.8" r="1" />
          <circle cx="38" cy="11.8" r="1.1" />
          <circle cx="32" cy="13.2" r=".8" />
          <circle cx="44" cy="13.2" r=".8" />
        </g>
      </g>
      {/* ears */}
      <path d="M27.6 18C23.6 14.6 18.8 14.2 14.4 15.6 17.6 19.6 15.2 25.4 17.6 29 19 31.2 21 32.8 23.2 34.4" />
      <path d="M27.2 21C24 18.2 21 17 17.4 17.2" strokeWidth=".9" />
      <path d="M48.4 18C52.4 14.6 57.2 14.2 61.4 15.6 58.4 19.6 60.4 25.4 58.2 29 56.8 31.2 54.8 32.8 52.6 34.4" />
      <path d="M48.8 21C52 18.2 55 17 58.6 17.2" strokeWidth=".9" />
      {/* face */}
      <path d="M28 15.6C27.2 18.4 27.4 20.6 28 23 28.8 25.6 29.4 27.4 29.4 30.4M48 15.6C48.8 18.4 48.4 21 47.8 23.4 46.8 27.6 48.6 32.4 52.6 34.8" />
      <path d="M36.4 19.2Q38 17.8 39.6 19.2 39.4 21.4 38 22.6 36.6 21.4 36.4 19.2Z" strokeWidth=".9" />
      <path d="M29.6 24.4Q31.6 22.2 33.4 24.6M42.8 24.6Q44.6 22.2 46.6 24.4" strokeWidth="1" />
      <g fill="#bd7440" stroke="none">
        <circle cx="38" cy="20.2" r=".8" />
        <circle cx="31.6" cy="24.8" r=".95" />
        <circle cx="44.6" cy="24.8" r=".95" />
      </g>
      {/* trunk, curling to the right, with tusks */}
      <path d="M31.8 29.6C32.8 33 33.2 36.6 35 39.6 38.4 45.4 44.6 46 49 44 51.4 43 53 43.6 53.4 44.2" />
      <path d="M42.6 30C41.6 33 41.2 36 42.4 38.4 44.2 41.6 48.2 39.8 51 40.8 54.4 42.2 55 47.6 52.6 51" />
      <path d="M29.6 30.4 29 35.4Q31.4 35.8 32.4 33.4M45.2 28.4 44.4 35Q46.8 34.8 46.6 32" strokeWidth="1" />
      <path d="M36.6 29.4H39.4M36.8 32.4H39.6M37.4 35.4H40M38.6 38.2H40.6" strokeWidth=".8" />
      {/* shoulders and arms */}
      <path d="M28.4 32.2C24.6 35 20.6 35.4 18.8 39.6 18.2 42.8 16.6 45.2 14.2 47" />
      <path d="M21.6 40V48.8M24.6 38.8C23 42.6 23.2 46.4 24.6 50" strokeWidth="1" />
      <path d="M52.6 34.8C56.6 36.4 58.8 39.4 59.8 43" />
      <path d="M53.6 44.2 57 50" strokeWidth="1" />
      {/* lotus bud in one hand, laddu in the other */}
      <path d="M15.8 32.8C11.6 36.4 9.4 42.6 13.8 47M15.8 32.8C17.4 34.4 18.4 36 19 38" />
      <path d="M15.6 36.4C13.8 39 13.4 41.8 14.4 44.4" strokeWidth=".8" />
      <path d="M56.6 45.8C57.6 41.2 65.4 41 65.4 46.2 65.4 48.2 64.4 49.6 63.4 50.6" />
      <circle cx="61" cy="47.4" r="2.7" strokeWidth="1" />
      {/* belly and sacred thread */}
      <path d="M24.6 50C27.4 59.4 43.4 61 51 54.4" />
      <path d="M30.4 40C30 47.6 34.6 54.4 42 54.6 45.6 54.6 48.8 54 51.6 52.4" strokeWidth="1" />
      <path d="M37.2 56.4H39.2" />
      {/* crossed legs */}
      <g strokeWidth="1.7">
        <path d="M42 72.6 28.8 56.6C24.6 51.4 18 47.8 12.6 49.6 6.8 51.8 6 59.4 10.2 64 13.8 67.8 19 69.4 24 69.4H35.6" />
        <path d="M38 61.4C46.8 60.4 50.4 52.2 59.6 51.6 66 51.4 68.6 57.2 67 62.4 65 68.4 58.6 70.6 52.6 70.6 49 70.6 46 70 42.8 69.4" />
      </g>
      <path d="M38 61.4 40.4 66.6M28.2 70.8C28.8 72.8 29.8 73.4 31 73.4H41" />
    </svg>
  );
}

export function LotusEmblem() {
  const id = useSvgId();
  const gold = "#d2a86e";
  return (
    <svg className="lotus" viewBox="0 0 60 40" aria-hidden="true">
      <defs>
        <linearGradient id={`${id}p`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#f7d2d3" />
          <stop offset="1" stopColor="#efa7ae" />
        </linearGradient>
      </defs>
      <g stroke={gold} strokeWidth=".7" strokeLinejoin="round">
        <path d="M30 35C25 37.6 16 38 11 35.6 17 33 25 33 30 35Z" fill="#f9e3e2" />
        <path d="M30 35C35 37.6 44 38 49 35.6 43 33 35 33 30 35Z" fill="#f9e3e2" />
        <path d="M30 34C21 34 11 31 5.6 25 15 23.4 24.6 27.6 30 34Z" fill="#f8dcdc" />
        <path d="M30 34C39 34 49 31 54.4 25 45 23.4 35.4 27.6 30 34Z" fill="#f8dcdc" />
        <path d="M30 33C23 30 18.4 23 19 14.4 24.6 17 28.6 24 30 33Z" fill={`url(#${id}p)`} />
        <path d="M30 33C37 30 41.6 23 41 14.4 35.4 17 31.4 24 30 33Z" fill={`url(#${id}p)`} />
        <path d="M30 5.4C24 12.4 22 22.4 30 33.4 38 22.4 36 12.4 30 5.4Z" fill="none" />
        <path d="M30 17C26.4 22 26.4 28 30 32.6 33.6 28 33.6 22 30 17Z" fill={`url(#${id}p)`} />
        <path d="M30 .6 32.3 3 30 5.4 27.7 3Z" fill="none" />
        <path d="M19.6 10.6C17.6 9 17.8 6.4 20.6 6 20.8 7.8 20.6 9.4 19.6 10.6Z" fill="#f6c8cb" />
        <path d="M40.4 10.6C42.4 9 42.2 6.4 39.4 6 39.2 7.8 39.4 9.4 40.4 10.6Z" fill="#f6c8cb" />
      </g>
    </svg>
  );
}
