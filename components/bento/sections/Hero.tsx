import Image from "next/image";
import { AppStoreButton } from "@/components/AppStoreButton";

/**
 * Centered hero: label chip, serif headline, one line, the App Store button,
 * then the product on a warm gradient plate. The hand-held phone rises from
 * the plate's foot; two small cards float beside it, each one thing the app
 * does (a reminder, a date read from a label).
 */
export function Hero() {
  return (
    <section className="xr-hero">
      <div className="xr-hero-copy">
        <span className="xr-chip xr-rise">Food expiry tracker for iPhone</span>
        <h1 className="xr-title xr-title--hero xr-rise" style={{ animationDelay: "60ms" }}>
          Never wonder what’s about
          <br />
          to expire again
        </h1>
        <p className="xr-lede xr-rise" style={{ animationDelay: "140ms" }}>
          Scan groceries, track expiry dates, and get reminders before food
          goes to waste.
        </p>
        <div className="xr-hero-cta xr-rise" style={{ animationDelay: "220ms" }}>
          <AppStoreButton />
          <span className="xr-hero-note">Free to start · No account needed</span>
        </div>
      </div>

      <div className="xr-plate xr-rise" style={{ animationDelay: "320ms" }}>
        <div className="xr-plate-phone">
          <Image
            src="/hero-phone.png"
            alt="Expirea on iPhone: the Products list with Nutella, orange, apple and mango, sorted by expiry date"
            width={1200}
            height={1424}
            priority
            sizes="(max-width: 640px) 330px, 470px"
          />
        </div>

        <div className="xr-float-card xr-float-card--notif" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/bento/app-icon.png" alt="" className="xr-float-icon" />
          <span className="xr-float-text">
            <span className="xr-float-head">
              <b>Barista Oat Milk</b>
              <span>now</span>
            </span>
            <span>Expires in 3 days.</span>
          </span>
        </div>

        <div className="xr-float-card xr-float-card--scan" aria-hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/bento/nutella.jpg" alt="" className="xr-float-icon" />
          <span className="xr-float-text">
            <b>Nutella Spread</b>
            <span>Best before 26.04.2027</span>
          </span>
          <span className="xr-float-check">
            <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
              <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </section>
  );
}
