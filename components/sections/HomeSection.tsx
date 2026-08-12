import Image from "next/image";
import { C } from "../constants";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";
import { Sprout } from "../ui/Sprout";

export function Home({ setPage }: { setPage: (page: string) => void }) {
  const values = [
    "Integrity",
    "Quality",
    "Responsibility",
    "Partnership",
    "Innovation",
    "Respect",
  ];
  const products = [
    { name: "Rice", image: "/images/products/rice.avif" },
    { name: "Saffron", image: "/images/products/saffron.avif" },
    { name: "Dates", image: "/images/products/dates.avif" },
    { name: "Sesame", image: "/images/products/sesame.avif" },
    { name: "Chickpeas", image: "/images/products/chickpeas.avif" },
    { name: "Flour", image: "/images/products/flour.avif" },
  ];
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
        className="relative bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.avif')" }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative max-w-[1180px] mx-auto px-5 md:px-8 pt-24 md:pt-[140px] pb-24 md:pb-[140px]">
          <div className="flex flex-col md:flex-row gap-10 md:gap-[60px] items-center flex-wrap">
            <div style={{ flex: "1 1 460px", maxWidth: 640 }}>
              <Eyebrow>FROM NATURE&apos;S FINEST ORIGINS</Eyebrow>
              <h1
                style={{
                  fontFamily: "Fraunces, serif",
                  fontWeight: 500,
                  fontSize: "clamp(42px,6vw,72px)",
                  color: "#ffffff",
                  lineHeight: 1.1,
                  margin: "12px 0 24px",
                }}
              >
                Premium Saffron,
                <br />
                Dates & Rice
              </h1>
              <div
                style={{
                  fontFamily: "Work Sans",
                  fontSize: 14,
                  letterSpacing: "0.1em",
                  color: "#ffffff",
                  marginBottom: 16,
                  fontWeight: 600,
                  textTransform: "uppercase",
                }}
              >
                SOURCED GLOBALLY. DELIVERED WITH TRUST.
              </div>
              <p
                style={{
                  fontFamily: "Work Sans",
                  fontSize: 17,
                  color: "rgba(255,255,255,0.85)",
                  lineHeight: 1.6,
                  maxWidth: 500,
                  marginBottom: 36,
                }}
              >
                KS Foods is a trusted name in the export of premium quality
                Saffron, Dates & Rice, delivering purity, taste and excellence
                across the world.
              </p>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                <Button onClick={() => setPage("products")}>
                  EXPLORE PRODUCTS &gt;
                </Button>
                <div onClick={() => setPage("story")}>
                  <button
                    style={{
                      fontFamily: "Work Sans",
                      fontSize: 14,
                      padding: "12px 24px",
                      background: "transparent",
                      color: "#fff",
                      border: "1px solid rgba(255,255,255,0.4)",
                      cursor: "pointer",
                      textTransform: "uppercase",
                      letterSpacing: "0.05em",
                    }}
                  >
                    ABOUT US
                  </button>
                </div>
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
          {products.map((p, i) => (
            <div
              key={i}
              className="flex flex-col overflow-hidden rounded-md"
              style={{
                border: `1px solid ${C.border}`,
                textAlign: "center",
                background: C.bg,
              }}
            >
              <div
                className="relative w-full h-28 md:h-32 border-b"
                style={{ borderColor: C.border }}
              >
                <Image
                  src={p.image}
                  alt={p.name}
                  fill
                  unoptimized
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="p-4 flex flex-col items-center justify-center">
                <Sprout w={24} />
                <div
                  style={{
                    fontFamily: "Fraunces, serif",
                    fontSize: 16,
                    marginTop: 8,
                    color: C.text,
                  }}
                >
                  {p.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* WHY KS FOODS */}
      <div
        className="py-16 md:py-[90px] px-5 md:px-8"
        style={{ background: C.bgDeep }}
      >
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
                    color: C.textMuted,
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
      <div className="py-16 md:py-[90px] px-5 md:px-8">
        <div className="max-w-[1180px] mx-auto">
          <Eyebrow>Core Values</Eyebrow>
          <H2>Integrity, quality, and everything that follows.</H2>
          <div
            style={{
              display: "flex",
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
      </div>

      {/* KHANDAAN TEASER */}
      <div
        className="py-16 md:py-[90px] px-5 md:px-8"
        style={{ background: C.bgMaroon }}
      >
        <div className="max-w-[1180px] mx-auto flex flex-col md:flex-row gap-10 md:gap-[60px] items-center flex-wrap">
          <div style={{ flex: "1 1 340px", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Image
              src="/logo/3Red.avif"
              alt="KS Khandaan Logo"
              width={280}
              height={280}
              style={{ objectFit: "contain" }}
            />
          </div>
          <div style={{ flex: "1 1 380px" }}>
            <Eyebrow color={C.gold}>Our Consumer Brand</Eyebrow>
            <H2 color={C.text}>KS Khandaan</H2>
            <p
              style={{
                fontFamily: "Fraunces, serif",
                fontStyle: "italic",
                color: C.goldSoft,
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
                color: C.textMuted,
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
        <H2>Let&apos;s Build Something Meaningful Together.</H2>
        <div style={{ marginTop: 30 }}>
          <Button onClick={() => setPage("contact")}>
            Start a Conversation
          </Button>
        </div>
      </div>
    </>
  );
}
