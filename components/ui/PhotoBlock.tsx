import React from "react";
import { C } from "../constants";
import { Sprout } from "./Sprout";

export function PhotoBlock({ label, tone = "green", h = 260 }: { label: string, tone?: string, h?: number }) {
  const bg =
    tone === "green"
      ? `linear-gradient(155deg, ${C.greenDeep} 0%, ${C.green} 100%)`
      : tone === "maroon"
        ? `linear-gradient(155deg, ${C.maroon} 0%, #9C3A47 100%)`
        : `linear-gradient(155deg, ${C.ivoryDeep} 0%, #E4D9BF 100%)`;
  return (
    <div
      style={{
        height: h,
        background: bg,
        borderRadius: 3,
        position: "relative",
        overflow: "hidden",
        display: "flex",
        alignItems: "flex-end",
        padding: 18,
      }}
    >
      <div style={{ position: "absolute", top: 14, right: 14, opacity: 0.35 }}>
        <Sprout w={30} color={tone === "neutral" ? C.gold : C.ivory} />
      </div>
      <span
        style={{
          fontFamily: "Work Sans",
          fontSize: 11.5,
          letterSpacing: "0.08em",
          color: tone === "neutral" ? C.charcoal + "99" : C.ivory + "cc",
          textTransform: "uppercase",
        }}
      >
        {label}
      </span>
    </div>
  );
}
