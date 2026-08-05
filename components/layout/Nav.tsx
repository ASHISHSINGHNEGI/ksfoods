import React from "react";
import { C } from "../constants";
import { Mark } from "../ui/Mark";

export function Nav({ page, setPage }: { page: string; setPage: (page: string) => void }) {
  const items = [
    ["home", "Home"],
    ["story", "Our Story"],
    ["products", "Products"],
    ["khandaan", "KS Khandaan"],
    ["contact", "Contact"],
  ];
  return (
    <div
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: C.ivory + "F2",
        backdropFilter: "blur(6px)",
        borderBottom: `1px solid ${C.charcoal}14`,
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          padding: "16px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            cursor: "pointer",
          }}
          onClick={() => setPage("home")}
        >
          <Mark size={34} />
          <div
            style={{
              fontFamily: "Fraunces, serif",
              fontWeight: 600,
              fontSize: 18,
              color: C.charcoal,
              letterSpacing: "0.01em",
            }}
          >
            KS FOODS
          </div>
        </div>
        <div style={{ display: "flex", gap: 30 }}>
          {items.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setPage(key)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "Work Sans",
                fontSize: 13.5,
                letterSpacing: "0.02em",
                color:
                  page === key
                    ? key === "khandaan"
                      ? C.maroon
                      : C.green
                    : C.charcoal + "b0",
                fontWeight: page === key ? 600 : 400,
                paddingBottom: 4,
                borderBottom:
                  page === key
                    ? `2px solid ${key === "khandaan" ? C.maroon : C.green}`
                    : "2px solid transparent",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
