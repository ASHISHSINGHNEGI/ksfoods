import React from "react";
import Image from "next/image";
import { C } from "../constants";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";
import { Sprout } from "../ui/Sprout";

export function ProductsSection() {
  const cats = [
    {
      name: "Rice",
      image: "/images/products/rice.avif",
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
      image: "/images/products/saffron.avif",
      varieties: ["Super Negin", "Negin", "Sargol", "Pushal"],
    },
    {
      name: "Dates",
      image: "/images/products/dates.avif",
      varieties: ["Medjool", "Ajwa", "Mabroom", "Safawi", "Sukkari"],
    },
    {
      name: "Sesame",
      image: "/images/products/sesame.avif",
      varieties: ["Natural White", "Hulled White", "Black"],
    },
    {
      name: "Chickpeas",
      image: "/images/products/chickpeas.avif",
      varieties: ["Kabuli", "Desi"],
    },
    {
      name: "Flour",
      image: "/images/products/flour.avif",
      varieties: ["Whole Wheat Atta", "Maida", "Semolina (Suji)"],
    },
  ];
  return (
    <div className="max-w-[1180px] mx-auto px-5 md:px-8 py-16 md:py-[100px]">
      <Eyebrow>Product Portfolio</Eyebrow>
      <H2>Every category, export-ready.</H2>
      <p
        style={{
          fontFamily: "Work Sans",
          fontSize: 15,
          color: C.textMuted,
          marginTop: 14,
          maxWidth: 560,
        }}
      >
        Overview · Key Features · Applications · Packaging · Private Label · Why
        KS Foods — the same standard structure across every category.
      </p>
      <div className="mt-10 md:mt-[60px] grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
        {cats.map((c) => (
          <div
            key={c.name}
            className="flex flex-col overflow-hidden rounded-md"
            style={{ border: `1px solid ${C.border}` }}
          >
            <div
              className="relative w-full h-48 md:h-56 border-b"
              style={{ borderColor: C.border }}
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                unoptimized
                style={{ objectFit: "cover" }}
              />
            </div>
            <div className="p-6 md:p-7 flex-grow">
              <div className="flex items-center gap-3 mb-4 md:mb-[18px]">
                <Sprout w={26} />
                <div
                  style={{
                    fontFamily: "Fraunces, serif",
                    fontSize: 22,
                    color: C.text,
                  }}
                >
                  {c.name}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {c.varieties.map((v) => (
                  <span
                    key={v}
                    style={{
                      fontFamily: "Work Sans",
                      fontSize: 12.5,
                      background: C.bgDeep,
                      color: C.textMuted,
                      padding: "6px 12px",
                    }}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
