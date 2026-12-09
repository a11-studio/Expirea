import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

/** Centered section opener: a small label chip, a serif title, one muted line. */
export function SectionHead({
  eyebrow,
  title,
  children,
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  as?: "h1" | "h2";
}) {
  return (
    <Reveal className="xr-head">
      <span className="xr-chip">{eyebrow}</span>
      <Tag className={Tag === "h1" ? "xr-title xr-title--hero" : "xr-title"}>{title}</Tag>
      {children ? <p className="xr-lede">{children}</p> : null}
    </Reveal>
  );
}
