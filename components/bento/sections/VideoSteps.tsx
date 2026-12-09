"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/components/stageshow/kit";
import { SectionHead } from "./SectionHead";
import { DateLayer, ResultLayer, ScanLayer, type Beat } from "./StepScreens";

// Real footage of the hand and the pack: one take from the iPhone
// (IMG_7567), split into its two moves (the front, then the turn to the
// date) and cropped to the card in public/steps. The app's UI is drawn over it (StepScreens), timed to the
// clip: `at` lists when beats 1 and 2 start, in seconds. The last step has no
// clip: its UI plays on a clock for `length` seconds.
type Step = {
  title: string;
  body: string;
  video: string | null;
  poster: string;
  at: readonly [number, number];
  length?: number;
  /** The next step's clip picks up the same take: cut to it with no hold */
  flows?: boolean;
};

const STEPS: readonly Step[] = [
  {
    title: "Scan the product",
    body: "Hold the front of the pack up to the camera. Expirea reads what it is.",
    video: "/steps/step1.mp4",
    poster: "/steps/step1.jpg",
    at: [0.8, 1.9],
    flows: true,
  },
  {
    title: "Scan the date",
    body: "Turn it to the printed date. Expirea reads it and counts the days left.",
    video: "/steps/step2.mp4",
    poster: "/steps/step2.jpg",
    at: [1.5, 2.4],
  },
  {
    title: "Save it",
    body: "Check what it read and how fresh it is, then save. It’s filed for the right day.",
    video: null,
    poster: "/steps/result-bg.jpg",
    at: [0.15, 2.6],
    length: 4.6,
  },
];

const LAYERS = [ScanLayer, DateLayer, ResultLayer];
const HOLD = 1400; // ms on each step's result before the next one
const FADE = 500; // ms crossfade, matches .xr-vlayer
const DESIGN_WIDTH = 402; // the UI layers are laid out in the phone's points

const beatAt = (at: Step["at"], t: number): Beat => (t >= at[1] ? 2 : t >= at[0] ? 1 : 0);

/**
 * A step-by-step player: the steps play in turn while the section is on
 * screen, each step's line fills as it runs, and a click jumps to any step.
 * With reduced motion nothing plays on its own and each step shows its result.
 */
export function VideoSteps() {
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  // The step being handed over from: it stays opaque under the incoming one
  // until the crossfade is done, so the frame never dips or flashes
  const [prev, setPrev] = useState<number | null>(null);
  // The handover is a cut (one continuous take), not a crossfade
  const [cut, setCut] = useState(false);
  const [inView, setInView] = useState(false);
  const [picked, setPicked] = useState(0); // bumps on every click, to restart
  const [userPicked, setUserPicked] = useState(false);
  const [beat, setBeat] = useState<{ step: number; beat: Beat }>({ step: 0, beat: 0 });
  const section = useRef<HTMLElement>(null);
  const screen = useRef<HTMLDivElement>(null);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const hold = useRef(0);
  const clockStart = useRef(0);

  const playing = inView && (!reduced || userPicked);

  // Play only while the section is on screen
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Scale the UI layers from the phone's points to the card's width
  useLayoutEffect(() => {
    const el = screen.current;
    if (!el) return;
    const fit = () => el.style.setProperty("--k", String(el.clientWidth / DESIGN_WIDTH));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = useCallback((next: number, asCut = false) => {
    setCut(asCut);
    setActive((cur) => {
      if (cur !== next) setPrev(cur);
      return next;
    });
  }, []);

  // A step has shown its result: hold it, then move on (or, with reduced
  // motion, stop after the step that was clicked)
  const finish = useCallback(() => {
    if (reduced) {
      setUserPicked(false);
      return;
    }
    window.clearTimeout(hold.current);
    const next = (active + 1) % STEPS.length;
    // One take: go straight on, so the hand never stops mid-move
    if (STEPS[active].flows) {
      go(next, true);
      return;
    }
    hold.current = window.setTimeout(() => go(next), HOLD);
  }, [reduced, go, active]);

  // Start the active step: its clip (already waiting on its first frame, so
  // no seek and no stall), or the clock for the step without one
  useEffect(() => {
    const v = videos.current[active];
    if (!playing) {
      v?.pause();
      return;
    }
    clockStart.current = performance.now();
    // Have the next clip decoded and waiting on its first frame
    const n = videos.current[(active + 1) % STEPS.length];
    if (n && n.readyState < 2) n.load();
    if (v) {
      if (v.ended) v.currentTime = 0;
      v.play().catch(() => {});
      return;
    }
    const length = STEPS[active].length ?? 4;
    const t = window.setTimeout(finish, length * 1000 - HOLD);
    return () => window.clearTimeout(t);
  }, [active, playing, finish, picked]);

  // Once the incoming step has faded in over it, rewind the outgoing clip
  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => {
      const v = videos.current[prev];
      if (v) {
        v.pause();
        v.currentTime = 0;
      }
      setPrev(null);
    }, FADE + 80);
    return () => window.clearTimeout(t);
  }, [prev]);

  // One loop reads the time of the active step: it fills that step's line
  // and moves its UI to the beat the footage has reached
  useEffect(() => {
    let raf = 0;
    const step = STEPS[active];
    const tick = () => {
      const v = videos.current[active];
      const length = v?.duration || step.length || 1;
      const t = v ? v.currentTime : playing ? (performance.now() - clockStart.current) / 1000 : 0;
      bars.current.forEach((bar, i) => {
        if (bar) bar.style.transform = `scaleX(${i === active ? Math.min(1, t / length) : 0})`;
      });
      const b: Beat = !playing && reduced ? 2 : beatAt(step.at, t);
      setBeat((cur) => (cur.step === active && cur.beat === b ? cur : { step: active, beat: b }));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, playing, reduced, picked]);

  useEffect(() => () => window.clearTimeout(hold.current), []);

  const pick = (i: number) => {
    window.clearTimeout(hold.current);
    setUserPicked(true);
    setPicked((n) => n + 1);
    if (i === active) {
      const v = videos.current[i];
      if (v) v.currentTime = 0;
      return;
    }
    go(i);
  };

  // The active step shows its beat; the one fading out holds its result;
  // the rest wait at the start, so nothing runs backwards as it fades in
  const beatOf = (i: number): Beat =>
    i === active ? (beat.step === active ? beat.beat : 0) : i === prev ? 2 : 0;

  return (
    <section id="how" ref={section} className="xr-section">
      <SectionHead eyebrow="How it works" title="Two scans and you’re done">
        Scan the front, scan the date. Expirea files it on the right day.
      </SectionHead>

      <div className="xr-vsteps">
        <div className="xr-vsteps-stage">
          <div className="xr-vsteps-screen" ref={screen}>
            {STEPS.map((s, i) => {
              const Layer = LAYERS[i];
              return (
                <div
                  key={s.title}
                  className="xr-vlayer"
                  data-on={i === active || undefined}
                  data-prev={i === prev || undefined}
                  data-cut={(cut && (i === active || i === prev)) || undefined}
                >
                  {s.video ? (
                    <video
                      ref={(el) => {
                        videos.current[i] = el;
                      }}
                      src={s.video}
                      poster={s.poster}
                      muted
                      playsInline
                      preload="auto"
                      onEnded={i === active ? finish : undefined}
                      aria-label={`Recording: ${s.title}`}
                    />
                  ) : null}
                  <div className="xr-vlayer-ui">
                    <Layer beat={beatOf(i)} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <ol className="xr-vsteps-list">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                className="xr-vstep"
                data-on={i === active || undefined}
                aria-current={i === active ? "step" : undefined}
                onClick={() => pick(i)}
              >
                <span className="xr-vstep-num">{i + 1}</span>
                <span className="xr-vstep-text">
                  <span className="xr-vstep-title">{s.title}</span>
                  <span className="xr-vstep-body">
                    <span>{s.body}</span>
                  </span>
                </span>
                <span className="xr-vstep-track" aria-hidden>
                  <span
                    ref={(el) => {
                      bars.current[i] = el;
                    }}
                  />
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
