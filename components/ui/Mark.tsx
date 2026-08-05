import React from "react";
import { C } from "../constants";

export function Mark({ size = 40, color = C.green, gold = C.gold }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle
        cx="50"
        cy="52"
        r="30"
        fill="none"
        stroke={gold}
        strokeWidth="3.5"
        opacity="0.9"
      />
      <text
        x="50"
        y="60"
        textAnchor="middle"
        fontFamily="Fraunces, serif"
        fontStyle="italic"
        fontWeight="600"
        fontSize="30"
        fill={color}
      >
        KS
      </text>
      <g transform="translate(28,6)">
        {[0, 1, 2, 3].map((i) => (
          <ellipse
            key={i}
            cx={10 + i * 3}
            cy={i * 6}
            rx="4.2"
            ry="7.5"
            fill={gold}
            transform={`rotate(${-20 + i * 4} ${10 + i * 3} ${i * 6})`}
          />
        ))}
      </g>
    </svg>
  );
}
