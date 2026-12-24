import styles from "./Pacific.module.css";

// Natural Earth coastlines and relief, projected from the desktop app's map data.
// Each SVG shares the 520 x 760 coordinate system of the basemap underneath it.
export function Pacific() {
  return (
    <div aria-hidden className={styles.pacific}>
      <svg className={styles.mobile} viewBox="0 0 390 60" preserveAspectRatio="none">
        <path className={styles.route} d="M80 44 Q195 -1 310 44" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className={styles.japan}>
        <svg viewBox="0 0 520 760">
          <path className={styles.route} d="M177 252 Q340 130 540 125" />
          <Stop x={177} y={252} label="Tokyo" />
        </svg>
      </div>
      <div className={styles.california}>
        <svg viewBox="0 0 520 760">
          <path className={styles.route} d="M-20 119 Q186 124 343 230" />
          <Stop x={343} y={230} label="San Francisco" />
          <g transform="translate(216 164) rotate(22)">
            <path
              className={styles.plane}
              d="M18 0Q17 -2.4 11 -2.4H4L-5 -16H-8L-4 -2.4L-12 -1.7L-15 -6H-17L-16 0L-17 6H-15L-12 1.7L-4 2.4L-8 16H-5L4 2.4H11Q17 2.4 18 0Z"
            />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Stop({ x, y, label }: { x: number; y: number; label: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="17" fill="#f47437" opacity=".22" />
      <circle r="8" fill="#ed6122" stroke="white" strokeWidth="3" />
      <text y="38" textAnchor="middle">
        {label}
      </text>
    </g>
  );
}
