import React from "react";
import { C } from "../constants";
import { Sprout } from "./Sprout";

export function Divider({ color = C.gold }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 14,
        margin: "56px 0",
      }}
    >
      <span style={{ width: 40, height: 1, background: color, opacity: 0.5 }} />
      <Sprout w={26} color={color} />
      <span style={{ width: 40, height: 1, background: color, opacity: 0.5 }} />
    </div>
  );
}
