import Link from "next/link";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-brown/8 bg-surface-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 py-16 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:py-20">
        <div>
          <p className="font-rounded text-2xl font-semibold tracking-[-0.03em] text-brown">
            {site.name}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-brown-muted">
            Scan food, track expiry dates, and waste less — on your iPhone.
          </p>
          <div className="mt-6 flex flex-col items-start gap-4">
            <a
              href="https://codehype.ai/product/expirea-food-expiry-tracker?utm_source=codehype_badge"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block opacity-90 transition-opacity hover:opacity-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://codehype.ai/badges/expirea-food-expiry-tracker.svg?variant=find-us&v=20"
                alt="Featured on CodeHype"
                width={180}
                height={65}
                loading="lazy"
                decoding="async"
                className="inline-block h-auto max-h-[65px] w-full max-w-[180px] border-0"
              />
            </a>
            <a
              href="https://www.scrolllaunch.com/products/expirea?ref=badge"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block opacity-90 transition-opacity hover:opacity-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://www.scrolllaunch.com/api/badge/expirea"
                alt="Featured on ScrollLaunch"
                width={220}
                height={48}
                loading="lazy"
                decoding="async"
                className="inline-block h-auto max-h-[48px] w-full max-w-[220px] border-0"
              />
            </a>
            <a
              href="https://www.outrank.co.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block opacity-90 transition-opacity hover:opacity-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://www.outrank.co.in/api/badge?theme=emerald&type=verified"
                alt="Verified on Outrank"
                width={208}
                height={54}
                loading="lazy"
                decoding="async"
                className="inline-block h-auto max-h-[54px] w-full max-w-[208px] border-0"
              />
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a
            href={`mailto:${site.supportEmail}`}
            className="font-medium text-brown transition-opacity hover:opacity-70"
          >
            {site.supportEmail}
          </a>
          <Link
            href="/privacy"
            className="text-brown-muted transition-colors hover:text-brown"
          >
            Privacy Policy
          </Link>
          <Link
            href="/terms"
            className="text-brown-muted transition-colors hover:text-brown"
          >
            Terms of Use
          </Link>
          <p className="text-brown-soft">
            © {new Date().getFullYear()} {site.dataController}
          </p>
        </div>
      </div>
    </footer>
  );
}
