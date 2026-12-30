import Image from "next/image";

// Coordinates use a 640-unit-wide editor snapshot. The crop and annotations
// scale together, so the arrows stay on the controls at any viewport width.
type Props = {
  file: "select-aspect-ratio" | "europe" | "import-audio" | `route/${string}`;
  alt?: string;
  crop: [number, number, number, number];
  marks: [
    x: number,
    y: number,
    targetX: number,
    targetY: number,
    instruction: string,
  ][];
};

export function Snapshot({
  file,
  alt = "Chizu editor",
  crop: [left, top, width, height],
  marks,
}: Props) {
  return (
    <figure className="my-6 overflow-hidden rounded-2xl border border-ink/10 bg-white">
      <div
        className="relative overflow-hidden bg-ink"
        style={{ aspectRatio: width / height }}
      >
        <Image
          src={`/${file}.webp`}
          alt={alt}
          width={
            file.startsWith("route/") ? 1280 : file === "europe" ? 1440 : 1120
          }
          height={
            file.startsWith("route/") ? 760 : file === "europe" ? 986 : 630
          }
          unoptimized
          className="absolute max-w-none"
          style={{
            width: (640 / width) * 100 + "%",
            left: (-left / width) * 100 + "%",
            top: (-top / height) * 100 + "%",
          }}
        />
        <svg
          aria-hidden="true"
          viewBox={[left, top, width, height].join(" ")}
          className="absolute inset-0 w-full drop-shadow-md"
        >
          {marks.map(([x, y, tx, ty], i) => {
            const angle = (Math.atan2(ty - y, tx - x) * 180) / Math.PI;
            return (
              <g key={i} fill="#ffd35d">
                <path
                  d={`M${x} ${y}L${tx} ${ty}`}
                  stroke="#ffd35d"
                  strokeWidth={width * 0.007}
                />
                <path
                  transform={`translate(${tx} ${ty}) rotate(${angle}) scale(${width / 400})`}
                  d="M2 0L-9 -6V6Z"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={width * 0.032}
                  stroke="#102d27"
                  strokeWidth={width * 0.004}
                />
                <text
                  x={x}
                  y={y}
                  dy=".34em"
                  textAnchor="middle"
                  fill="#102d27"
                  fontWeight="900"
                  fontSize={width * 0.038}
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <figcaption className="grid gap-2 p-4 text-base font-semibold">
        {marks.map(([, , , , instruction], i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#ffd35d] text-sm font-extrabold">
              {i + 1}
            </span>
            {instruction}
          </div>
        ))}
      </figcaption>
    </figure>
  );
}
