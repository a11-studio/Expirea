import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${site.name} handles data on iPhone: local pantry by default, optional Sign in with Apple, Household Sharing stored in the EU, and your privacy choices.`,
  path: "/privacy",
});

const sections = [
  {
    title: "Who we are",
    paragraphs: [
      `${site.name} is operated by ${site.dataController} (“we”, “us”, or “our”). This Privacy Policy explains what information the ${site.name} iOS app processes and how it is handled.`,
      `If you have questions about privacy, contact us at ${site.supportEmail}.`,
    ],
  },
  {
    title: "Optional account",
    paragraphs: [
      `You do not need an account to use ${site.name}. Sign in with Apple is optional.`,
      "If you sign in, Apple sends a sign-in token to Supabase so we can keep an account and recognize you on this device. If you choose to share them, that account may include your name and email address. You can choose to share a random private-relay address instead of your personal email. We store that account information with Supabase.",
      "Your pantry stays on this iPhone unless you choose Household Sharing. Signing in alone does not upload your products, photos, or expiry dates.",
      "If you use Household Sharing, the shared pantry is stored with Supabase in the European Union for the people in that household. That includes product names, expiry dates, barcodes, brands, quantity, storage and opened or closed details, and optimized product photos. Prices and Estimated Value Saved stay on this iPhone and are not uploaded.",
    ],
  },
  {
    title: "Information stored on your device",
    paragraphs: [
      "Product information you save — including names, expiry dates, optional photos, barcodes, brands, storage location, and opened/closed shelf-life details — is stored locally on your iPhone or iPad using on-device storage (SwiftData).",
      "We also store your notification and reminder preferences, onboarding status, and a local counter of lifetime product adds used for free-tier limits.",
      "Product recognition hints learned from your confirmed scans may be stored on the same device to improve future naming. This learning stays on your device.",
    ],
  },
  {
    title: "Information processed on your device",
    paragraphs: [
      "Camera frames are processed on your device to read product names, barcodes, and expiry dates using Apple Vision and related on-device recognition.",
      "If your device supports it, optional Apple Intelligence / Foundation Models features may help refine product naming on device.",
      "If you use voice search, spoken audio is converted to text through Apple’s speech services so you can search your product list.",
    ],
  },
  {
    title: "Information shared with third parties",
    paragraphs: [
      "Barcode numbers may be sent to Open Food Facts to look up publicly available product information (such as name, brand, or image). We do not upload your product photos or OCR text to Open Food Facts for this lookup.",
      "If you purchase or restore Expirea Pro, subscription status is handled by Apple and RevenueCat using an anonymous app identifier. RevenueCat does not receive your pantry contents or product photos.",
      "If you sign in with Apple, the sign-in token and any name or email you choose to share are sent to Supabase so we can keep your account. If you hide your email, that address may be an Apple private-relay address. Signing in alone does not send your pantry.",
      "Recipe content and recipe images are bundled with the app for offline use; browsing recipes does not download your personal product data to a third party.",
    ],
    links: [
      {
        label: "Open Food Facts privacy",
        href: "https://world.openfoodfacts.org/privacy",
      },
      {
        label: "RevenueCat privacy",
        href: "https://www.revenuecat.com/privacy",
      },
      {
        label: "Supabase privacy",
        href: "https://supabase.com/privacy",
      },
    ],
  },
  {
    title: "What we do not do",
    paragraphs: [
      "We do not sell your personal data.",
      "We do not use your data for advertising, and we do not include third-party advertising or analytics tracking SDKs in the app.",
      "We do not require an account to use Expirea.",
      "We do not upload your pantry or product photos unless you choose Household Sharing.",
      "We do not upload prices or Estimated Value Saved.",
    ],
  },
  {
    title: "Notifications",
    paragraphs: [
      "With your permission, Expirea schedules local notifications on your device for upcoming expiry dates and, for Pro subscribers who enable them, daily recipe reminders. These notifications are delivered by Apple’s local notification system and can be turned off in Settings or iOS system settings.",
    ],
  },
  {
    title: "Purchases",
    paragraphs: [
      "Expirea Pro is an optional auto-renewable subscription purchased through Apple. Payment processing and subscription management are handled by Apple. You can manage or cancel your subscription in your Apple ID subscription settings.",
    ],
  },
  {
    title: "Your choices",
    paragraphs: [
      "You can delete individual products from your list at any time.",
      "If you signed in with Apple, you can delete that Expirea account in the app under Settings → Your Account → Delete account. Deleting the account removes the Expirea account and the personal information stored with it, including your name, email address, and account identifier. It does not delete products stored on your iPhone, and it does not delete your Apple ID. We do not keep that account information after deletion, except where the law requires us to retain it.",
      "If you are the owner of a household, deleting your account turns Household Sharing off. Shared cloud pantry data may be kept for 7 days and then deleted. Products on this iPhone stay.",
      "You can turn expiry and recipe notifications on or off in the app Settings.",
      "You can manage or cancel Expirea Pro in your Apple ID settings.",
      "Removing the app from your device deletes locally stored product data associated with the app.",
    ],
  },
  {
    title: "Children",
    paragraphs: [
      `${site.name} is not directed at children under the age of 13, and we do not knowingly collect personal information from children under 13. If you believe a child has provided information through the app in a way that concerns you, contact us at ${site.supportEmail}.`,
    ],
  },
  {
    title: "International users",
    paragraphs: [
      "If you do not use Household Sharing, your pantry stays on your device. If you do, the shared pantry fields and optimized photos described above are stored with Supabase in the European Union. Prices and Estimated Value Saved are not part of that upload. Limited data related to barcode lookups or subscription status may be processed by the third parties listed above according to their own policies and locations.",
      "If you sign in, account information is processed by Supabase in the European Union.",
    ],
  },
  {
    title: "Changes to this policy",
    paragraphs: [
      `We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will change when we do. Continued use of ${site.name} after an update means you acknowledge the revised policy.`,
    ],
  },
  {
    title: "Contact",
    paragraphs: [
      `Data controller: ${site.dataController}`,
      `Email: ${site.supportEmail}`,
      `Website: ${site.domain}`,
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <div className="flex flex-1 flex-col bg-surface">
        <SiteHeader showCta={false} />

        <main className="mx-auto w-full max-w-3xl flex-1 px-5 pb-28 pt-12 sm:px-8 sm:pb-36 sm:pt-16">
          <p className="text-sm font-medium text-brown-muted">
            <Link href="/" className="transition-colors hover:text-brown">
              {site.name}
            </Link>
            <span className="mx-2 text-brown-soft">/</span>
            Privacy Policy
          </p>

          <h1 className="mt-8 font-rounded text-4xl font-semibold tracking-[-0.03em] text-brown sm:text-5xl">
            Privacy Policy
          </h1>
          <p className="mt-5 text-brown-muted">
            Last updated {site.privacyLastUpdated}
          </p>
          <p className="mt-8 text-[15px] leading-relaxed text-brown-dark">
            This policy describes how {site.name} handles information when you
            use our iOS app. It is intended to meet App Store requirements for a
            publicly accessible privacy policy URL. Related:{" "}
            <Link
              href="/terms"
              className="font-medium text-brown underline-offset-4 hover:underline"
            >
              Terms of Use
            </Link>
            .
          </p>

          <div className="mt-16 space-y-14">
            {sections.map((section) => (
              <section key={section.title} id={slugify(section.title)}>
                <h2 className="text-xl font-semibold tracking-[-0.02em] text-brown">
                  {section.title}
                </h2>
                <div className="mt-3 space-y-3 text-[15px] leading-relaxed text-brown-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                {"links" in section && section.links ? (
                  <ul className="mt-4 space-y-2">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-brown underline-offset-4 hover:underline"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
