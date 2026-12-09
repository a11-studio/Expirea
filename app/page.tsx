import { ExpireaBento } from "@/components/bento/ExpireaBento";
import { SiteShell } from "@/components/bento/SiteShell";
import { Audience } from "@/components/bento/sections/Audience";
import { Closing } from "@/components/bento/sections/Closing";
import { Faq } from "@/components/bento/sections/Faq";
import { Hero } from "@/components/bento/sections/Hero";
import { SectionHead } from "@/components/bento/sections/SectionHead";
import { Steps } from "@/components/bento/sections/Steps";
import { VideoSteps } from "@/components/bento/sections/VideoSteps";
import { FeaturedBadges } from "@/components/FeaturedBadges";
import { Reveal } from "@/components/Reveal";
import { homeJsonLd } from "@/lib/metadata";

export default function HomePage() {
  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <main>
        <Hero />

        <VideoSteps />

        <Steps />

        <section id="features" className="xr-section">
          <SectionHead eyebrow="Why Expirea" title="Built for busy kitchens">
            An account is optional. Household Sharing is optional too.
          </SectionHead>
          <div className="xr-bento">
            <ExpireaBento />
          </div>
        </section>

        <Audience />

        <Faq />

        <section className="xr-section xr-section--tight">
          <SectionHead eyebrow="Featured" title="Spotted by the indie crowd">
            Expirea has been highlighted by indie app directories and launch
            communities.
          </SectionHead>
          <Reveal delayMs={80}>
            <FeaturedBadges className="mt-12" />
          </Reveal>
        </section>

        <Closing />
      </main>

    </SiteShell>
  );
}
