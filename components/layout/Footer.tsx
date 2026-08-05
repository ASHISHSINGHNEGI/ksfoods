import React from "react";
import { C } from "../constants";
import { Mark } from "../ui/Mark";

export function Footer({ setPage }: { setPage: (page: string) => void }) {
  return (
    <div
      className="px-5 md:px-8 py-10 md:py-[60px] pb-8 md:pb-[30px]"
      style={{
        background: C.charcoal,
        color: C.ivory,
      }}
    >
      <div className="max-w-[1180px] mx-auto flex flex-col md:flex-row justify-between flex-wrap gap-10 md:gap-10">
        <div className="max-w-[320px]">
          <div className="flex items-center gap-2.5 mb-3.5">
            <Mark size={30} color={C.ivory} gold={C.goldSoft} />
            <span
              style={{
                fontFamily: "Fraunces, serif",
                fontSize: 17,
                fontWeight: 600,
              }}
            >
              KS FOODS
            </span>
          </div>
          <p
            style={{
              fontFamily: "Work Sans",
              fontSize: 13.5,
              color: C.ivory + "aa",
              lineHeight: 1.6,
            }}
          >
            Sourced with Care, Shared with the World.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-10 md:gap-[60px] flex-wrap">
          <div>
            <div
              style={{
                fontFamily: "Work Sans",
                fontSize: 11.5,
                letterSpacing: "0.12em",
                color: C.goldSoft,
                marginBottom: 14,
                textTransform: "uppercase",
              }}
            >
              Explore
            </div>
            {["home", "story", "products", "khandaan"].map((k) => (
              <div
                key={k}
                onClick={() => setPage(k)}
                style={{
                  cursor: "pointer",
                  fontFamily: "Work Sans",
                  fontSize: 13.5,
                  color: C.ivory + "cc",
                  marginBottom: 10,
                  textTransform: "capitalize",
                }}
              >
                {k === "khandaan"
                  ? "KS Khandaan"
                  : k === "story"
                    ? "Our Story"
                    : k}
              </div>
            ))}
          </div>
          <div>
            <div
              style={{
                fontFamily: "Work Sans",
                fontSize: 11.5,
                letterSpacing: "0.12em",
                color: C.goldSoft,
                marginBottom: 14,
                textTransform: "uppercase",
              }}
            >
              Connect
            </div>
            <div
              style={{
                fontFamily: "Work Sans",
                fontSize: 13.5,
                color: C.ivory + "cc",
                marginBottom: 10,
              }}
            >
              Request Catalogue
            </div>
            <div
              style={{
                fontFamily: "Work Sans",
                fontSize: 13.5,
                color: C.ivory + "cc",
                marginBottom: 10,
              }}
            >
              Private Label Enquiry
            </div>
            <div
              style={{
                fontFamily: "Work Sans",
                fontSize: 13.5,
                color: C.ivory + "cc",
              }}
            >
              Contact Sales
            </div>
          </div>
        </div>
      </div>
      <div
        className="max-w-[1180px] mx-auto mt-10 pt-6 border-t"
        style={{
          borderColor: `${C.ivory}22`,
          fontFamily: "Work Sans",
          fontSize: 12,
          color: C.ivory + "77",
        }}
      >
        © KS Foods · Rice · Saffron · Dates · Sesame · Chickpeas · Flour
      </div>
    </div>
  );
}
