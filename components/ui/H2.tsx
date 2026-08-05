import React from "react";
import { C } from "../constants";

export function H2({
  children,
  color = C.charcoal,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <h2
      style={{
        fontFamily: "Fraunces, serif",
        fontWeight: 500,
        fontSize: "clamp(28px,3.4vw,42px)",
        color,
        lineHeight: 1.15,
        margin: 0,
      }}
    >
      {children}
    </h2>
  );
}
