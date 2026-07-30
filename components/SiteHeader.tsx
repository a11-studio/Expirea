import Link from "next/link";
import { AppStoreButton } from "@/components/AppStoreButton";
import { site } from "@/lib/site";

type SiteHeaderProps = {
  showCta?: boolean;
};

export function SiteHeader({ showCta = true }: SiteHeaderProps) {
  return (
    <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-8 sm:px-8 sm:py-10">
      <Link
        href="/"
        className="font-rounded text-[1.65rem] font-semibold tracking-[-0.03em] text-brown transition-opacity hover:opacity-80"
      >
        {site.name}
      </Link>
      <nav className="flex items-center gap-4 sm:gap-6">
        <Link
          href="/privacy"
          className="text-sm font-medium text-brown-muted transition-colors hover:text-brown"
        >
          Privacy
        </Link>
        <Link
          href="/terms"
          className="text-sm font-medium text-brown-muted transition-colors hover:text-brown"
        >
          Terms
        </Link>
        {showCta ? (
          <AppStoreButton
            className="hidden !px-5 !py-2.5 text-sm sm:inline-flex"
            label="Get the app"
          />
        ) : null}
      </nav>
    </header>
  );
}
