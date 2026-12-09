"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Collapse,
  Count,
  Icon,
  Notification,
  Phone,
  Stage,
  useReducedMotion,
} from "@/components/stageshow/kit";
import type { Act } from "@/components/stageshow/kit";
import "./bento.css";

// Expirea's "Why Expirea" section as a bento grid (stageshow references/bento.md).
//
//   Tile        Span   Kind       The one thing                         Moves
//   Pantry      2 × 2  Hero UI    Nutella lands first in Products       loops: date read, card slots in (21 → 22), used, leaves (22 → 21)
//   Saved       1 × 1  Stat       "€21.99", in the app's orange         rolls up, then +€3.20 every few seconds
//   Reminders   1 × 1  Component  iOS notifications, on the dark tile    loops: a new one drops in every few seconds
//   Recipes     1 × 1  Component  a recipe card from the app             loops: a new idea every few seconds
//   Household   1 × 1  Object     the household slots                   AK joins (2/4 → 3/4), then loops: who added or used what
//   Privacy     1 × 1  Statement  "No account needed."                  the lock opens and clicks shut, on a loop
//
// One phone in the grid (the hero's). Each picture is its own Stage at 1:1;
// the copy is page text beside it. The hero and Reminders loop while on screen; every other
// tile but Reminders plays one beat, once, as it scrolls in, 110ms after the tile before it.

const STEP = 110;
const LEAD = 450;

function usePictureSize(fallback: { width: number; height: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState(fallback);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const measure = () => {
      const r = node.getBoundingClientRect();
      setSize({
        width: Math.max(1, Math.round(r.width)),
        height: Math.max(1, Math.round(r.height)),
      });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, size] as const;
}

function useInView<T extends Element>(delay: number) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let t = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        t = window.setTimeout(() => setSeen(true), delay);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearTimeout(t);
    };
  }, [delay]);
  return [ref, seen] as const;
}

function Tile({
  area,
  title,
  children,
  picture,
}: {
  area: string;
  title: ReactNode;
  children?: ReactNode;
  picture?: ReactNode;
}) {
  return (
    <section className={`xb-tile xb-tile--${area}`}>
      <p className="xb-copy">
        <b>{title}</b> {children}
      </p>
      {picture}
    </section>
  );
}

/* ---------------- Pantry (hero) ---------------- */

// A loop with a cause for every change: a label is scanned, Nutella lands in
// the first slot (21 → 22), the date card leaves, then Nutella is marked used
// and leaves the list (22 → 21), so the next scan starts from the same screen.
type Hero = { scanned: boolean; added: boolean; used: boolean; gone: boolean };
const heroBefore: Hero = { scanned: false, added: false, used: false, gone: false };
const heroAfter: Hero = { scanned: true, added: true, used: false, gone: false };
const heroScript = async (a: Act<Hero>) => {
  await a.wait(LEAD + 250);
  await a.set({ scanned: true });
  await a.wait(1000);
  await a.set({ added: true });
  await a.wait(1300);
  await a.set({ scanned: false });
  await a.wait(2200);
  await a.set({ used: true });
  await a.wait(1100);
  // Nutella fades where it is first, then the others close the gap
  await a.set({ gone: true });
  await a.wait(320);
  await a.set({ added: false, gone: false });
  await a.wait(700);
  // The card is hidden by now, so clearing its mark is never seen
  await a.set({ used: false });
  await a.wait(600);
};

const PRODUCTS = [
  { id: "nutella", name: "Nutella Spread", date: "26 April", src: "/bento/nutella.jpg" },
  { id: "orange", name: "Orange", date: "15 July", src: "/bento/orange.jpg" },
  { id: "apple", name: "Apple", date: "15 July", src: "/bento/apple.jpg" },
  { id: "mango", name: "Mango", date: "15 July", src: "/bento/mango.jpg" },
] as const;

// Card geometry in screen points (the Phone lays its screen out at 402pt)
const COL = 173;
const COL_GAP = 16;
const ROW = 250;

export function ProductsScreen({ added, used, gone }: { added: boolean; used: boolean; gone: boolean }) {
  return (
    <div className="xb-app">
      <div className="xb-app-head">
        <div className="xb-app-title">
          <span>
            Products · <Count value={added ? 22 : 21} duration={600} />
          </span>
          <span className="xb-app-filter" aria-hidden>
            <svg viewBox="0 0 20 20" width="20" height="20" fill="none">
              <path
                d="M3 6h14M3 10h14M3 14h14"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="7" cy="6" r="2" fill="#fff" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="13" cy="10" r="2" fill="#fff" stroke="currentColor" strokeWidth="1.6" />
              <circle cx="8" cy="14" r="2" fill="#fff" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </span>
        </div>
        <div className="xb-app-tabs">
          <span data-active>Show all</span>
          <span>Expired</span>
          <span>Expires soon</span>
          <span>This week</span>
        </div>
      </div>
      <div className="xb-app-body">
        <div className="xb-app-search">
          <Icon name="search" size={18} />
          <span>Search product…</span>
        </div>
        <div className="xb-app-grid">
          {PRODUCTS.map((p, i) => {
            // Nutella expires first, so it takes the first slot; the rest move up one
            // (the new card only fades in where it lands)
            const isNew = i === 0;
            const slot = isNew || added ? i : i - 1;
            const x = (slot % 2) * (COL + COL_GAP);
            const y = Math.floor(slot / 2) * ROW;
            return (
              <div
                key={p.id}
                className="xb-app-card"
                data-new={isNew || undefined}
                data-shown={!isNew || (added && !gone) || undefined}
                data-used={(isNew && used) || undefined}
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.src} alt="" draggable={false} />
                {isNew && (
                  <span className="xb-app-used" aria-hidden>
                    <Icon name="check" size={13} />
                    Used
                  </span>
                )}
                <span className="xb-app-name">{p.name}</span>
                <span className="xb-app-date">{p.date}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function Pantry() {
  const [picture, size] = usePictureSize({ width: 720, height: 500 });
  const compact = size.width < 600;
  // Compact: the whole phone width stays in the tile so no control is cut
  const phoneWidth = compact ? Math.min(344, size.width - 36) : 372;
  // Centered in the tile at every width
  const phoneLeft = Math.round((size.width - phoneWidth) / 2);
  return (
    <Tile
      area="hero"
      title="Know what to use first."
      picture={
        <div ref={picture} className="xb-picture xb-picture--hero">
          <Stage<Hero>
            width={size.width}
            height={size.height}
            initial={heroBefore}
            poster={heroAfter}
            play="loop"
            script={heroScript}
            fidelity="realistic"
            className="xb-stage"
          >
            {(s) => (
              <>
                <div className="xb-phone" style={{ left: phoneLeft, width: phoneWidth }}>
                  <Phone width={phoneWidth} wallpaper="#f3f0f0">
                    <ProductsScreen added={s.added} used={s.used} gone={s.gone} />
                  </Phone>
                </div>
                {!compact && (
                  <div
                    className="xb-scan"
                    data-on={s.scanned || undefined}
                    style={{ left: Math.max(20, phoneLeft - 170), top: 232 }}
                  >
                    <span className="xb-scan-photo">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/bento/nutella.jpg" alt="" />
                    </span>
                    <span className="xb-scan-text">
                      <span className="xb-scan-label">Best before</span>
                      <span className="xb-scan-date">26.04.2027</span>
                    </span>
                    <span className="xb-scan-check" aria-hidden>
                      <Icon name="check" size={14} />
                    </span>
                  </div>
                )}
              </>
            )}
          </Stage>
        </div>
      }
    >
      Scan a label and Expirea reads the date, then lines everything up by
      what expires next.
    </Tile>
  );
}

/* ---------------- Saved (stat) ---------------- */

// After the first roll-up, another used item adds €3.20 every few seconds
// while the tile is on screen: a "+€3.20" chip rises off the total as it rolls
const ADD = 3.2;
const START = 21.99;

function Saved() {
  const reduced = useReducedMotion();
  const [ref, seen] = useInView<HTMLDivElement>(LEAD + STEP);
  const [adds, setAdds] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node || !seen || reduced) return;
    let timer = 0;
    const tick = () => {
      // Wrap well before the number outgrows the tile; at this pace that is
      // minutes of watching
      setAdds((n) => (START + (n + 1) * ADD >= 100 ? 0 : n + 1));
      timer = window.setTimeout(tick, 3200);
    };
    const io = new IntersectionObserver(([e]) => {
      window.clearTimeout(timer);
      if (e.isIntersecting) timer = window.setTimeout(tick, 2600);
    });
    io.observe(node);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, [ref, seen, reduced]);

  const total = START + adds * ADD;
  return (
    <section className="xb-tile xb-tile--stat">
      <div ref={ref} className="xb-stat">
        <span className="xb-stat-lead">Est. value saved</span>
        <span className="xb-stat-number">
          <span className="xb-stat-sign">€</span>
          <Count
            value={seen || reduced ? total : 0}
            format={(n) => n.toFixed(2)}
            duration={adds ? 700 : 1200}
          />
          {adds > 0 && (
            <span className="xb-stat-add" key={adds} aria-hidden>
              +€3.20
            </span>
          )}
        </span>
        <span className="xb-stat-label">
          Every item you use instead of throwing away counts, in your own
          currency.
        </span>
      </div>
    </section>
  );
}

/* ---------------- Reminders (component, the dark tile) ---------------- */

function AppIcon() {
  // The real app icon, from app/icon.png
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/bento/app-icon.png" alt="" />;
}

// A feed of reminders that keeps arriving while the tile is on screen: every
// few seconds one drops in on top, the older ones move down and dim, and the
// oldest fades out past the tile's foot. The script never ends, so there is
// no loop seam to see; off screen it stops and starts over from two.
const REMINDERS = [
  { title: "Greek Yogurt", body: "Expires tomorrow." },
  { title: "Barista Oat Milk", body: "Expires in 3 days." },
  { title: "Baby Spinach", body: "Expires today. Use it up first." },
  { title: "Cheddar Cheese", body: "Expires in 2 days." },
  { title: "Strawberries", body: "Expires tomorrow." },
  { title: "Chicken Breast", body: "Expires today." },
] as const;
const AGO = ["now", "2m ago", "5m ago", "9m ago"] as const;
const SHOWN = 4; // the fourth sits below the fade, so dropping it is never seen

type Feed = { n: number; open: boolean };
const feedStart: Feed = { n: 1, open: true };
const feedScript = async (a: Act<Feed>) => {
  await a.wait(LEAD + 2 * STEP + 900);
  for (;;) {
    // Mount the next one closed, then open it so it drops in
    await a.set((s) => ({ n: s.n + 1, open: false }));
    await a.wait(40);
    await a.set({ open: true });
    await a.wait(2800);
  }
};

function Reminders() {
  const [picture, size] = usePictureSize({ width: 360, height: 184 });
  return (
    <Tile
      area="notif"
      title="Reminders in time."
      picture={
        <div ref={picture} className="xb-picture xb-picture--notif">
          <Stage<Feed>
            width={size.width}
            height={size.height}
            initial={feedStart}
            poster={feedStart}
            play="loop"
            script={feedScript}
            className="xb-stage"
          >
            {(s) => (
              <div className="xb-notifs">
                {Array.from({ length: SHOWN }, (_, age) => s.n - age)
                  .filter((k) => k >= 0)
                  .map((k, age) => {
                    const r = REMINDERS[k % REMINDERS.length];
                    return (
                      <Collapse key={k} open={age > 0 || s.open} reveal="drop">
                        <Notification
                          className="xb-notif"
                          data-old={age > 0 || undefined}
                          icon={<AppIcon />}
                          title={r.title}
                          body={r.body}
                          time={AGO[age]}
                        />
                      </Collapse>
                    );
                  })}
              </div>
            )}
          </Stage>
        </div>
      }
    >
      A heads-up before food goes bad, at the time you choose.
    </Tile>
  );
}

/* ---------------- Recipes (component) ---------------- */

// Real recipes from the app (expirea_recipes.json, images from RecipeImages),
// each matched to a product already in the pantry above
const RECIPES = [
  { title: "Orange Oatmeal", basedOn: "Orange", time: 15, src: "/bento/recipes/orange-oatmeal.jpg" },
  { title: "Apple Pancakes", basedOn: "Apple", time: 25, src: "/bento/recipes/apple-pancakes.jpg" },
  { title: "Orange Salad", basedOn: "Orange", time: 15, src: "/bento/recipes/orange-salad.jpg" },
] as const;

type Cook = { on: boolean; n: number };
const cookBefore: Cook = { on: false, n: 0 };
const cookAfter: Cook = { on: true, n: 0 };
// The first card rises in with its neighbours, then a new idea every few
// seconds. The script never ends, so there is no loop seam to see.
const cookScript = async (a: Act<Cook>) => {
  await a.wait(LEAD + 3 * STEP);
  await a.set({ on: true });
  for (;;) {
    await a.wait(3400);
    await a.set((s) => ({ n: s.n + 1 }));
  }
};

function Recipes() {
  const [picture, size] = usePictureSize({ width: 360, height: 220 });
  return (
    <Tile
      area="recipe"
      title="Cook what’s left."
      picture={
        <div ref={picture} className="xb-picture xb-picture--recipe">
          <Stage<Cook>
            width={size.width}
            height={size.height}
            initial={cookBefore}
            poster={cookAfter}
            play="loop"
            script={cookScript}
            className="xb-stage"
          >
            {(s) => {
              const current = s.n % RECIPES.length;
              const previous = (s.n - 1 + RECIPES.length) % RECIPES.length;
              return RECIPES.map((r, i) => (
                <div
                  key={r.title}
                  className="xb-recipe"
                  data-state={
                    s.on && i === current ? "in" : s.n > 0 && i === previous ? "out" : "wait"
                  }
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.src} alt="" />
                  <span className="xb-recipe-title">{r.title}</span>
                  <span className="xb-recipe-meta">
                    Based on: <b>{r.basedOn}</b> · {r.time} min
                  </span>
                </div>
              ));
            }}
          </Stage>
        </div>
      }
    >
      Expirea Pro suggests recipes from food already in your kitchen.
    </Tile>
  );
}

/* ---------------- Household (object) ---------------- */

// After AK joins, the household keeps working the shared fridge: one person
// at a time adds or uses something, their avatar lights up with the food, and
// the sync line underneath says what just happened. The script never ends,
// so there is no loop seam; each change has its cause on screen.
const ACTIVITY = [
  { who: 1, verb: "added", item: "Orange", src: "/bento/orange.jpg" },
  { who: 2, verb: "used", item: "Apple", src: "/bento/apple.jpg" },
  { who: 0, verb: "added", item: "Mango", src: "/bento/mango.jpg" },
  { who: 1, verb: "used", item: "Nutella Spread", src: "/bento/nutella.jpg" },
] as const;
const NAMES = ["You", "MR", "AK"] as const;

type House = { on: boolean; n: number };
const houseBefore: House = { on: false, n: -1 };
const houseAfter: House = { on: true, n: 0 };
const houseScript = async (a: Act<House>) => {
  await a.wait(LEAD + 4 * STEP);
  await a.set({ on: true });
  await a.wait(1500);
  for (;;) {
    await a.set((s) => ({ n: s.n + 1 }));
    await a.wait(2800);
  }
};

function FoodBadge({ show, src }: { show: boolean; src: string }) {
  return (
    <span className="xb-food" data-on={show || undefined} aria-hidden>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" />
    </span>
  );
}

function Household() {
  const [picture, size] = usePictureSize({ width: 360, height: 190 });
  return (
    <Tile
      area="house"
      title="One shared fridge."
      picture={
        <div ref={picture} className="xb-picture xb-picture--house">
          <Stage<House>
            width={size.width}
            height={size.height}
            initial={houseBefore}
            poster={houseAfter}
            play="loop"
            script={houseScript}
            className="xb-stage"
          >
            {(s) => {
              const event = s.n >= 0 ? ACTIVITY[s.n % ACTIVITY.length] : null;
              // Each avatar keeps the food it last showed, so its badge fades out
              // with the right picture rather than swapping first
              const lastFor = (who: number) => {
                for (let k = s.n; k >= 0 && k > s.n - ACTIVITY.length; k--) {
                  const e = ACTIVITY[k % ACTIVITY.length];
                  if (e.who === who) return e.src;
                }
                return ACTIVITY.find((e) => e.who === who)!.src;
              };
              const active = (who: number) => event?.who === who || undefined;
              return (
                <div className="xb-house">
                  <div className="xb-slots">
                    <span className="xb-member" data-active={active(0)}>
                      You
                      <FoodBadge show={!!active(0)} src={lastFor(0)} />
                    </span>
                    <span className="xb-member" data-active={active(1)}>
                      MR
                      <FoodBadge show={!!active(1)} src={lastFor(1)} />
                    </span>
                    <span className="xb-slot" data-on={s.on || undefined} data-active={active(2)}>
                      <span className="xb-slot-plus" aria-hidden>
                        <Icon name="plus" size={20} stroke={2} />
                      </span>
                      <span className="xb-member xb-member--new">AK</span>
                      <FoodBadge show={!!active(2)} src={lastFor(2)} />
                    </span>
                    <span className="xb-slot">
                      <span className="xb-slot-plus" aria-hidden>
                        <Icon name="plus" size={20} stroke={2} />
                      </span>
                    </span>
                  </div>
                  <span className="xb-slots-used">
                    <Count value={s.on ? 3 : 2} duration={500} />/4 slots are used
                  </span>
                  <span className="xb-synced">
                    <span className="xb-synced-text" key={s.n}>
                      {event ? (
                        <>
                          <b>{NAMES[event.who]}</b> {event.verb} {event.item} · just now
                        </>
                      ) : (
                        "Last synced just now"
                      )}
                    </span>
                    <i aria-hidden key={`dot-${s.n}`} data-ping={event ? true : undefined} />
                  </span>
                </div>
              );
            }}
          </Stage>
        </div>
      }
    >
      Everyone at home sees the same food, synced.
    </Tile>
  );
}

/* ---------------- Privacy (statement) ---------------- */

// The lock drawn in two parts so the shackle can lift, swing open, and drop
// back into the body with a small click
function LockMark() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" className="xb-lock">
      <path
        className="xb-lock-shackle"
        d="M8 11V7.6a4 4 0 0 1 8 0V11"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <g className="xb-lock-body">
        <rect x="4.75" y="10.25" width="14.5" height="11" rx="2.8" fill="currentColor" />
        <circle cx="12" cy="15.75" r="1.6" fill="#fff" />
      </g>
    </svg>
  );
}

function Privacy() {
  return (
    <section className="xb-tile xb-tile--privacy">
      <div className="xb-statement">
        <span className="xb-statement-icon" aria-hidden>
          <LockMark />
        </span>
        <p>
          <b>No account needed.</b> Your pantry stays on your iPhone. We
          don’t sell your data.
        </p>
      </div>
    </section>
  );
}

export function ExpireaBento() {
  return (
    <div className="expirea-bento">
      <div className="xb-grid">
        <Pantry />
        <Saved />
        <Reminders />
        <Recipes />
        <Household />
        <Privacy />
      </div>
    </div>
  );
}
