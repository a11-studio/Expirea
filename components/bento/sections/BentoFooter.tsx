import { AppleIcon } from "@/components/AppStoreButton";
import Link from "next/link";
import { appStoreUrl, site } from "@/lib/site";

const columns = [
  {
    title: "Product",
    links: [
      { label: "How it works", href: "/#how" },
      { label: "Features", href: "/#features" },
      { label: "FAQ", href: "/#faq" },
      { label: "Download", href: appStoreUrl() },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
    ],
  },
  {
    title: "Contact",
    links: [{ label: site.supportEmail, href: `mailto:${site.supportEmail}` }],
  },
] as const;

/**
 * Footer: the mark, the tagline in the serif and one button on the left, a
 * few short columns of links on the right, and a quiet line underneath.
 */
export function BentoFooter() {
  return (
    <footer className="xr-footer">
      <div className="xr-footer-main">
        <div className="xr-footer-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/bento/app-icon.png" alt="" width={36} height={36} />
          <p className="xr-footer-tagline">
            Scan food. Track expiry.
            <br />
            Waste less.
          </p>
          <a href={appStoreUrl()} className="xr-btn xr-btn--sm">
            <AppleIcon className="xr-btn-apple" />
            Get the app
          </a>
        </div>

        <nav className="xr-footer-cols" aria-label="Footer">
          {columns.map((col) => (
            <div key={col.title}>
              <p className="xr-footer-head">{col.title}</p>
              <ul>
                {col.links.map((l) =>
                  l.href.startsWith("/") ? (
                    <li key={l.label}>
                      <Link href={l.href}>{l.label}</Link>
                    </li>
                  ) : (
                    <li key={l.label}>
                      <a href={l.href}>{l.label}</a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </footer>
  );
}
