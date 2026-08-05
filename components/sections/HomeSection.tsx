import React from "react";
import { C } from "../constants";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";
import { Button } from "../ui/Button";
import { PhotoBlock } from "../ui/PhotoBlock";
import { Sprout } from "../ui/Sprout";
import { Divider } from "../ui/Divider";

export function Home({ setPage }: { setPage: (page: string) => void }) {
  const values = [
    "Integrity",
    "Quality",
    "Responsibility",
    "Partnership",
    "Innovation",
    "Respect",
  ];
  const products = ["Rice", "Saffron", "Dates", "Sesame", "Chickpeas", "Flour"];
  const why = [
    "Legacy-led leadership",
    "Careful sourcing",
    "Reliable supply",
    "Private label expertise",
    "Global mindset",
    "Relationship-first approach",
  ];
  return (
    <>
      {/* HERO */}
      <div className="max-w-[1180px] mx-auto px-5 md:px-8 pt-16 md:pt-[100px] pb-14 md:pb-[90px]">
        <div className="flex flex-col md:flex-row gap-10 md:gap-[60px] items-center flex-wrap">
          <div style={{ flex: "1 1 460px" }}>
            <Eyebrow>Global Food Sourcing · Since Generations</Eyebrow>
            <h1
              style={{
                fontFamily: "Fraunces, serif",
                fontWeight: 500,
                fontSize: "clamp(38px,5vw,60px)",
                color: C.charcoal,
                lineHeight: 1.08,
                margin: 0,
              }}
            >
              Premium Food.
              <br />
              Trusted Partnerships.
            </h1>
            <p
              style={{
                fontFamily: "Work Sans",
                fontSize: 16.5,
                color: C.charcoal + "b0",
                lineHeight: 1.7,
                marginTop: 24,
                maxWidth: 460,
              }}
            >
              At KS Foods we carefully source premium agricultural products and
              proudly share them with customers across the globe. Every shipment
              reflects our commitment to quality, integrity and enduring
              relationships.
            </p>
            <div style={{ display: "flex", gap: 14, marginTop: 36 }}>
              <Button onClick={() => setPage("products")}>
                Explore Products
              </Button>
              <Button kind="ghost" onClick={() => setPage("contact")}>
                Request Catalogue
              </Button>
            </div>
          </div>
          <div style={{ flex: "1 1 360px", position: "relative" }}>
            <PhotoBlock
              label="Founder Portrait — Warehouse"
              tone="green"
              h={340}
            />
            <div
              style={{
                position: "absolute",
                bottom: -30,
                left: -30,
                background: C.ivory,
                border: `1px solid ${C.charcoal}14`,
                padding: "16px 20px",
                display: "flex",
                gap: 12,
                alignItems: "center",
              }}
            >
              <Sprout w={22} />
              <div
                style={{
                  fontFamily: "Fraunces, serif",
                  fontStyle: "italic",
                  fontSize: 14,
                  color: C.charcoal,
                }}
              >
                Rooted in Legacy.
                <br />
                Growing with the World.
              </div>
            </div>
          </div>
        </div>
      </div>

      <Divider />

      {/* PRODUCTS STRIP */}
      <div className="max-w-[1180px] mx-auto px-5 md:px-8 pb-16 md:pb-[90px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-10 flex-wrap gap-4">
          <div>
            <Eyebrow>Portfolio</Eyebrow>
            <H2>Six categories. One standard of care.</H2>
          </div>
          <Button kind="goldline" onClick={() => setPage("products")}>
            View All Products
          </Button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 md:gap-5">
          {products.map((p) => (
            <div
              key={p}
              style={{
                border: `1px solid ${C.charcoal}14`,
                padding: "28px 20px",
                textAlign: "center",
                background: C.ivory,
              }}
            >
              <Sprout w={28} />
              <div
                style={{
                  fontFamily: "Fraunces, serif",
                  fontSize: 17,
                  marginTop: 14,
                  color: C.charcoal,
                }}
              >
                {p}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WHY KS FOODS */}
      <div className="py-16 md:py-[90px] px-5 md:px-8" style={{ background: C.ivoryDeep }}>
        <div className="max-w-[1180px] mx-auto">
          <Eyebrow>Why KS Foods</Eyebrow>
          <H2>Built on relationships, not transactions.</H2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-[30px] mt-8 md:mt-11">
            {why.map((w, i) => (
              <div key={w} style={{ display: "flex", gap: 16 }}>
                <div
                  style={{
                    fontFamily: "Fraunces, serif",
                    fontSize: 22,
                    color: C.gold,
                    fontStyle: "italic",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div
                  style={{
                    fontFamily: "Work Sans",
                    fontSize: 15,
                    color: C.charcoal + "cc",
                    paddingTop: 3,
                  }}
                >
                  {w}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* VALUES */}
      <div className="py-16 md:py-[90px] px-5 md:px-8 max-w-[1180px] mx-auto text-center">
        <Eyebrow>Core Values</Eyebrow>
        <H2>Integrity, quality, and everything that follows.</H2>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 14,
            marginTop: 40,
          }}
        >
          {values.map((v) => (
            <span
              key={v}
              style={{
                fontFamily: "Work Sans",
                fontSize: 13.5,
                border: `1px solid ${C.gold}66`,
                color: C.greenDeep,
                padding: "10px 22px",
                borderRadius: 20,
              }}
            >
              {v}
            </span>
          ))}
        </div>
      </div>

      {/* KHANDAAN TEASER */}
      <div className="py-16 md:py-[90px] px-5 md:px-8" style={{ background: C.maroonSoft }}>
        <div className="max-w-[1180px] mx-auto flex flex-col md:flex-row gap-10 md:gap-[60px] items-center flex-wrap">
          <div style={{ flex: "1 1 340px" }}>
            <PhotoBlock label="Family Dining Moment" tone="maroon" h={280} />
          </div>
          <div style={{ flex: "1 1 380px" }}>
            <Eyebrow color={C.maroon}>Our Consumer Brand</Eyebrow>
            <H2 color={C.maroon}>KS Khandaan</H2>
            <p
              style={{
                fontFamily: "Fraunces, serif",
                fontStyle: "italic",
                color: C.maroon + "cc",
                fontSize: 18,
                marginTop: 10,
              }}
            >
              Healthy for all Generations.
            </p>
            <p
              style={{
                fontFamily: "Work Sans",
                fontSize: 15,
                color: C.charcoal + "aa",
                lineHeight: 1.7,
                marginTop: 16,
                maxWidth: 440,
              }}
            >
              Inspired by family values — wholesome food, trust and nourishment
              across generations. The same sourcing standard, brought home.
            </p>
            <div style={{ marginTop: 28 }}>
              <Button kind="maroon" onClick={() => setPage("khandaan")}>
                Discover Khandaan
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="py-16 md:py-[100px] px-5 md:px-8 text-center">
        <H2>Let's Build Something Meaningful Together.</H2>
        <div style={{ marginTop: 30 }}>
          <Button onClick={() => setPage("contact")}>
            Start a Conversation
          </Button>
        </div>
      </div>
    </>
  );
}
