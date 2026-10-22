import React, { useState } from "react";

import { C } from "../constants";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";
import { Button } from "../ui/Button";
import { Divider } from "../ui/Divider";
import { 
  TrendingUp, 
  ShieldCheck, 
  PackageSearch, 
  Truck, 
  CheckCircle2, 
  Zap, 
  ChevronDown,
  ChevronUp
} from "lucide-react";

export function PrivateLabelSection({ setPage }: { setPage: (page: string) => void }) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    if (openFaq === index) setOpenFaq(null);
    else setOpenFaq(index);
  };

  const benefits = [
    {
      title: "Higher Profit Margins",
      description: "Cut out the middleman and own the brand premium.",
      icon: <TrendingUp size={28} color={C.gold} />
    },
    {
      title: "Full Brand Control",
      description: "Custom packaging, logos, labels, and product positioning.",
      icon: <ShieldCheck size={28} color={C.gold} />
    },
    {
      title: "Low MOQs",
      description: "Start small and scale as your demand grows.",
      icon: <PackageSearch size={28} color={C.gold} />
    },
    {
      title: "End-to-End Service",
      description: "R&D, formulation, manufacturing, packaging, and logistics.",
      icon: <Truck size={28} color={C.gold} />
    },
    {
      title: "Quality Assurance",
      description: "Certifications, lab testing, and strict compliance support.",
      icon: <CheckCircle2 size={28} color={C.gold} />
    },
    {
      title: "Fast Turnaround",
      description: "Speed to market compared to building in-house production.",
      icon: <Zap size={28} color={C.gold} />
    }
  ];

  const categories = [
    "Skincare & Cosmetics",
    "Supplements & Wellness",
    "Food & Beverage",
    "Household & Cleaning",
    "Pet Products",
    "Personal Care"
  ];

  const timeline = [
    { step: "1. Consultation", desc: "Discuss your vision, target market, and budget." },
    { step: "2. Product Selection", desc: "Choose from catalog or co-develop a custom formula." },
    { step: "3. Branding & Design", desc: "Our design team supports label and packaging creation." },
    { step: "4. Sampling & Approval", desc: "Receive samples for testing and feedback." },
    { step: "5. Production & QC", desc: "Full-scale manufacturing with rigorous inspections." },
    { step: "6. Delivery & Launch", desc: "Ship to your warehouse or fulfill directly." }
  ];

  const faqs = [
    { q: "What is the minimum order quantity (MOQ)?", a: "Our MOQs are designed to be flexible for growing brands, starting as low as 500 units depending on the product category." },
    { q: "How long does production take?", a: "Standard catalog items take 4-6 weeks. Custom formulations may take 8-12 weeks depending on R&D and testing requirements." },
    { q: "Can I customize the formula and packaging?", a: "Yes! We offer both white label (pre-formulated) and fully custom private label formulations, along with extensive custom packaging options." },
    { q: "Do you help with regulatory compliance?", a: "Absolutely. We ensure all products meet industry standards and can assist with FDA, GMP, and organic certification compliance." },
    { q: "What is the difference between private label and white label?", a: "White label uses our existing proven formulas with your branding. Private label involves creating a custom formula exclusively for your brand." }
  ];

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <div className="py-20 md:py-[120px] px-5 md:px-8 text-center" style={{ background: C.bgDeep }}>
        <div className="max-w-[800px] mx-auto">
          <Eyebrow color={C.gold}>Private Label Services</Eyebrow>
          <h1
            style={{
              fontFamily: "Fraunces, serif",
              fontSize: "clamp(36px, 5vw, 64px)",
              lineHeight: 1.1,
              fontWeight: 600,
              color: C.text,
              marginTop: 20,
              marginBottom: 20
            }}
          >
            Premium Private Label Products,<br/>
            <span style={{ color: C.goldSoft }}>Your Name on Them.</span>
          </h1>
          <p
            style={{
              fontFamily: "Work Sans",
              fontSize: 18,
              color: C.textMuted,
              lineHeight: 1.6,
              maxWidth: 600,
              margin: "0 auto 40px"
            }}
          >
            Launch your own brand without building a factory. We handle the manufacturing, testing, and packaging. You own the brand, the margins, and the success.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button onClick={() => setPage("contact")}>Get a Free Quote</Button>
            <button
              onClick={() => setPage("products")}
              style={{
                background: "transparent",
                border: `1px solid ${C.border}`,
                color: C.text,
                padding: "14px 28px",
                borderRadius: 4,
                fontFamily: "Work Sans",
                fontSize: 13,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                cursor: "pointer",
                transition: "all 0.3s ease"
              }}
              onMouseOver={(e) => (e.currentTarget.style.borderColor = C.gold)}
              onMouseOut={(e) => (e.currentTarget.style.borderColor = C.border)}
            >
              View Our Catalog
            </button>
          </div>
        </div>
      </div>

      <Divider />

      {/* 2. Educational Section */}
      <div className="py-20 md:py-[100px] px-5 md:px-8" style={{ background: C.bg }}>
        <div className="max-w-[1180px] mx-auto text-center">
          <H2>What Is Private Label?</H2>
          <p className="mt-4 text-lg max-w-2xl mx-auto text-center" style={{ color: C.textMuted }}>
            We manufacture it. You brand it. You sell it.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-16">
            {[
              { step: "1. You Choose", desc: "Select from our premium catalog or request a custom formulation tailored to your market." },
              { step: "2. We Produce", desc: "We manufacture, rigorously quality-test, and package to your exact specifications." },
              { step: "3. You Sell", desc: "The product ships with your distinct branding, ready for your shelves or online store." }
            ].map((s, i) => (
              <div key={i} className="p-8 rounded-lg" style={{ background: C.bgAlpha, border: `1px solid ${C.border}` }}>
                <div 
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-6"
                  style={{ background: C.gold, color: C.bgDeep, fontSize: 20, fontWeight: "bold" }}
                >
                  {i + 1}
                </div>
                <h3 style={{ fontFamily: "Fraunces, serif", fontSize: 24, marginBottom: 12 }}>{s.step}</h3>
                <p style={{ color: C.textMuted, lineHeight: 1.6 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Why Partner With Us? */}
      <div className="py-20 md:py-[100px] px-5 md:px-8" style={{ background: C.bgDeep }}>
        <div className="max-w-[1180px] mx-auto">
          <div className="text-center mb-16">
            <Eyebrow color={C.gold}>Value Proposition</Eyebrow>
            <H2>Why Partner With Us?</H2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((b, i) => (
              <div key={i} className="flex gap-5 items-start p-6 rounded-lg hover:bg-white/5 transition-colors duration-300">
                <div className="mt-1">{b.icon}</div>
                <div>
                  <h4 style={{ fontFamily: "Work Sans", fontWeight: 600, fontSize: 18, marginBottom: 8 }}>{b.title}</h4>
                  <p style={{ color: C.textMuted, fontSize: 14, lineHeight: 1.6 }}>{b.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Divider />

      {/* 4. Industries & 5. Timeline */}
      <div className="py-20 md:py-[100px] px-5 md:px-8" style={{ background: C.bg }}>
        <div className="max-w-[1180px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          <div>
            <H2>Industries We Serve</H2>
            <div className="grid grid-cols-2 gap-4 mt-10">
              {categories.map((c, i) => (
                <div 
                  key={i} 
                  className="p-6 text-center rounded border cursor-pointer hover:border-amber-500 transition-all duration-300"
                  style={{ borderColor: C.border, background: C.bgAlpha }}
                >
                  <span style={{ fontFamily: "Work Sans", fontSize: 14, fontWeight: 500 }}>{c}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <H2>Our Proven Process</H2>
            <div className="mt-10 flex flex-col gap-6">
              {timeline.map((t, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full mt-1" style={{ background: C.gold }} />
                    {i !== timeline.length - 1 && <div className="w-px h-full mt-2" style={{ background: C.border }} />}
                  </div>
                  <div className="pb-4">
                    <h4 style={{ fontFamily: "Work Sans", fontWeight: 600, fontSize: 16 }}>{t.step}</h4>
                    <p style={{ color: C.textMuted, fontSize: 14, marginTop: 4 }}>{t.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

      <Divider />

      {/* 6. Social Proof */}
      <div className="py-16 px-5 md:px-8 text-center" style={{ background: C.bgDeep }}>
        <div className="max-w-[1180px] mx-auto flex flex-col md:flex-row justify-around gap-10">
          <div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: 48, color: C.gold }}>500+</div>
            <div style={{ fontFamily: "Work Sans", fontSize: 14, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 8 }}>Brands Launched</div>
          </div>
          <div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: 48, color: C.gold }}>10+</div>
            <div style={{ fontFamily: "Work Sans", fontSize: 14, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 8 }}>Years of Excellence</div>
          </div>
          <div>
            <div style={{ fontFamily: "Fraunces, serif", fontSize: 48, color: C.gold }}>100%</div>
            <div style={{ fontFamily: "Work Sans", fontSize: 14, textTransform: "uppercase", letterSpacing: "0.1em", marginTop: 8 }}>Quality Assured</div>
          </div>
        </div>
      </div>

      {/* 7. FAQ */}
      <div className="py-20 md:py-[100px] px-5 md:px-8" style={{ background: C.bg }}>
        <div className="max-w-[800px] mx-auto">
          <div className="text-center mb-12">
            <H2>Frequently Asked Questions</H2>
          </div>
          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className="border rounded-lg overflow-hidden transition-all duration-300"
                style={{ borderColor: C.border, background: openFaq === i ? C.bgAlpha : "transparent" }}
              >
                <div 
                  className="p-5 flex justify-between items-center cursor-pointer"
                  onClick={() => toggleFaq(i)}
                >
                  <h4 style={{ fontFamily: "Work Sans", fontWeight: 600, fontSize: 16 }}>{faq.q}</h4>
                  {openFaq === i ? <ChevronUp size={20} color={C.gold} /> : <ChevronDown size={20} color={C.textMuted} />}
                </div>
                {openFaq === i && (
                  <div className="px-5 pb-5 pt-0">
                    <p style={{ color: C.textMuted, fontSize: 14, lineHeight: 1.6 }}>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 8. Final CTA Form */}
      <div className="py-20 md:py-[100px] px-5 md:px-8" style={{ background: C.bgDeep }}>
        <div className="max-w-[600px] mx-auto text-center">
          <H2>Ready to Build Your Brand?</H2>
          <p style={{ color: C.textMuted, marginTop: 16, marginBottom: 40 }}>
            Let&apos;s talk about your private label product line. No commitment required.
          </p>
          
          <form className="flex flex-col gap-5 text-left" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <input type="text" placeholder="Your Name" className="w-full p-4 rounded bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-amber-500 transition-colors" />
              <input type="email" placeholder="Email Address" className="w-full p-4 rounded bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-amber-500 transition-colors" />
            </div>
            <input type="text" placeholder="Company Name" className="w-full p-4 rounded bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-amber-500 transition-colors" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <select defaultValue="" className="w-full p-4 rounded bg-[#1e2029] border border-white/10 text-white focus:outline-none focus:border-amber-500 transition-colors">
                <option value="" disabled>Product Interest...</option>
                {categories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select defaultValue="" className="w-full p-4 rounded bg-[#1e2029] border border-white/10 text-white focus:outline-none focus:border-amber-500 transition-colors">
                <option value="" disabled>Estimated Volume...</option>
                <option value="500-1000">500 - 1,000 units</option>
                <option value="1000-5000">1,000 - 5,000 units</option>
                <option value="5000+">5,000+ units</option>
              </select>
            </div>
            <div className="mt-4 text-center">
              <Button>Submit Inquiry</Button>
            </div>
          </form>
        </div>
      </div>
      
    </div>
  );
}
