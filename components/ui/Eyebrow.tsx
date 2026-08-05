import React from "react";
import { C } from "../constants";

export function Eyebrow({
  children,
  color = C.gold,
}: {
  children: React.ReactNode;
  color?: string;
}) {
  return (
    <div
      style={{
        fontFamily: "Work Sans",
        fontSize: 12.5,
        letterSpacing: "0.18em",
        textTransform: "uppercase",
        color,
        fontWeight: 600,
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  );
}
