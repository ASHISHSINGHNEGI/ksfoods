import React from "react";
import { C } from "../constants";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";
import { Sprout } from "../ui/Sprout";

export function ProductsSection() {
  const cats = [
    {
      name: "Rice",
      varieties: [
        "1121 Basmati",
        "1509 Basmati",
        "1718 Basmati",
        "Traditional Basmati",
        "IR64",
        "Sona Masoori",
      ],
    },
    {
      name: "Saffron",
      varieties: ["Super Negin", "Negin", "Sargol", "Pushal"],
    },
    {
      name: "Dates",
      varieties: ["Medjool", "Ajwa", "Mabroom", "Safawi", "Sukkari"],
    },
    { name: "Sesame", varieties: ["Natural White", "Hulled White", "Black"] },
    { name: "Chickpeas", varieties: ["Kabuli", "Desi"] },
    {
      name: "Flour",
      varieties: ["Whole Wheat Atta", "Maida", "Semolina (Suji)"],
    },
  ];
  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "100px 32px" }}>
      <Eyebrow>Product Portfolio</Eyebrow>
      <H2>Every category, export-ready.</H2>
      <p
        style={{
          fontFamily: "Work Sans",
          fontSize: 15,
          color: C.charcoal + "99",
          marginTop: 14,
          maxWidth: 560,
        }}
      >
        Overview · Key Features · Applications · Packaging · Private Label · Why
        KS Foods — the same standard structure across every category.
      </p>
      <div
        style={{
          marginTop: 60,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: 40,
        }}
      >
        {cats.map((c) => (
          <div
            key={c.name}
            style={{ border: `1px solid ${C.charcoal}14`, padding: 28 }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
                marginBottom: 18,
              }}
            >
              <Sprout w={26} />
              <div
                style={{
                  fontFamily: "Fraunces, serif",
                  fontSize: 22,
                  color: C.charcoal,
                }}
              >
                {c.name}
              </div>
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              {c.varieties.map((v) => (
                <span
                  key={v}
                  style={{
                    fontFamily: "Work Sans",
                    fontSize: 12.5,
                    background: C.ivoryDeep,
                    color: C.charcoal + "aa",
                    padding: "6px 12px",
                  }}
                >
                  {v}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
