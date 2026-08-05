import React from "react";
import { C } from "../constants";
import { Mark } from "../ui/Mark";

export function Footer({ setPage }: { setPage: (page: string) => void }) {
  return (
    <div
      style={{
        background: C.charcoal,
        color: C.ivory,
        padding: "60px 32px 30px",
      }}
    >
      <div
        style={{
          maxWidth: 1180,
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 40,
        }}
      >
        <div style={{ maxWidth: 320 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 14,
            }}
          >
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
        <div style={{ display: "flex", gap: 60, flexWrap: "wrap" }}>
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
        style={{
          maxWidth: 1180,
          margin: "40px auto 0",
          paddingTop: 24,
          borderTop: `1px solid ${C.ivory}22`,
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
