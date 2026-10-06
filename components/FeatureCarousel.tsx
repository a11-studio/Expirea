"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type TransitionEvent,
} from "react";

const slides = [
  {
    src: "/scan1.png",
    title: "Add food in seconds",
    alt: "Expirea scan flow — add food by photographing a product label",
  },
  {
    src: "/scan2.png",
    title: "Know what to use first",
    alt: "Expirea products list sorted by what expires next",
  },
  {
    src: "/scan3.png",
    title: "See what expires this month",
    alt: "Expirea calendar showing products by expiry date",
  },
  {
    src: "/scan4.png",
    title: "Recipe ideas based on your food",
    alt: "Expirea recipes matched to items already in your pantry",
  },
  {
    src: "/scan5.png",
    title: "Never miss an expiry",
    alt: "Expirea expiry reminder notifications and settings",
  },
  {
    src: "/scan6-household.png",
    title: "Shared household with Expirea Pro",
    alt: "Expirea Pro — My Household screen with members and invite",
  },
  {
    src: "/scan7-value-saved.png",
    title: "Estimated value of saved products",
    alt: "Expirea estimated value saved — total and product breakdown in your currency",
  },
] as const;

const LOOP_COPIES = 3;

export function FeatureCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const strideRef = useRef(0);
  const setWidthRef = useRef(0);
  const indexRef = useRef<number>(slides.length); // start in middle copy
  const animatingRef = useRef(false);
  const dragRef = useRef<{
    active: boolean;
    startX: number;
    origin: number;
    lastX: number;
    moved: boolean;
  }>({ active: false, startX: 0, origin: 0, lastX: 0, moved: false });

  const [index, setIndex] = useState<number>(slides.length);
  const [animate, setAnimate] = useState(false);
  const [stride, setStride] = useState(0);

  const applyTransform = useCallback((nextIndex: number, withAnimation: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    setAnimate(withAnimation);
    track.style.transform = `translate3d(${-nextIndex * strideRef.current}px, 0, 0)`;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.querySelector<HTMLElement>("[data-carousel-item]");
    const second = track.querySelectorAll<HTMLElement>("[data-carousel-item]")[1];
    if (!first) return;

    const firstWidth = first.getBoundingClientRect().width;
    const gap = second
      ? second.getBoundingClientRect().left - first.getBoundingClientRect().right
      : 24;
    const nextStride = firstWidth + gap;
    strideRef.current = nextStride;
    setWidthRef.current = nextStride * slides.length;
    setStride(nextStride);
    applyTransform(indexRef.current, false);
  }, [applyTransform]);

  useLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const wrapIndex = useCallback((value: number) => {
    const setWidth = setWidthRef.current;
    const stridePx = strideRef.current;
    if (!setWidth || !stridePx) return { next: value, jumped: false };

    let next = value;
    // Keep logical index inside the middle copy after animation
    if (next < slides.length) {
      next += slides.length;
      return { next, jumped: true };
    }
    if (next >= slides.length * 2) {
      next -= slides.length;
      return { next, jumped: true };
    }
    return { next, jumped: false };
  }, []);

  const goTo = useCallback(
    (nextIndex: number) => {
      if (animatingRef.current) return;
      animatingRef.current = true;
      indexRef.current = nextIndex;
      setIndex(nextIndex);
      applyTransform(nextIndex, true);
    },
    [applyTransform],
  );

  const onTransitionEnd = useCallback(
    (event: TransitionEvent<HTMLDivElement>) => {
      if (event.target !== trackRef.current) return;
      if (event.propertyName !== "transform") return;

      const { next, jumped } = wrapIndex(indexRef.current);
      if (jumped) {
        indexRef.current = next;
        setIndex(next);
        applyTransform(next, false);
      }
      animatingRef.current = false;
    },
    [applyTransform, wrapIndex],
  );

  const prev = () => goTo(indexRef.current - 1);
  const next = () => goTo(indexRef.current + 1);

  // Pointer drag for native-feeling scroll
  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const onPointerDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      animatingRef.current = false;
      dragRef.current = {
        active: true,
        startX: event.clientX,
        origin: indexRef.current * strideRef.current,
        lastX: event.clientX,
        moved: false,
      };
      setAnimate(false);
      viewport.setPointerCapture(event.pointerId);
    };

    const onPointerMove = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active) return;
      const dx = event.clientX - drag.startX;
      if (Math.abs(dx) > 4) drag.moved = true;
      drag.lastX = event.clientX;
      const track = trackRef.current;
      if (!track) return;
      track.style.transform = `translate3d(${-(drag.origin - dx)}px, 0, 0)`;
    };

    const onPointerUp = (event: PointerEvent) => {
      const drag = dragRef.current;
      if (!drag.active) return;
      drag.active = false;

      const dx = event.clientX - drag.startX;
      const stridePx = strideRef.current || 1;
      const rawIndex = (drag.origin - dx) / stridePx;
      let target = Math.round(rawIndex);

      if (Math.abs(dx) > stridePx * 0.2) {
        target =
          dx < 0 ? Math.ceil(rawIndex - 0.05) : Math.floor(rawIndex + 0.05);
      }

      goTo(target);
    };

    viewport.addEventListener("pointerdown", onPointerDown);
    viewport.addEventListener("pointermove", onPointerMove);
    viewport.addEventListener("pointerup", onPointerUp);
    viewport.addEventListener("pointercancel", onPointerUp);

    return () => {
      viewport.removeEventListener("pointerdown", onPointerDown);
      viewport.removeEventListener("pointermove", onPointerMove);
      viewport.removeEventListener("pointerup", onPointerUp);
      viewport.removeEventListener("pointercancel", onPointerUp);
    };
  }, [goTo]);

  const loopSlides = Array.from({ length: LOOP_COPIES }, (_, copy) =>
    slides.map((slide, slideIndex) => ({
      ...slide,
      key: `${copy}-${slide.src}`,
      copy,
      slideIndex,
    })),
  ).flat();

  return (
    <div className="relative">
      <div
        ref={viewportRef}
        className="cursor-grab overflow-hidden active:cursor-grabbing"
        aria-label="App Store feature previews"
      >
        <div
          ref={trackRef}
          className="flex gap-5 sm:gap-6"
          style={{
            width: "max-content",
            transform: `translate3d(${-index * stride}px, 0, 0)`,
            transition: animate
              ? "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
            willChange: "transform",
          }}
          onTransitionEnd={onTransitionEnd}
        >
          {loopSlides.map((slide) => (
            <figure
              key={slide.key}
              data-carousel-item
              className="w-[min(72vw,280px)] shrink-0 sm:w-[300px] md:w-[320px]"
            >
              <div className="overflow-hidden rounded-[1.5rem] shadow-[0_24px_50px_-28px_rgba(70,30,24,0.5)]">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={1290}
                  height={2796}
                  className="pointer-events-none h-auto w-full select-none"
                  sizes="320px"
                  draggable={false}
                  priority={slide.copy === 1 && slide.slideIndex < 3}
                />
              </div>
              <figcaption className="mt-5 px-1 text-center font-rounded text-base font-semibold tracking-[-0.02em] text-brown sm:text-lg">
                {slide.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      <div className="mt-10 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Previous feature"
          onClick={prev}
          className="flex size-11 items-center justify-center rounded-full bg-brown text-white transition-colors hover:bg-cta-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown"
        >
          <Chevron direction="left" />
        </button>
        <button
          type="button"
          aria-label="Next feature"
          onClick={next}
          className="flex size-11 items-center justify-center rounded-full bg-brown text-white transition-colors hover:bg-cta-pressed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown"
        >
          <Chevron direction="right" />
        </button>
      </div>
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className="size-5"
      aria-hidden="true"
    >
      <path
        d={
          direction === "left"
            ? "M12.5 4.5 7 10l5.5 5.5"
            : "M7.5 4.5 13 10l-5.5 5.5"
        }
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
