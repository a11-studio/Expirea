import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AppStoreButton } from "@/components/AppStoreButton";
import { FeaturedBadges } from "@/components/FeaturedBadges";
import { FeatureCarousel } from "@/components/FeatureCarousel";
import { ReasonCheckIcon } from "@/components/ReasonCheckIcon";
import { Reveal } from "@/components/Reveal";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

const steps = [
  {
    title: "Scan food effortlessly",
    body: "Point your camera at any product label or barcode. Expirea reads the name for you.",
  },
  {
    title: "Capture the expiry",
    body: "We’ll detect and save the expiry date automatically — no spreadsheets, no typing.",
  },
  {
    title: "Everything in one place",
    body: "Get reminders, browse recipes from your pantry, and keep food fresh for longer.",
  },
] as const;

const reasons = [
  {
    title: "Local inventory",
    body: "Your fridge, freezer, and pantry stay on your iPhone — organized by what expires next.",
  },
  {
    title: "Smart reminders",
    body: "Local notifications before food goes bad, so you use it while it’s still good.",
  },
  {
    title: "Recipes from what’s left",
    body: "Expirea Pro suggests ideas from food already in your kitchen.",
  },
  {
    title: "Shared Household",
    body: "One shared overview for the whole household. Share your food with your loved ones and make sure everyone knows what you have at home.",
  },
  {
    title: "Estimated Value Saved",
    body: "Every food item you use counts. Expirea estimates the value of the food you’ve used instead of throwing it away and keeps track of it in your local currency.",
  },
  {
    title: "Privacy-first",
    body: "No account required. Your pantry stays on your iPhone unless you choose Household Sharing. We don’t sell your data.",
  },
] as const;

// The home page as it was before the redesign (December 2026), kept for
// reference. Out of search results and the sitemap.
export const metadata: Metadata = {
  title: "Previous home page (archive)",
  robots: { index: false, follow: false },
};

export default function ArchivedHomePage() {
  return (
    <>
      <div className="bg-food-atmosphere flex flex-1 flex-col">
        <SiteHeader />

        <main>
          <section className="relative mx-auto grid w-full max-w-6xl px-5 pt-14 sm:px-8 sm:pt-20 lg:grid-cols-2 lg:items-end lg:gap-10 lg:px-8 lg:pt-24 lg:pb-0">
            <div className="relative z-10 max-w-xl pb-16 pt-2 sm:pb-24 lg:pb-28 lg:pt-8">
              <h1 className="animate-fade-up font-rounded text-4xl font-semibold leading-[1.08] tracking-[-0.04em] text-brown sm:text-5xl md:text-[3.5rem] md:leading-[1.05]">
                Never wonder what’s
                <br />
                about to expire again.
              </h1>
              <p
                className="animate-fade-up mt-6 max-w-md text-base leading-relaxed text-brown-muted sm:mt-8 sm:text-lg"
                style={{ animationDelay: "120ms" }}
              >
                Scan groceries, track expiry dates, and get reminders before food
                goes to waste.
              </p>
              <div
                className="animate-fade-up mt-10 flex flex-wrap items-center gap-5 sm:mt-12"
                style={{ animationDelay: "220ms" }}
              >
                <AppStoreButton />
                <Link
                  href="/privacy"
                  className="text-sm font-medium text-brown-muted underline-offset-4 transition-colors hover:text-brown hover:underline"
                >
                  Privacy Policy
                </Link>
              </div>
            </div>

            <div
              className="animate-fade-up relative mx-auto w-full max-w-[520px] self-end lg:mx-0 lg:max-w-none lg:justify-self-end"
              style={{ animationDelay: "200ms" }}
            >
              <Image
                src="/OnboardingHero.svg"
                alt="Expirea — scan groceries and track expiry dates"
                width={720}
                height={636}
                priority
                className="block h-auto w-full"
                sizes="(max-width: 1024px) 520px, 640px"
              />
            </div>
          </section>

          <section className="bg-surface-white">
            <div className="mx-auto w-full max-w-6xl px-5 py-28 sm:px-8 sm:py-36">
              <Reveal>
                <h2 className="font-rounded text-3xl font-semibold tracking-[-0.03em] text-brown sm:text-4xl">
                  How it works
                </h2>
                <p className="mt-4 max-w-lg text-brown-muted">
                  Three seconds when you get home from the store — then Expirea
                  remembers for you.
                </p>
              </Reveal>

              <ol className="mt-20 grid gap-16 sm:grid-cols-3 sm:gap-12">
                {steps.map((step, index) => (
                  <Reveal key={step.title} delayMs={index * 90}>
                    <li>
                      <p className="font-rounded text-5xl font-semibold tracking-[-0.04em] text-pattern">
                        {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-5 text-xl font-semibold tracking-[-0.02em] text-brown">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-[15px] leading-relaxed text-brown-muted">
                        {step.body}
                      </p>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </div>
          </section>

          <section className="bg-surface">
            <div className="mx-auto w-full max-w-6xl px-5 py-28 sm:px-8 sm:py-36">
              <Reveal>
                <div className="max-w-2xl">
                  <h2 className="font-rounded text-3xl font-semibold tracking-[-0.03em] text-brown sm:text-4xl">
                    Features at a glance
                  </h2>
                  <p className="mt-4 text-brown-muted">
                    Scan, track, cook, and get reminded — the same story we tell
                    on the App Store.
                  </p>
                </div>
              </Reveal>

              <div className="mt-16 sm:mt-20">
                <Reveal>
                  <FeatureCarousel />
                </Reveal>
              </div>
            </div>
          </section>

          <section className="mx-auto w-full max-w-6xl px-5 py-28 sm:px-8 sm:py-36">
            <Reveal>
              <h2 className="font-rounded text-3xl font-semibold tracking-[-0.03em] text-brown sm:text-4xl">
                Why Expirea
              </h2>
              <p className="mt-4 max-w-lg text-brown-muted">
                Built for busy kitchens that want less waste. An account is
                optional. Household Sharing is optional too.
              </p>
            </Reveal>

            <div className="mt-20 divide-y divide-brown/10 border-y border-brown/10">
              {reasons.map((reason, index) => (
                <Reveal key={reason.title} delayMs={index * 60}>
                  <div className="grid gap-4 py-10 sm:grid-cols-[minmax(0,0.4fr)_minmax(0,0.6fr)] sm:gap-12 sm:py-12">
                    <div className="flex items-start gap-3">
                      <ReasonCheckIcon className="mt-0.5" />
                      <h3 className="text-lg font-semibold tracking-[-0.02em] text-brown">
                        {reason.title}
                      </h3>
                    </div>
                    <p className="text-[15px] leading-relaxed text-brown-muted">
                      {reason.body}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="bg-surface-white border-y border-brown/8">
            <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
              <Reveal>
                <h2 className="font-rounded text-3xl font-semibold tracking-[-0.03em] text-brown sm:text-4xl">
                  Featured
                </h2>
                <p className="mt-4 max-w-lg text-brown-muted">
                  Expirea has been highlighted by indie app directories and
                  launch communities.
                </p>
              </Reveal>
              <Reveal delayMs={80}>
                <FeaturedBadges className="mt-12" />
              </Reveal>
            </div>
          </section>

          <section className="bg-surface-white">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-5 py-28 sm:px-8 sm:py-36">
              <Reveal>
                <h2 className="font-rounded text-3xl font-semibold tracking-[-0.03em] text-brown sm:text-4xl">
                  Start wasting less today
                </h2>
                <p className="mt-4 max-w-md text-brown-muted">
                  Free to start with 20 product adds. Unlock Expirea Pro for
                  unlimited scans and pantry recipes.
                </p>
              </Reveal>
              <Reveal delayMs={100}>
                <AppStoreButton />
              </Reveal>
            </div>
          </section>
        </main>
      </div>
      <SiteFooter />
    </>
  );
}
