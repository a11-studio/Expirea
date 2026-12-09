"use client";

import { useEffect, useState } from "react";

/** "On this page": the section list, with the one being read marked. */
export function LegalToc({ items }: { items: { id: string; title: string }[] }) {
  const [current, setCurrent] = useState(items[0]?.id);

  useEffect(() => {
    const nodes = items
      .map((i) => document.getElementById(i.id))
      .filter((n): n is HTMLElement => !!n);
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((e) => e.isIntersecting);
        if (hit.length) setCurrent(hit[0].target.id);
      },
      // A band across the upper third of the screen decides
      { rootMargin: "-20% 0px -65% 0px" },
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [items]);

  return (
    <nav className="xr-legal-toc" aria-label="On this page">
      <p className="xr-footer-head">On this page</p>
      <ol>
        {items.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} data-on={current === i.id || undefined}>
              {i.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
