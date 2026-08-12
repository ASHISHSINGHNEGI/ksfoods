import Image from "next/image";
import { Shield, BadgeCheck, Globe2, Handshake, Lightbulb, Heart } from "lucide-react";
import { C } from "../constants";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";
import { Sprout } from "../ui/Sprout";

export function Home({ setPage }: { setPage: (page: string) => void }) {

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

      {/* PURPOSE, DIRECTION & VALUES */}
      <div className="w-full" style={{ background: C.bg, color: C.text }}>
        {/* A. Vision Block */}
        <div 
          className="relative py-24 md:py-[140px] px-5 md:px-8 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('/images/hero-bg.avif')",
            backgroundAttachment: "fixed" 
          }}
        >
          <div className="absolute inset-0 bg-black/70"></div>
          <div className="relative max-w-[900px] mx-auto text-center">
            <Eyebrow color={C.gold}>Our Vision</Eyebrow>
            <h2
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: "clamp(32px, 4vw, 48px)",
                fontWeight: 500,
                color: "#fff",
                lineHeight: 1.3,
                marginTop: 20
              }}
            >
              To become a globally trusted food company recognised for quality, integrity and lasting partnerships.
            </h2>
          </div>
        </div>

        {/* B. Mission Block */}
        <div className="py-20 md:py-[120px] px-5 md:px-8" style={{ background: C.bgDeep }}>
          <div className="max-w-[1000px] mx-auto text-center">
            <Eyebrow color={C.gold}>Our Mission</Eyebrow>
            <h2
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: "clamp(28px, 3vw, 42px)",
                fontWeight: 400,
                color: C.text,
                lineHeight: 1.4,
                marginTop: 20,
                maxWidth: 800,
                margin: "20px auto 0"
              }}
            >
              To responsibly source, carefully process and consistently deliver premium food products while creating value for customers, farmers and communities.
            </h2>
            
            <div className="flex justify-center items-center gap-4 md:gap-8 mt-12 opacity-80 flex-wrap">
               <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: C.gold }}>Farm</span>
               <div className="w-8 h-px bg-current opacity-30"></div>
               <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: C.gold }}>Process</span>
               <div className="w-8 h-px bg-current opacity-30"></div>
               <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: C.gold }}>Deliver</span>
               <div className="w-8 h-px bg-current opacity-30"></div>
               <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: C.gold }}>Community</span>
            </div>
          </div>
        </div>

        {/* C. Core Values Grid */}
        <div className="py-20 md:py-[120px] px-5 md:px-8" style={{ background: C.bg }}>
          <div className="max-w-[1180px] mx-auto">
            <div className="text-center mb-16">
              <Eyebrow color={C.gold}>What We Stand For</Eyebrow>
              <H2>Our Core Values</H2>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-12">
              {[
                { name: "Integrity", desc: "We do what is right, even when no one is watching.", icon: <Shield size={36} color={C.gold} strokeWidth={1.5} /> },
                { name: "Quality", desc: "Every product meets the highest standards from source to shelf.", icon: <BadgeCheck size={36} color={C.gold} strokeWidth={1.5} /> },
                { name: "Responsibility", desc: "We steward resources, people and the planet with care.", icon: <Globe2 size={36} color={C.gold} strokeWidth={1.5} /> },
                { name: "Partnership", desc: "We grow stronger by building trust with farmers, customers and communities.", icon: <Handshake size={36} color={C.gold} strokeWidth={1.5} /> },
                { name: "Innovation", desc: "We continuously improve how we source, process and deliver.", icon: <Lightbulb size={36} color={C.gold} strokeWidth={1.5} /> },
                { name: "Respect", desc: "We value every person and relationship that brings food to the table.", icon: <Heart size={36} color={C.gold} strokeWidth={1.5} /> },
              ].map((v, i) => (
                <div key={i} className="flex flex-col items-center md:items-start text-center md:text-left group">
                  <div className="mb-6 p-4 rounded-full transition-transform duration-500 group-hover:-translate-y-2" style={{ background: C.bgAlpha }}>
                    {v.icon}
                  </div>
                  <h3 style={{ fontFamily: "Work Sans", fontSize: 22, fontWeight: 600, marginBottom: 12, color: C.text }}>
                    {v.name}
                  </h3>
                  <p style={{ fontFamily: "Work Sans", fontSize: 15, color: C.textMuted, lineHeight: 1.7, fontWeight: 300 }}>
                    {v.desc}
                  </p>
                </div>
              ))}
            </div>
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
