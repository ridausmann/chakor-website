"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";

type Slide = {
  title: string;
  description: string;
  clientLabel: string;
  clientName: string;
  imageSrc: string;
  imageAlt: string;
};

const SLIDES: Slide[] = [
  {
    title: "CYVI",
    description: "CYVI is a new approach to cyber insurance that goes beyond the traditional model. CYVI is a product designed to actively monitor cyber risks using AI and behavioral analysis by predicting and stopping attacks before they cause damage. It provides businesses with real-time information, personalized insurance, and a connected system where cybersecurity professionals actively work together to enhance defense. CYVI is not just a platform; it represents a shift in how we think about and protect against cyber threats, aiming to empower businesses and ensure strong security. Using various tools and dashboards, CYVI can quickly identify and address cyber threats.",
    clientLabel: "Client",
    clientName: "Ali Goudarzi",
    imageSrc: "/portfolio/CYVI.png",
    imageAlt:
      "Product mockup: tablet interface blending into a curled paper strip with portfolio visuals",
  },
  {
    title: "OrbAid",
    description: "Orbaid is an AI-powered app enables businesses to monitor and attain their sustainability objectives. The app offers nine default trackers and over 40 sustainable actions, guiding businesses to monitor and achieve sustainability goals. When a business accepts an action, each initiative transforms into a customizable project. These projects are thoughtfully equipped with associated trackers, such as 'Cost Reduced,' 'Energy Saved,' and 'Hours Saved.' As businesses complete projects, they actively contribute to sustainability. Upgrading to the premium version allows businesses to create custom trackers and personalize their sustainability journey based on their goals.",
    clientLabel: "Client",
    clientName: "William Crane",
    imageSrc: "/portfolio/OrbAid.png",
    imageAlt: "Cedar Flow product showcase on devices",
  },
  {
    title: "Vidsell",
    description:
      "Vidsell is an all-in-one SaaS APP that makes selling, marketing, and teaching easier. It lets you sell things using video-centric pages, streamlined transactions via Stripe, and real-time lead capture notifications through webhooks. You can even use Vidsell to create and sell courses, the platform comes with a built-in screen and video recorder, eliminating the need for third-party tools. Vidsell ensures smooth collaboration by assigning dynamic permissions for each user role through which team management becomes easier. Vidsell empowers users to effortlessly boost sales, enhance marketing efforts, and deliver engaging educational experiences, all within a single, comprehensive platform.",
    clientLabel: "Client",
    clientName: "Ty Duran",
    imageSrc: "/portfolio/Vidsell.png",
    imageAlt: "North Axis operations dashboard preview",
  },
];

const AUTOPLAY_INTERVAL_MS = 5000;

/** Simple chevron arrows (single stroke each). */
function ChevronLeft({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M15 18l-6-6 6-6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronRight({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M9 18l6-6-6-6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PortfolioSection() {
  const count = SLIDES.length;
  const extendedSlides = [SLIDES[count - 1]!, ...SLIDES, SLIDES[0]!];
  const [trackIndex, setTrackIndex] = useState(1);
  const [isTransitionEnabled, setIsTransitionEnabled] = useState(true);
  const trackIndexRef = useRef(trackIndex);
  trackIndexRef.current = trackIndex;

  const index = (trackIndex - 1 + count) % count;
  const slideStepPercent = 100 / extendedSlides.length;
  const trackStyle = {
    width: `${extendedSlides.length * 100}%`,
    transform: `translateX(-${trackIndex * slideStepPercent}%)`,
  };
  const slideStyle = { width: `${100 / extendedSlides.length}%` };
  const transitionClass = isTransitionEnabled ? "transition-transform duration-700 ease-out" : "";

  /** Valid extended indices are 0 … count+1; advancing past clones before wrap causes an empty track. */
  const go = useCallback(
    (dir: -1 | 1) => {
      setTrackIndex((i) => {
        if (dir === 1 && i >= count + 1) return i;
        if (dir === -1 && i <= 0) return i;
        return i + dir;
      });
    },
    [count],
  );

  const goTo = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % count) + count) % count;
      setTrackIndex(normalized + 1);
      setIsTransitionEnabled(true);
    },
    [count],
  );

  useEffect(() => {
    if (count <= 1) return;
    const timer = window.setInterval(() => go(1), AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [count, go]);

  useEffect(() => {
    if (isTransitionEnabled) return;
    const id = window.requestAnimationFrame(() => setIsTransitionEnabled(true));
    return () => window.cancelAnimationFrame(id);
  }, [isTransitionEnabled]);

  /** If `transitionend` is missed (tab throttling, GPU, etc.), recover before the next autoplay step. */
  useEffect(() => {
    if (count <= 1) return;
    const atForwardClone = trackIndex === count + 1;
    const atBackwardClone = trackIndex === 0;
    if (!atForwardClone && !atBackwardClone) return;

    const snapshot = trackIndex;
    const id = window.setTimeout(() => {
      if (trackIndexRef.current !== snapshot) return;
      if (snapshot === count + 1) {
        setIsTransitionEnabled(false);
        setTrackIndex(1);
      } else if (snapshot === 0) {
        setIsTransitionEnabled(false);
        setTrackIndex(count);
      }
    }, 900);

    return () => window.clearTimeout(id);
  }, [count, trackIndex]);

  return (
    <section
      id="portfolio"
      className="bg-white pt-16 pb-24 outline-none"
      aria-label="Portfolio highlights"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          go(-1);
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          go(1);
        }
      }}
    >
      <Container className="flex flex-col gap-16 sm:gap-14 md:gap-16">
        <SectionHeading
          eyebrow="Portfolio"
          eyebrowClassName="text-chakor-muted"
          title="Work That Speaks"
          description="From startups to businesses, we help launch and iterate quickly with low-code and AI."
        />

        <div className="flex flex-col gap-10 md:gap-10">
          {/* Single track: image + copy move together */}
          <div className="overflow-hidden">
            <div
              className={`flex ${transitionClass}`}
              style={trackStyle}
              onTransitionEnd={(e) => {
                if (e.propertyName !== "transform") return;
                if (e.target !== e.currentTarget) return;
                const i = trackIndexRef.current;
                if (i === count + 1) {
                  setIsTransitionEnabled(false);
                  setTrackIndex(1);
                } else if (i === 0) {
                  setIsTransitionEnabled(false);
                  setTrackIndex(count);
                }
              }}
            >
              {extendedSlides.map((s, i) => (
                <div
                  key={`${s.title}-${i}`}
                  className="grid shrink-0 items-stretch gap-[40px] md:grid-cols-2"
                  style={slideStyle}
                  aria-hidden={i !== trackIndex}
                >
                  <div className="relative mx-auto aspect-[591/450] w-full max-w-[591px] overflow-hidden rounded-[24px] border border-solid border-[#ebebeb] md:mx-0 md:justify-self-start">
                    <img
                      src={s.imageSrc}
                      alt={s.imageAlt}
                      width={591}
                      height={450}
                      className="absolute inset-0 h-full w-full object-cover"
                      loading={i <= 1 ? "eager" : "lazy"}
                      decoding="async"
                    />
                  </div>

                  <div
                    className="flex min-h-0 flex-col md:min-h-0 md:self-stretch"
                    aria-live={i === trackIndex ? "polite" : "off"}
                    aria-atomic="true"
                  >
                    <h3 className="text-[length:40px] font-normal leading-tight tracking-tight text-[color:#333333]">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[length:16px] font-light leading-[1.65] text-[color:#667085]">
                      {s.description}
                    </p>
                    <p className="mt-6 text-[length:16px] font-semibold leading-normal text-[color:#667085]">
                      {s.clientLabel}
                    </p>
                    <p className="mt-1 text-[length:20px] font-semibold leading-normal text-[color:#333333]">
                      {s.clientName}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls: aligned under content column (to the right of image) */}
          <div className="grid items-stretch gap-[40px] md:grid-cols-2">
            <div className="hidden min-h-0 md:block" aria-hidden />
            <div className="flex min-h-0 items-center gap-5 sm:gap-6 md:self-stretch">
              <button
                type="button"
                onClick={() => go(-1)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E4E7EC] bg-white text-[color:#767676] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:bg-neutral-50/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chakor-brand"
                aria-label="Previous project"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <div
                className="flex flex-1 items-center justify-center gap-2.5"
                role="tablist"
                aria-label="Choose project"
              >
                {SLIDES.map((s, i) => (
                  <button
                    key={s.title}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Project ${i + 1}`}
                    onClick={() => goTo(i)}
                    className={`shrink-0 rounded-full transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chakor-brand ${
                      i === index ? "h-3 w-3 bg-chakor-brand" : "h-2 w-2 bg-[#D0D0D0] hover:bg-[#BDBDBD]"
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => go(1)}
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#E4E7EC] bg-white text-[color:#FF4D6D] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition hover:bg-neutral-50/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chakor-brand"
                aria-label="Next project"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
