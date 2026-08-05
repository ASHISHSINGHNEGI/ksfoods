import { C } from "../constants";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";

const inputStyle = {
  fontFamily: "Work Sans",
  fontSize: 14,
  padding: "13px 16px",
  border: `1px solid ${C.charcoal}22`,
  background: C.ivory,
  outline: "none",
};

export function ContactSection() {
  return (
    <div
      style={{
        maxWidth: 720,
        margin: "0 auto",
        padding: "100px 32px",
        textAlign: "center",
      }}
    >
      <Eyebrow>Contact</Eyebrow>
      <H2>Let&apos;s Build Something Meaningful Together.</H2>
      <div
        style={{ marginTop: 40, display: "grid", gap: 16, textAlign: "left" }}
      >
        <input placeholder="Full name" style={inputStyle} />
        <input placeholder="Company" style={inputStyle} />
        <input placeholder="Email" style={inputStyle} />
        <textarea
          placeholder="Tell us what you're sourcing"
          rows={4}
          style={inputStyle}
        />
        <Button>Contact Sales</Button>
      </div>
    </div>
  );
}
