"use client";
import React, { useEffect, useState } from "react";
import { C, FONTS } from "../components/constants";
import { Footer } from "../components/layout/Footer";
import { Nav } from "../components/layout/Nav";
import { ContactSection } from "../components/sections/ContactSection";
import { Home } from "../components/sections/HomeSection";
import { ProductsSection } from "../components/sections/ProductsSection";
import { StorySection } from "../components/sections/StorySection";

import { PrivateLabelSection } from "../components/sections/PrivateLabelSection";

export default function App() {
  const [page, setPage] = useState("home");
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  
  const pages: Record<string, React.ElementType> = {
    home: Home,
    story: StorySection,
    products: ProductsSection,
    // khandaan: KhandaanSection,
    "private-label": PrivateLabelSection,
    contact: ContactSection,
  };
  
  const Page = pages[page];
  
  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text }}>
      <style>{FONTS}</style>
      <Nav page={page} setPage={setPage} theme={theme} setTheme={setTheme} />
      <Page setPage={setPage} />
      <Footer setPage={setPage} />
    </div>
  );
}
