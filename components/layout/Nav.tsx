import React, { useState } from "react";
import Image from "next/image";
import { C } from "../constants";

export function Nav({
  page,
  setPage,
  theme,
  setTheme,
}: {
  page: string;
  setPage: (page: string) => void;
  theme?: string;
  setTheme?: (theme: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const items = [
    ["home", "Home"],
    ["story", "Our Story"],
    ["products", "Products"],
    ["private-label", "Private Label"],
    // ["khandaan", "KS Khandaan"],
    ["contact", "Contact"],
  ];
  return (
    <div
      className="sticky top-0 z-50 border-b"
      style={{
        background: C.bgAlpha,
        backdropFilter: "blur(6px)",
        borderColor: C.border,
      }}
    >
      <div className="max-w-[1180px] mx-auto px-5 md:px-[30px] py-4 flex items-center justify-between">
        <div
          className="flex items-center gap-2.5 cursor-pointer"
          onClick={() => {
            setPage("home");
            setIsOpen(false);
          }}
        >
          <Image
            src="/logo/3.avif"
            alt="KS Foods Logo"
            width={80}
            height={36}
            style={{ objectFit: "contain" }}
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-[30px]">
          {items.map(([key, label]) => (
            <button
              key={key}
              onClick={() => setPage(key)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "Work Sans",
                fontSize: 13.5,
                letterSpacing: "0.02em",
                color:
                  page === key
                    ? key === "khandaan"
                      ? C.maroon
                      : C.gold
                    : C.textMuted,
                fontWeight: page === key ? 600 : 400,
                paddingBottom: 4,
                borderBottom:
                  page === key
                    ? `2px solid ${key === "khandaan" ? C.maroon : C.gold}`
                    : "2px solid transparent",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          {/* Theme Toggle Button */}
          {setTheme && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              style={{ color: C.text, cursor: "pointer", background: "none", border: "none", padding: "4px" }}
              title="Toggle Theme"
            >
              {theme === "dark" ? (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
              )}
            </button>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 focus:outline-none"
            style={{ color: C.text }}
            onClick={() => setIsOpen(!isOpen)}
          >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          className="md:hidden flex flex-col border-t px-5 py-4 gap-4"
          style={{ borderColor: C.border, background: C.bg }}
        >
          {items.map(([key, label]) => (
            <button
              key={key}
              onClick={() => {
                setPage(key);
                setIsOpen(false);
              }}
              className="text-left py-2"
              style={{
                background: "none",
                border: "none",
                fontFamily: "Work Sans",
                fontSize: 16,
                color:
                  page === key
                    ? key === "khandaan"
                      ? C.maroon
                      : C.gold
                    : C.textMuted,
                fontWeight: page === key ? 600 : 400,
              }}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
