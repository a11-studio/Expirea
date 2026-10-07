type Badge = {
  href: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  maxWidth: number;
  heightScale: number;
  title?: string;
};

const badges: Badge[] = [
  {
    href:
      "https://codehype.ai/product/expirea-food-expiry-tracker?utm_source=codehype_badge",
    src:
      "https://codehype.ai/badges/expirea-food-expiry-tracker.svg?variant=find-us&v=20",
    alt: "Featured on CodeHype",
    width: 180,
    height: 65,
    maxWidth: 180,
    heightScale: 1,
  },
  {
    href: "https://www.scrolllaunch.com/products/expirea?ref=badge",
    src: "https://www.scrolllaunch.com/api/badge/expirea",
    alt: "Featured on ScrollLaunch",
    width: 220,
    height: 48,
    maxWidth: 220,
    heightScale: 1,
  },
  {
    href: "https://www.outrank.co.in",
    src:
      "https://www.outrank.co.in/api/badge?theme=emerald&type=verified",
    alt: "Verified on Outrank",
    width: 208,
    height: 54,
    maxWidth: 168,
    heightScale: 0.78,
  },
  {
    href: "https://twelve.tools",
    src: "https://twelve.tools/badge0-dark.svg",
    alt: "Featured on Twelve Tools",
    width: 148,
    height: 40,
    maxWidth: 148,
    heightScale: 1,
  },
  {
    href: "https://www.makeitla.st/",
    title: "Featured on MakeItLast",
    src:
      "https://www.makeitla.st/badge/makeitlast-badge-light-amber.svg?v=3",
    alt: "Featured on MakeItLast",
    width: 252,
    height: 76,
    maxWidth: 200,
    heightScale: 1,
  },
];

function BadgeItem({ badge }: { badge: Badge }) {
  return (
    <a
      href={badge.href}
      title={badge.title}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-12 shrink-0 items-center justify-center px-7 opacity-90 transition-opacity hover:opacity-100 sm:h-14"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={badge.src}
        alt={badge.alt}
        width={badge.width}
        height={badge.height}
        loading="lazy"
        decoding="async"
        className="max-h-full w-auto border-0 object-contain object-center"
        style={{
          maxWidth: badge.maxWidth,
          height: `${badge.heightScale * 100}%`,
        }}
      />
    </a>
  );
}

function BadgeMarqueeStrip({ ariaHidden = false }: { ariaHidden?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={ariaHidden || undefined}
    >
      {badges.map((badge) => (
        <BadgeItem
          key={`${ariaHidden ? "dup-" : ""}${badge.href}`}
          badge={badge}
        />
      ))}
    </div>
  );
}

type FeaturedBadgesProps = {
  className?: string;
};

export function FeaturedBadges({ className = "" }: FeaturedBadgesProps) {
  return (
    <>
      <div
        className={`badge-marquee -mx-5 overflow-hidden sm:-mx-8 lg:hidden ${className}`}
      >
        <div className="badge-marquee-track flex w-max">
          <BadgeMarqueeStrip />
          <BadgeMarqueeStrip ariaHidden />
        </div>
      </div>

      <div
        className={`hidden w-full grid-cols-5 gap-x-6 lg:grid ${className}`}
      >
        {badges.map((badge) => (
          <div
            key={badge.href}
            className="flex min-h-14 items-center justify-center"
          >
            <a
              href={badge.href}
              title={badge.title}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-14 w-full max-w-full items-center justify-center opacity-90 transition-opacity hover:opacity-100"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={badge.src}
                alt={badge.alt}
                width={badge.width}
                height={badge.height}
                loading="lazy"
                decoding="async"
                className="max-h-full w-auto max-w-full border-0 object-contain object-center"
                style={{
                  maxWidth: badge.maxWidth,
                  height: `${badge.heightScale * 100}%`,
                }}
              />
            </a>
          </div>
        ))}
      </div>
    </>
  );
}
