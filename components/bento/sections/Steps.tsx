import { Reveal } from "@/components/Reveal";
import { SectionHead } from "./SectionHead";

/*
 * How it works: three cards in a row. Each picture is one small piece of the
 * app on the warm gradient, doing one thing on a slow CSS loop; the title and
 * line sit under it as page text.
 */

function ScanPicture() {
  return (
    <div className="xr-scan" aria-hidden>
      <div className="xr-scan-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/bento/nutella.jpg" alt="" />
        <span className="xr-scan-corners" />
        <span className="xr-scan-line" />
      </div>
      <span className="xr-pill xr-scan-result">
        <span className="xr-pill-dot" />
        Nutella Spread
      </span>
    </div>
  );
}

function DatePicture() {
  return (
    <div className="xr-label" aria-hidden>
      <div className="xr-label-card">
        <span className="xr-label-bars">
          <span style={{ width: "92%" }} />
          <span style={{ width: "74%" }} />
        </span>
        <span className="xr-label-row xr-label-row--date">
          <span>Best before</span>
          <span className="xr-label-date">26.04.2027</span>
        </span>
        <span className="xr-label-bars">
          <span style={{ width: "58%" }} />
        </span>
      </div>
      <span className="xr-pill xr-label-result">
        Expires <b>26 April 2027</b>
      </span>
    </div>
  );
}

const LIST = [
  { name: "Nutella Spread", date: "26 April", src: "/bento/nutella.jpg" },
  { name: "Orange", date: "15 July", src: "/bento/orange.jpg" },
  { name: "Mango", date: "15 July", src: "/bento/mango.jpg" },
] as const;

function ListPicture() {
  return (
    <div className="xr-list" aria-hidden>
      <div className="xr-list-card">
        <span className="xr-list-head">Use first</span>
        {LIST.map((item, i) => (
          <span key={item.name} className="xr-list-row" style={{ animationDelay: `${i * 0.35}s` }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={item.src} alt="" />
            <span className="xr-list-text">
              <b>{item.name}</b>
              <span>{item.date}</span>
            </span>
            {i === 0 ? (
              <span className="xr-list-bell">
                <svg viewBox="0 0 16 16" width="13" height="13" fill="currentColor">
                  <path d="M8 1.5a4.5 4.5 0 0 0-4.5 4.5v2.4L2.3 10.6a.6.6 0 0 0 .5.9h10.4a.6.6 0 0 0 .5-.9L12.5 8.4V6A4.5 4.5 0 0 0 8 1.5ZM6.3 12.6a1.8 1.8 0 0 0 3.4 0Z" />
                </svg>
              </span>
            ) : null}
          </span>
        ))}
      </div>
    </div>
  );
}

const steps = [
  {
    title: "Scan food effortlessly",
    body: "Point your camera at any product label or barcode. Expirea reads the name for you.",
    picture: <ScanPicture />,
  },
  {
    title: "Capture the expiry",
    body: "Expirea detects and saves the expiry date automatically. No spreadsheets, no typing.",
    picture: <DatePicture />,
  },
  {
    title: "Everything in one place",
    body: "Your food lines up by what expires next, with a reminder before it goes bad.",
    picture: <ListPicture />,
  },
] as const;

export function Steps() {
  return (
    <section id="scan" className="xr-section">
      <SectionHead eyebrow="What it reads" title="Three seconds after the store">
        Scan what you bought once. Expirea remembers the rest for you.
      </SectionHead>

      <ol className="xr-steps">
        {steps.map((step, i) => (
          <li key={step.title}>
            <Reveal delayMs={i * 90}>
              <div className="xr-card-art">{step.picture}</div>
              <h3 className="xr-card-title">
                <span className="xr-card-num">{i + 1}</span>
                {step.title}
              </h3>
              <p className="xr-card-body">{step.body}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
