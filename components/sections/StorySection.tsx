import React from "react";
import { C } from "../constants";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";
import { Divider } from "../ui/Divider";

export function StorySection() {
  const timeline = [
    "Early Years",
    "Building Businesses",
    "Industry Leadership",
    "Global Perspective",
    "Founding KS Foods",
    "Future Vision",
  ];
  return (
    <div className="max-w-[1180px] mx-auto px-5 md:px-8 py-16 md:py-[100px]">
      <Eyebrow>Chairman's Story</Eyebrow>
      <H2>Mr. Kawaljit Singh Arora</H2>
      <p
        style={{
          fontFamily: "Work Sans",
          fontSize: 15.5,
          color: C.charcoal + "aa",
          lineHeight: 1.7,
          maxWidth: 620,
          marginTop: 18,
        }}
      >
        An entrepreneurial journey from early inspiration to global food
        leadership — the philosophy and vision behind KS Foods.
      </p>
      <div className="mt-10 md:mt-[60px] grid grid-cols-2 md:grid-cols-3 lg:flex lg:flex-wrap gap-6 lg:gap-0">
        {timeline.map((t, i) => (
          <div
            key={t}
            className="flex-1 lg:basis-[160px] pb-6 md:pb-[30px] lg:pr-[18px] relative"
          >
            <div
              style={{
                fontFamily: "Fraunces, serif",
                fontStyle: "italic",
                color: C.gold,
                fontSize: 15,
              }}
            >
              {String(i + 1).padStart(2, "0")}
            </div>
            <div
              style={{
                fontFamily: "Work Sans",
                fontSize: 14,
                fontWeight: 500,
                color: C.charcoal,
                marginTop: 8,
              }}
            >
              {t}
            </div>
            {i < timeline.length - 1 && (
              <div
                style={{
                  position: "absolute",
                  top: 8,
                  right: 0,
                  width: "60%",
                  height: 1,
                  background: C.gold + "55",
                }}
              />
            )}
          </div>
        ))}
      </div>
      <Divider />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[30px]">
        <div>
          <Eyebrow>Vision</Eyebrow>
          <p
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: 20,
              color: C.charcoal,
              lineHeight: 1.5,
            }}
          >
            To become a globally trusted food company recognised for quality,
            integrity and lasting partnerships.
          </p>
        </div>
        <div>
          <Eyebrow>Mission</Eyebrow>
          <p
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: 20,
              color: C.charcoal,
              lineHeight: 1.5,
            }}
          >
            To responsibly source, carefully process and consistently deliver
            premium food products — creating value for customers, farmers and
            communities.
          </p>
        </div>
      </div>
    </div>
  );
}
