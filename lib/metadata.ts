import type { Metadata } from "next";
import { appStoreUrl, site } from "@/lib/site";

/** Primary meta description (~155 chars for search snippets). */
export const siteDescription =
  "Expirea is a food expiry tracker for iPhone. Scan groceries, track fridge and pantry inventory, get reminders, share a household with Pro, and see estimated value saved.";

export const siteKeywords = [
  "Expirea",
  "food expiry tracker",
  "expiration date reminder",
  "pantry inventory app",
  "fridge organizer",
  "reduce food waste",
  "grocery scanner",
  "household sharing",
  "food expiry iPhone",
  "pantry recipes",
] as const;

export function absoluteUrl(path: string): string {
  return new URL(path, site.domain).href;
}

export const socialImage = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: `${site.name} — ${site.tagline}`,
} as const;

const sharedOpenGraphImages = [
  {
    url: socialImage.url,
    width: socialImage.width,
    height: socialImage.height,
    alt: socialImage.alt,
  },
];

const sharedOpenGraph = {
  siteName: site.name,
  locale: "en_US" as const,
  type: "website" as const,
};

export const rootMetadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: `${site.name} — Food Expiry Tracker for iPhone`,
    template: `%s · ${site.name}`,
  },
  description: siteDescription,
  keywords: [...siteKeywords],
  applicationName: site.name,
  authors: [{ name: site.dataController, url: site.domain }],
  creator: site.dataController,
  publisher: site.dataController,
  category: "food",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    ...sharedOpenGraph,
    title: `${site.name} — ${site.tagline}`,
    description: siteDescription,
    url: site.domain,
    images: sharedOpenGraphImages,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: siteDescription,
    images: [socialImage.url],
  },
  itunes: {
    appId: "6778392067",
    appArgument: site.domain,
  },
  alternates: {
    canonical: "/",
  },
};

export function pageMetadata(options: {
  title: string;
  description: string;
  path: `/${string}` | "/";
  openGraphTitle?: string;
}): Metadata {
  const url = absoluteUrl(options.path);
  const ogTitle = options.openGraphTitle ?? options.title;

  return {
    title: options.title,
    description: options.description,
    alternates: {
      canonical: options.path,
    },
    openGraph: {
      ...sharedOpenGraph,
      title: ogTitle,
      description: options.description,
      url,
      images: sharedOpenGraphImages,
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: options.description,
      images: [socialImage.url],
    },
  };
}

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: site.name,
  applicationCategory: "FoodApplication",
  operatingSystem: "iOS",
  description: siteDescription,
  url: site.domain,
  image: absoluteUrl(socialImage.url),
  downloadUrl: appStoreUrl(),
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: site.dataController,
  },
} as const;
