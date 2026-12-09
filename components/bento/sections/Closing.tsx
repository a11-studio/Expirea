"use client";

import { useEffect, useRef } from "react";
import { AppStoreButton } from "@/components/AppStoreButton";
import { useReducedMotion } from "@/components/stageshow/kit";

/**
 * The last ask, in a soft panel: the app icon, one serif line, the App Store
 * button, and the brand film (Expirea/Header.mp4, re-encoded into
 * public/brand) along the panel's foot. The film loops while it is on screen
 * and pauses when it leaves. With reduced motion only its last frame shows.
 */
export function Closing() {
  const reduced = useReducedMotion();
  const film = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = film.current;
    if (!v || reduced) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduced]);

  return (
    <section className="xr-section xr-section--tight">
      <div className="xr-closing">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bento/app-icon.png" alt="" className="xr-closing-icon" />
        <h2 className="xr-title">Start wasting less today</h2>
        <p className="xr-lede">
          Free to start with 20 product adds. Unlock Expirea Pro for unlimited
          scans and pantry recipes.
        </p>
        <div className="xr-closing-cta">
          <AppStoreButton />
        </div>

        <div className="xr-closing-film">
          {reduced ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src="/brand/header-end.jpg" alt="Save food, with Expirea" />
          ) : (
            <video
              ref={film}
              src="/brand/header.mp4"
              poster="/brand/header-start.jpg"
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Expirea brand film: Save food"
            />
          )}
        </div>
      </div>
    </section>
  );
}
