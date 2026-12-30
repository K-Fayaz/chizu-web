"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
// Natural Earth boundaries projected from world-atlas countries-50m. See map-license.txt.
import map from "./map.json";
import styles from "../guide.module.css";

const reveals = ["Fade in", "Directional wipe", "Radial fill", "Split reveal"];

export function Demo() {
  const [flag, setFlag] = useState(true);
  const [effect, setEffect] = useState(1);
  const [run, setRun] = useState(0);
  return (
    <div className={styles.demo}>
      <svg
        viewBox="0 0 720 360"
        role="img"
        aria-label={`Switzerland with a ${flag ? "Swiss flag" : "teal"} fill`}
      >
        <defs>
          <clipPath id="swiss">
            <path d={map.swiss} />
          </clipPath>
        </defs>
        <rect width="720" height="360" fill="#e5eddc" />
        <path d={map.borders} stroke="#a0b5a9" fill="none" strokeWidth="2" />
        <g fill="#526c61" fontSize="18" fontWeight="700" textAnchor="middle">
          <text x="90" y="153">
            France
          </text>
          <text x="457" y="38">
            Germany
          </text>
          <text x="646" y="130">
            Austria
          </text>
          <text x="480" y="324">
            Italy
          </text>
        </g>
        <g clipPath="url(#swiss)">
          <g key={run} className={run ? styles["effect" + effect] : undefined}>
            <rect
              width="720"
              height="360"
              fill={flag ? "#e62d2d" : "#0e827a"}
            />
            {flag && (
              <path
                d="M360 114V246M294 180H426"
                stroke="white"
                strokeWidth="40"
              />
            )}
          </g>
        </g>
        <path d={map.swiss} fill="none" stroke="white" strokeWidth="3" />
      </svg>
      <div className="flex flex-wrap items-end gap-4 p-5">
        <label>
          Fill
          <select
            value={Number(flag)}
            onChange={(e) => {
              setFlag(e.target.value === "1");
              setRun(run + 1);
            }}
          >
            <option value="0">Solid color</option>
            <option value="1">Swiss flag</option>
          </select>
        </label>
        <label>
          Paint animation
          <select
            value={effect}
            onChange={(e) => {
              setEffect(Number(e.target.value));
              setRun(run + 1);
            }}
          >
            {reveals.map((name, i) => (
              <option key={name} value={i}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <button
          className="flex h-11 cursor-pointer items-center gap-2 rounded-lg bg-ink px-4 text-white hover:bg-brand"
          onClick={() => setRun(run + 1)}
        >
          <RotateCcw size={16} />
          Replay
        </button>
      </div>
    </div>
  );
}
