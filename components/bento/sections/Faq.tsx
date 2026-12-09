import { Reveal } from "@/components/Reveal";
import { SectionHead } from "./SectionHead";

// Every answer here comes from the live site, the privacy policy or the App
// Store copy; nothing is promised that those don't already say.
const FAQ = [
  {
    q: "Is Expirea free?",
    a: "Yes, it’s free to start with 20 product adds. Expirea Pro unlocks unlimited scans and recipes from what’s in your pantry.",
  },
  {
    q: "Do I need an account?",
    a: "No. Sign in with Apple is optional, and signing in alone doesn’t upload your products, photos or expiry dates.",
  },
  {
    q: "Where is my pantry stored?",
    a: "On your iPhone. It only leaves the device if you turn on Household Sharing, which stores the shared pantry in the European Union.",
  },
  {
    q: "Can my household see the same food?",
    a: "Yes. With Household Sharing in Expirea Pro, everyone at home sees one shared pantry.",
  },
  {
    q: "How do reminders work?",
    a: "With your permission, Expirea schedules local notifications on your iPhone for upcoming expiry dates. You can turn them on or off in Settings.",
  },
  {
    q: "Do you sell my data?",
    a: "No. We don’t sell your data.",
  },
] as const;

export function Faq() {
  return (
    <section id="faq" className="xr-section">
      <SectionHead eyebrow="FAQ" title="Questions, answered" />
      <Reveal className="xr-faq">
        {FAQ.map((item, i) => (
          // One group name: the browser keeps a single answer open at a time
          <details key={item.q} name="faq" open={i === 0}>
            <summary>
              {item.q}
              <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden>
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p>{item.a}</p>
          </details>
        ))}
      </Reveal>
    </section>
  );
}
