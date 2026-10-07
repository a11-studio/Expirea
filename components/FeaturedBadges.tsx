const badges = [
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
] as const;

type FeaturedBadgesProps = {
  className?: string;
};

export function FeaturedBadges({ className = "" }: FeaturedBadgesProps) {
  return (
    <div
      className={`grid w-full grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-5 lg:grid-cols-5 lg:gap-x-6 ${className}`}
    >
      {badges.map((badge) => (
        <div
          key={badge.href}
          className="flex min-h-12 items-center justify-center sm:min-h-14"
        >
          <a
            href={badge.href}
            title={"title" in badge ? badge.title : undefined}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 w-full max-w-full items-center justify-center opacity-90 transition-opacity hover:opacity-100 sm:h-14"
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
  );
}
