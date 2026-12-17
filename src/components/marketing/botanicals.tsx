/** Original decorative botanicals drawn for Hitsim Studio. Decorative only. */

type Props = { className?: string };

const PETALS = [0, 45, 90, 135, 180, 225, 270, 315];

export function Bloom({ className }: Props) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <g transform="translate(60 60)">
        <path
          d="M-6 8 C -40 20, -52 44, -46 58 C -30 46, -18 30, -6 8Z"
          fill="#a7b29c"
          opacity="0.75"
        />
        <path d="M8 6 C 40 12, 56 30, 54 46 C 38 38, 22 24, 8 6Z" fill="#b9c2ae" opacity="0.7" />
        {PETALS.map((r) => (
          <ellipse
            key={`o${r}`}
            rx="17"
            ry="30"
            cy="-20"
            fill="#ead4d0"
            transform={`rotate(${r})`}
          />
        ))}
        {PETALS.map((r) => (
          <ellipse
            key={`m${r}`}
            rx="12"
            ry="21"
            cy="-13"
            fill="#dcb3b1"
            transform={`rotate(${r + 22.5})`}
          />
        ))}
        {PETALS.slice(0, 6).map((r) => (
          <ellipse
            key={`i${r}`}
            rx="8"
            ry="13"
            cy="-7"
            fill="#c99b9a"
            transform={`rotate(${r * 1.5})`}
          />
        ))}
        <circle r="6" fill="#9e6664" opacity="0.55" />
      </g>
    </svg>
  );
}

const BUDS: Array<[number, number]> = [
  [18, 10],
  [30, 6],
  [42, 12],
  [12, 22],
  [50, 24],
  [26, 18],
  [36, 26],
  [58, 14],
  [8, 34],
  [46, 36],
];

/** Baby's breath sprig. */
export function Sprig({ className }: Props) {
  return (
    <svg viewBox="0 0 64 96" className={className} aria-hidden="true">
      <g stroke="#a7b29c" strokeWidth="1.2" fill="none" strokeLinecap="round">
        <path d="M32 96 C 32 70, 30 50, 30 30" />
        {BUDS.map(([x, y]) => (
          <path
            key={`${x}-${y}`}
            d={`M30 ${Math.max(y + 20, 40)} Q ${(x + 30) / 2} ${y + 8}, ${x} ${y}`}
          />
        ))}
      </g>
      {BUDS.map(([x, y]) => (
        <circle
          key={`b${x}-${y}`}
          cx={x}
          cy={y}
          r="3.2"
          fill="#ffffff"
          stroke="#e5ded6"
          strokeWidth="0.8"
        />
      ))}
    </svg>
  );
}
