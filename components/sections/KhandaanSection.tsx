import React from "react";
import { C } from "../constants";
import { Sprout } from "../ui/Sprout";
import { Button } from "../ui/Button";
import { PhotoBlock } from "../ui/PhotoBlock";

export function KhandaanSection() {
  return (
    <>
      <div
        className="pt-16 md:pt-[100px] pb-16 md:pb-[80px] px-5 md:px-8"
        style={{
          background: `linear-gradient(180deg, ${C.maroonSoft} 0%, ${C.ivory} 100%)`,
        }}
      >
        <div className="max-w-[1180px] mx-auto text-center flex flex-col items-center">
          <Sprout w={40} color={C.maroon} />
          <h1
            style={{
              fontFamily: "Fraunces, serif",
              fontWeight: 600,
              fontSize: "clamp(36px,5vw,56px)",
              color: C.maroon,
              margin: "18px 0 4px",
            }}
          >
            Khandaan
          </h1>
          <p
            style={{
              fontFamily: "Fraunces, serif",
              fontStyle: "italic",
              fontSize: 19,
              color: C.gold,
            }}
          >
            Healthy for all Generations
          </p>
          <p
            style={{
              fontFamily: "Work Sans",
              fontSize: 15.5,
              color: C.charcoal + "aa",
              maxWidth: 520,
              margin: "24px auto 0",
              lineHeight: 1.7,
            }}
          >
            KS Khandaan is our consumer-facing brand — inspired by family
            values. It stands for wholesome food, trust and nourishment across
            generations.
          </p>
          <div style={{ marginTop: 30 }}>
            <Button kind="maroon">Explore Khandaan Products</Button>
          </div>
        </div>
      </div>
      <div className="max-w-[1180px] mx-auto py-16 md:py-[80px] px-5 md:px-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[30px]">
        <PhotoBlock label="Multi-generational Dining" tone="maroon" h={300} />
        <PhotoBlock label="Wholesome Everyday Meals" tone="maroon" h={300} />
      </div>
    </>
  );
}
