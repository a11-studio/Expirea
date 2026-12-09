"use client";

import { AppleIcon } from "@/components/AppStoreButton";
import Link from "next/link";
import { useEffect, useState } from "react";
import { appStoreUrl, site } from "@/lib/site";

const links = [
  { href: "/#how", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#faq", label: "FAQ" },
  { href: "/privacy", label: "Privacy" },
] as const;

function Logo({ withName = true, tabIndex }: { withName?: boolean; tabIndex?: number }) {
  return (
    <Link href="/" className="xr-logo" aria-label={site.name} tabIndex={tabIndex}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/bento/app-icon.png" alt="" width={30} height={30} />
      {withName ? <span>{site.name}</span> : null}
    </Link>
  );
}

function GetApp({ tabIndex }: { tabIndex?: number }) {
  return (
    <a href={appStoreUrl()} className="xr-btn xr-btn--sm" tabIndex={tabIndex}>
      <AppleIcon className="xr-btn-apple" />
      Get the app
    </a>
  );
}

/**
 * Two navs, one job: the full bar sits at the top of the page, and once it
 * has scrolled away a compact pill floats in at the top center with the
 * same links and the call to action.
 */
export function BentoNav() {
  const [floating, setFloating] = useState(false);

  useEffect(() => {
    const onScroll = () => setFloating(window.scrollY > 140);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="xr-nav">
        <Logo />
        <nav className="xr-nav-links" aria-label="Main">
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="xr-nav-end">
          <GetApp />
        </div>
      </header>

      <div className="xr-float" data-on={floating || undefined} aria-hidden={!floating}>
        <Logo withName={false} tabIndex={floating ? 0 : -1} />
        <nav className="xr-float-links" aria-label="Main (compact)">
          {links.map((l) => (
            <a key={l.href} href={l.href} tabIndex={floating ? 0 : -1}>
              {l.label}
            </a>
          ))}
        </nav>
        <GetApp tabIndex={floating ? 0 : -1} />
      </div>
    </>
  );
}
