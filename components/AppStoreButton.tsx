import { appStoreUrl } from "@/lib/site";

type AppStoreButtonProps = {
  className?: string;
  label?: string;
};

export function AppStoreButton({
  className = "",
  label = "Download on the App Store",
}: AppStoreButtonProps) {
  return (
    <a
      href={appStoreUrl()}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-cta px-7 py-3.5 font-rounded text-[15px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-cta-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown ${className}`}
    >
      <AppleIcon className="size-5 shrink-0" />
      {label}
    </a>
  );
}

export function AppleIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M16.7 12.6c0-2.1 1.7-3.1 1.8-3.2-1-1.4-2.5-1.6-3-1.6-1.3-.1-2.5.8-3.1.8-.7 0-1.7-.7-2.8-.7-1.4 0-2.8.9-3.5 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1-.1 1.5-.7 2.8-.7s1.7.7 2.8.6c1.2-.1 1.9-1 2.6-2 .8-1.2 1.1-2.3 1.1-2.4-.1 0-2.2-.8-2.2-3.4zM14.6 6.3c.6-.7 1-1.7.9-2.7-0.9.0-1.9.6-2.5 1.3-.6.6-1.1 1.7-.9 2.6 1 .1 1.9-.5 2.5-1.2z" />
    </svg>
  );
}
