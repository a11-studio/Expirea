import Link from "next/link";
import type { ReactNode } from "react";
import { SiteShell } from "@/components/bento/SiteShell";
import { LegalToc } from "@/components/bento/sections/LegalToc";
import { site } from "@/lib/site";

export type LegalSection = {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly links?: readonly { readonly label: string; readonly href: string }[];
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

/**
 * A legal page in the site's style: the centered opener (chip, serif title,
 * date), a sticky list of sections beside the text on wide screens, numbered
 * sections, and a contact panel at the end.
 */
export function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: readonly LegalSection[];
}) {
  const items = sections.map((s) => ({ id: slugify(s.title), title: s.title }));

  return (
    <SiteShell>
      <main>
        <header className="xr-legal-head">
          <span className="xr-chip xr-rise">Legal</span>
          <h1 className="xr-title xr-rise" style={{ animationDelay: "60ms" }}>
            {title}
          </h1>
          <p className="xr-lede xr-rise" style={{ animationDelay: "140ms" }}>
            Last updated {updated}
          </p>
        </header>

        <div className="xr-legal">
          <aside className="xr-legal-side">
            <LegalToc items={items} />
          </aside>

          <article className="xr-legal-body">
            <p className="xr-legal-intro">{intro}</p>

            {sections.map((section, n) => (
              <section key={section.title} id={items[n].id} className="xr-legal-section">
                <span className="xr-legal-num">{String(n + 1).padStart(2, "0")}</span>
                <div>
                  <h2>{section.title}</h2>
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {section.links?.length ? (
                    <ul className="xr-legal-links">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          {link.href.startsWith("http") ? (
                            <a href={link.href} target="_blank" rel="noopener noreferrer">
                              {link.label} <span aria-hidden>↗</span>
                            </a>
                          ) : (
                            <Link href={link.href}>
                              {link.label} <span aria-hidden>→</span>
                            </Link>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              </section>
            ))}

            <div className="xr-legal-contact">
              <div>
                <h2>Questions?</h2>
                <p>Write to us and a person will answer.</p>
              </div>
              <a href={`mailto:${site.supportEmail}`} className="xr-btn">
                {site.supportEmail}
              </a>
            </div>
          </article>
        </div>
      </main>
    </SiteShell>
  );
}
