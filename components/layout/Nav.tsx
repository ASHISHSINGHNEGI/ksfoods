import React, { useState } from "react";
import Image from "next/image";
import { C } from "../constants";

export function Nav({
  page,
  setPage,
}: {
  page: string;
  setPage: (page: string) => void;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const items = [
    ["home", "Home"],
    ["story", "Our Story"],
    ["products", "Products"],
    ["khandaan", "KS Khandaan"],
    ["contact", "Contact"],
  ];
  return (
    <div
      className="sticky top-0 z-50 border-b"
      style={{
        background: C.ivory + "F2",
        backdropFilter: "blur(6px)",
        borderColor: `${C.charcoal}14`,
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
                      : C.green
                    : C.charcoal + "b0",
                fontWeight: page === key ? 600 : 400,
                paddingBottom: 4,
                borderBottom:
                  page === key
                    ? `2px solid ${key === "khandaan" ? C.maroon : C.green}`
                    : "2px solid transparent",
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-gray-600 focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div
          className="md:hidden flex flex-col border-t px-5 py-4 gap-4"
          style={{ borderColor: `${C.charcoal}14`, background: C.ivory }}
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
                      : C.green
                    : C.charcoal + "b0",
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
