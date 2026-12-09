import type { ReactNode } from "react";
import { BentoFooter } from "@/components/bento/sections/BentoFooter";
import { BentoNav } from "@/components/bento/sections/BentoNav";
import { serif } from "@/components/bento/sections/fonts";
import "@/components/bento/sections/sections.css";

/** The site's frame in the new style: the nav, the page, the footer. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className={`xr-page ${serif.variable}`}>
      <BentoNav />
      {children}
      <BentoFooter />
    </div>
  );
}
