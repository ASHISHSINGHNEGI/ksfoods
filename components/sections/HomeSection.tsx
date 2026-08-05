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
      <div
        style={{ padding: "100px 32px 90px", maxWidth: 1180, margin: "0 auto" }}
      >
        <div
          style={{
            display: "flex",
            gap: 60,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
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
      <div style={{ padding: "0 32px 90px", maxWidth: 1180, margin: "0 auto" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: 40,
            flexWrap: "wrap",
            gap: 16,
          }}
        >
          <div>
            <Eyebrow>Portfolio</Eyebrow>
            <H2>Six categories. One standard of care.</H2>
          </div>
          <Button kind="goldline" onClick={() => setPage("products")}>
            View All Products
          </Button>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
            gap: 20,
          }}
        >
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
      <div style={{ background: C.ivoryDeep, padding: "90px 32px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto" }}>
          <Eyebrow>Why KS Foods</Eyebrow>
          <H2>Built on relationships, not transactions.</H2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
              gap: 30,
              marginTop: 44,
            }}
          >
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
      <div
        style={{
          padding: "90px 32px",
          maxWidth: 1180,
          margin: "0 auto",
          textAlign: "center",
        }}
      >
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
      <div style={{ background: C.maroonSoft, padding: "90px 32px" }}>
        <div
          style={{
            maxWidth: 1180,
            margin: "0 auto",
            display: "flex",
            gap: 60,
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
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
      <div style={{ padding: "100px 32px", textAlign: "center" }}>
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
