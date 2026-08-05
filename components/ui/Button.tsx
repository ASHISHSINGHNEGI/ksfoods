import React from "react";
import { C } from "../constants";

export function Button({
  children,
  kind = "primary",
  onClick,
}: {
  children: React.ReactNode;
  kind?: string;
  onClick?: () => void;
}) {
  const styles = {
    primary: {
      background: C.green,
      color: C.ivory,
      border: `1px solid ${C.green}`,
    },
    ghost: {
      background: "transparent",
      color: C.charcoal,
      border: `1px solid ${C.charcoal}55`,
    },
    maroon: {
      background: C.maroon,
      color: C.ivory,
      border: `1px solid ${C.maroon}`,
    },
    goldline: {
      background: "transparent",
      color: C.gold,
      border: `1px solid ${C.gold}`,
    },
  };
  return (
    <button
      onClick={onClick}
      style={{
        ...styles[kind as keyof typeof styles],
        fontFamily: "Work Sans",
        fontSize: 13.5,
        letterSpacing: "0.04em",
        fontWeight: 500,
        padding: "13px 26px",
        borderRadius: 2,
        cursor: "pointer",
        transition: "opacity .15s",
      }}
      onMouseOver={(e) => (e.currentTarget.style.opacity = "0.82")}
      onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
    >
      {children}
    </button>
  );
}
