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
