"use client";

import { useState } from "react";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";

const customerPhotos = [
  {
    src: "/customers/customer1.svg",
    alt: "Customer portrait 1",
    name: "Sarah Lee",
    role: "Founder, North Axis",
    company: "North Axis",
  },
  {
    src: "/customers/customer2.svg",
    alt: "Customer portrait 2",
    name: "John Smith",
    role: "CEO, Crypt Land",
    company: "Crypt Land",
  },
  {
    src: "/customers/customer3.svg",
    alt: "Customer portrait 3",
    name: "Daniel Reed",
    role: "Product Lead, Clover",
    company: "Clover",
  },
  {
    src: "/customers/customer4.svg",
    alt: "Customer portrait 4",
    name: "Maya Torres",
    role: "CMO, Alpine",
    company: "Alpine",
  },
] as const;

// The image is always rendered at this fixed width — expanding the card just reveals more of it
const EXPANDED_WIDTH = 420;
const COLLAPSED_WIDTH = 188;

export function StatsSection() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className=" py-16 sm:py-20 md:py-24">
      <Container className="flex flex-col gap-10 sm:gap-12 md:gap-14">
        <SectionHeading
          eyebrow="Our Customers"
          eyebrowClassName="text-chakor-accent"
          title="Trusted by Builders, Backed by Results"
          description="From startups to scale-ups, we help businesses launch and grow with rapid no-code development"
        />

        <div className="mx-auto w-full max-w-[980px]">
          <ul
            className="relative z-0 mx-auto flex list-none justify-center gap-3 overflow-x-auto pb-2 sm:overflow-visible"
            onMouseLeave={() => setHoveredIndex(null)}
          >
            {customerPhotos.map((photo, index) => {
              const isHovered = hoveredIndex === index;

              return (
                <li
                key={photo.src}
                onMouseEnter={() => setHoveredIndex(index)}
                style={{
                  width: isHovered ? `${EXPANDED_WIDTH}px` : `${COLLAPSED_WIDTH}px`,
                  backgroundImage: `url(${photo.src})`,
                  backgroundSize: "auto 100%",       // natural width, full height — never scales
                  backgroundPosition: "center top",  // center-cropped by default
                  backgroundRepeat: "no-repeat",
                }}
                className={`relative z-0 h-[420px] flex-none overflow-hidden rounded-2xl transition-[width,filter] duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] md:rounded-3xl ${
                  isHovered ? "" : "grayscale"
                }`}
              >
                {/* Wrapper fixed at EXPANDED_WIDTH, centered in the card */}
                {/* The card clips this wrapper. No transforms, no scale — pure clip reveal. */}
                {/* <div
                  style={{
                    position: "absolute",
                    width: `${EXPANDED_WIDTH}px`,
                    height: "100%",
                    left: "50%",
                    transform: "translateX(-50%)",
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    style={{ width: `${EXPANDED_WIDTH}px` }}
                    className={`absolute inset-0 h-full w-full  object-top transition-[filter] duration-500 ease-out ${
                      isHovered ? "grayscale-0" : "grayscale"
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                </div> */}
                  {/* ── Bottom gradient ── */}
                  <div
                    className={`pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"
                      }`}
                  />

                  {/* ── Collapsed: rotated name label ── */}
                  <div
                    className={`pointer-events-none absolute inset-0 z-[2] flex items-center justify-center transition-opacity duration-300 ${isHovered ? "opacity-0" : "opacity-100"
                      }`}
                  >
                 
                  </div>

                  {/* ── Expanded: company badge top-left ── */}
                  <div
                    className={`pointer-events-none absolute left-5 top-5 z-[2] transition-opacity duration-500 ${isHovered ? "opacity-100" : "opacity-0"
                      }`}
                  >
                    <p className="text-xs font-semibold uppercase tracking-widest text-white/60">
                      {photo.company}
                    </p>
                  </div>

                  {/* ── Expanded: name + role bottom-left ── */}
                  <div
                    className={`pointer-events-none absolute bottom-6 left-6 z-[2] text-white transition-[opacity,transform] duration-500 ease-out ${isHovered ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                      }`}
                  >
                    <p className="text-[28px] font-semibold leading-[1.1] tracking-[-0.03em]">
                      {photo.name}
                    </p>
                    <p className="mt-1 text-sm font-medium text-white/75">{photo.role}</p>
                  </div>

                  {/* ── Play button bottom-right ── */}
                  <button
                    type="button"
                    className={`absolute bottom-6 right-6 z-[3] flex h-11 w-11 items-center justify-center rounded-full bg-white/95 text-sm font-semibold text-chakor-text shadow-xl backdrop-blur-sm transition-opacity duration-500 ${isHovered ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
                      }`}
                    aria-label={`Play ${photo.name} testimonial`}
                  >
                    ▶
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}