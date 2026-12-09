"use client";

import { useLayoutEffect, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/stageshow/kit";
import { SectionHead } from "./SectionHead";

const PEOPLE = [
  { who: "Families", what: "who share one fridge" },
  { who: "Students", what: "on a tight food budget" },
  { who: "Couples", what: "who shop for two" },
  { who: "Flatmates", what: "who split the shelves" },
  { who: "Meal preppers", what: "who cook ahead" },
] as const;

const SPAN = 3; // words drawn above and below the current one

/**
 * "Expirea is for [Families] who share one fridge": a wheel of words turning
 * every couple of seconds. Every word is keyed by its absolute position, so
 * the wheel only ever moves one way and a word entering at the foot fades in.
 */
export function Audience() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const t = window.setInterval(() => setI((n) => n + 1), 2400);
    return () => window.clearInterval(t);
  }, [reduced]);

  // Fit the pill to the current word's width
  const wheel = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const el = wheel.current;
    if (!el) return;
    const fit = () => {
      const word = el.querySelector<HTMLElement>("[data-current] > span");
      if (word)
        el.style.setProperty("--pill", `${Math.ceil(word.offsetWidth + 64)}px`);
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [i]);

  const at = (k: number) =>
    PEOPLE[((k % PEOPLE.length) + PEOPLE.length) % PEOPLE.length];
  const current = at(i);

  return (
    <div className="xr-sand">
      <section className="xr-section">
        <SectionHead
          eyebrow="Who it’s for"
          title="For every kitchen that forgets"
        >
          Anyone who has found something forgotten at the back of the fridge.
        </SectionHead>

        <div className="xr-wheel" aria-live="polite">
          <span className="xr-wheel-lead">Expirea is for</span>
          <span className="xr-wheel-words" aria-hidden ref={wheel}>
            {Array.from({ length: SPAN * 2 + 1 }, (_, n) => i - SPAN + n).map(
              (k) => {
                const d = k - i;
                return (
                  <span
                    key={k}
                    className="xr-wheel-word"
                    data-current={d === 0 || undefined}
                    style={{
                      transform: `translateY(calc(var(--row) * ${d})) scale(${d === 0 ? 1 : 1 - Math.min(Math.abs(d), 3) * 0.08})`,
                      opacity:
                        d === 0
                          ? 1
                          : Math.max(0, 0.42 - (Math.abs(d) - 1) * 0.18),
                    }}
                  >
                    <span>{at(k).who}</span>
                  </span>
                );
              },
            )}
            <span className="xr-wheel-pill" />
          </span>
          <span className="sr-only">{current.who}</span>
          <span className="xr-wheel-tail" key={i}>
            {current.what}
          </span>
        </div>
      </section>
    </div>
  );
}
