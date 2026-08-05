"use client";
import React, { useState, useEffect } from "react";
import { C, FONTS } from "../components/constants";
import { Nav } from "../components/layout/Nav";
import { Footer } from "../components/layout/Footer";
import { Home } from "../components/sections/HomeSection";
import { StorySection } from "../components/sections/StorySection";
import { ProductsSection } from "../components/sections/ProductsSection";
import { KhandaanSection } from "../components/sections/KhandaanSection";
import { ContactSection } from "../components/sections/ContactSection";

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
    khandaan: KhandaanSection,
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
