import React from "react";
import { C } from "../constants";

export function Sprout({ w = 64, color = C.gold, flip = false }) {
  return (
    <svg
      width={w}
      height={w * 1.4}
      viewBox="0 0 60 84"
      style={{ transform: flip ? "scaleX(-1)" : "none" }}
      fill="none"
    >
      <path
        d="M30 82 C30 55 30 40 30 8"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const y = 12 + i * 10;
        const s = 1 - i * 0.09;
        return (
          <g key={i}>
            <path
              d={`M30 ${y} C ${30 - 16 * s} ${y - 6 * s} ${30 - 20 * s} ${y + 2 * s} 30 ${y + 8 * s}`}
              stroke={color}
              strokeWidth="1.3"
              fill="none"
            />
            <path
              d={`M30 ${y} C ${30 + 16 * s} ${y - 6 * s} ${30 + 20 * s} ${y + 2 * s} 30 ${y + 8 * s}`}
              stroke={color}
              strokeWidth="1.3"
              fill="none"
            />
          </g>
        );
      })}
    </svg>
  );
}
