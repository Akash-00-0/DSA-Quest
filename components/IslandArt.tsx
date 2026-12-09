import { useId } from "react";
import styles from "./IslandArt.module.css";

type IslandState = "open" | "complete" | "locked" | "hidden";

const leafPath = "M0 0 C 9 -13, 27 -12, 36 3 C 25 -3, 12 -3, 0 0 Z";

function Palm({ x, y, lean, size, delay }: { x: number; y: number; lean: number; size: number; delay: number }) {
  const topX = lean * 18;
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path d={`M0 0 Q ${lean * 3} -26 ${topX} -50`} className={styles.trunk} />
      <path d={`M0 0 Q ${lean * 3} -26 ${topX} -50`} className={styles.trunkRings} />
      <g transform={`translate(${topX} -50)`}>
        <g className={styles.crown} style={{ animationDelay: `${delay}s` }}>
          {[-42, -8, 22].map((angle) => (
            <path key={`r${angle}`} d={leafPath} transform={`rotate(${angle})`} className={styles.leaf} />
          ))}
          {[-42, -8, 22].map((angle) => (
            <path key={`l${angle}`} d={leafPath} transform={`scale(-1 1) rotate(${angle})`} className={styles.leafDark} />
          ))}
          <path d={leafPath} transform="rotate(-80)" className={styles.leaf} />
          <circle cx={-3} cy={4} r={3.2} className={styles.coconut} />
          <circle cx={3} cy={5} r={3.2} className={styles.coconut} />
        </g>
      </g>
    </g>
  );
}

export default function IslandArt({ seed, color, state }: { seed: number; color: string; state: IslandState }) {
  const id = useId().replace(/:/g, "");
  const flip = seed % 2 === 0;
  const hut = seed % 3 === 0;
  const peak = seed > 10;

  return (
    <svg
      className={`${styles.art} ${styles[state] ?? ""}`}
      viewBox="0 0 240 150"
      role="presentation"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`${id}-shallow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#8ff2e0" stopOpacity="0.85" />
          <stop offset="65%" stopColor="#3fc4c4" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#1b8aa3" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${id}-sand`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbe7b0" />
          <stop offset="100%" stopColor="#d7b46e" />
        </linearGradient>
        <linearGradient id={`${id}-grass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7fd17a" />
          <stop offset="100%" stopColor="#2f7d4d" />
        </linearGradient>
        <linearGradient id={`${id}-rock`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a6b0b6" />
          <stop offset="100%" stopColor="#56626b" />
        </linearGradient>
        <filter id={`${id}-blur`} x="-20%" y="-50%" width="140%" height="200%">
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <radialGradient id={`${id}-reflection`} cx="50%" cy="0%" r="100%">
          <stop offset="0%" stopColor="#0b4f5c" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0b4f5c" stopOpacity="0" />
        </radialGradient>
      </defs>

      <ellipse cx="120" cy="114" rx="128" ry="36" fill="#0a5a6b" opacity="0.35" filter={`url(#${id}-blur)`} />
      <ellipse cx="120" cy="116" rx="116" ry="30" fill={`url(#${id}-shallow)`} />
      <ellipse cx="120" cy="126" rx="80" ry="16" fill={`url(#${id}-reflection)`} />
      <ellipse cx="120" cy="113" rx="98" ry="21" className={styles.foam} />
      <ellipse cx="120" cy="113" rx="106" ry="25" className={`${styles.foam} ${styles.foamOuter}`} />
      <ellipse cx="120" cy="116" rx="122" ry="32" className={styles.ripple} />

      <g transform={flip ? "translate(240 0) scale(-1 1)" : undefined}>
        <ellipse cx="120" cy="110" rx="88" ry="19" fill="#c39d5c" />
        <ellipse cx="120" cy="105" rx="86" ry="18" fill={`url(#${id}-sand)`} />

        {peak && (
          <g>
            <path d="M70 100 L104 34 L116 48 L130 22 L170 100 Z" fill={`url(#${id}-rock)`} />
            <path d="M120 34 L130 22 L138 38 L131 34 L125 40 Z" fill="#eef4f7" opacity="0.85" />
          </g>
        )}

        <path
          d="M48 104 C 56 78, 92 62, 124 64 C 158 66, 184 80, 194 103 C 160 110, 84 111, 48 104 Z"
          fill={`url(#${id}-grass)`}
        />
        <path d="M60 98 C 80 84, 110 78, 140 80" className={styles.grassHighlight} />

        <path d="M34 108 l7 -9 l9 2 l3 8 z" fill={`url(#${id}-rock)`} />
        <path d="M196 110 l5 -7 l8 1 l2 6 z" fill={`url(#${id}-rock)`} />
        <circle cx="96" cy="92" r="7" fill="#2c6e43" />
        <circle cx="104" cy="94" r="6" fill="#3b8a50" />
        <circle cx="170" cy="96" r="5.5" fill="#2c6e43" />

        {hut && (
          <g transform="translate(140 74)">
            <rect x="0" y="6" width="20" height="14" rx="2" fill="#a97c4c" />
            <rect x="7" y="11" width="6" height="9" fill="#5b3d22" />
            <path d="M-4 8 L10 -6 L24 8 Z" fill="#d9b26a" />
            <path d="M-4 8 L10 -6 L24 8" className={styles.roofLine} />
          </g>
        )}

        <Palm x={78} y={96} lean={-0.6} size={1.05} delay={0} />
        <Palm x={98} y={90} lean={0.3} size={0.82} delay={0.7} />
        {!hut && <Palm x={168} y={94} lean={0.7} size={0.9} delay={1.3} />}

        <g transform="translate(124 64)">
          <line x1="0" y1="0" x2="0" y2="-30" className={styles.pole} />
          <path d="M0 -30 L22 -24 L0 -17 Z" fill={state === "complete" ? "#ffd65a" : color} className={styles.flag} />
        </g>
      </g>

      {state === "complete" && (
        <g className={styles.sparkles}>
          <path d="M40 40 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 z" />
          <path d="M200 30 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 z" />
        </g>
      )}

      {(state === "locked" || state === "hidden") && (
        <g filter={`url(#${id}-blur)`} className={styles.mist}>
          <ellipse cx="80" cy="80" rx="60" ry="22" />
          <ellipse cx="160" cy="74" rx="66" ry="24" />
          <ellipse cx="120" cy="100" rx="90" ry="18" />
          {state === "hidden" && <ellipse cx="120" cy="60" rx="80" ry="34" />}
        </g>
      )}
    </svg>
  );
}
