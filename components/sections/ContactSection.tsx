import { C } from "../constants";
import { Button } from "../ui/Button";
import { Eyebrow } from "../ui/Eyebrow";
import { H2 } from "../ui/H2";

const inputStyle = {
  fontFamily: "Work Sans",
  fontSize: 14,
  padding: "13px 16px",
  border: `1px solid ${C.border}`,
  background: C.bgDeep,
  color: C.text,
  outline: "none",
};

export function ContactSection() {
  return (
    <div className="max-w-[720px] mx-auto py-16 md:py-[100px] px-5 md:px-8 text-center">
      <Eyebrow>Contact</Eyebrow>
      <H2>Let&apos;s Build Something Meaningful Together.</H2>
      <div className="mt-8 md:mt-10 grid gap-4 text-left">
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
