import { Container } from "./container";
import { SectionHeading } from "./section-heading";

/** Replace files in `public/incubators/` with your final logo assets (SVG or PNG); keep filenames or update paths here. */
const INCUBATOR_LOGOS = [
  { src: "/incubators/swiss-startup.avif", alt: "Swiss Startup Association" },
  { src: "/incubators/spark.avif", alt: "Ann Arbor SPARK" },
  { src: "/incubators/y-combinator.avif", alt: "Y Combinator" },
  { src: "/incubators/techstars.avif", alt: "Techstars" },
  { src: "/incubators/founder-institute.avif", alt: "Founder Institute" },
] as const;

export function IncubatorsSection() {
  return (
    <section className="bg-white py-16" aria-label="Trusted by founders and top incubators">
      <Container className="flex flex-col items-center gap-10 sm:gap-16">
        <SectionHeading
          eyebrow="From Idea to Recognition"
          eyebrowClassName="text-[length:14px] font-semibold leading-6 text-[#667085] sm:text-[length:15px]"
          title="Trusted by Founders, Backed by Top Incubators"
          titleClassName="text-balance font-bold leading-tight tracking-tight text-[#101828]"
          description="Startups we worked with went on to join leading accelerators"
          descriptionClassName="max-w-[640px] text-pretty text-base font-normal leading-[26px] text-[#667085] sm:text-lg sm:leading-[30px]"
        />

        <ul
          className="flex w-full max-w-[1100px] list-none flex-wrap items-center justify-center gap-x-10 gap-y-10 sm:gap-x-12 md:gap-x-14 lg:gap-x-16"
          aria-label="Incubator and accelerator partners"
        >
          {INCUBATOR_LOGOS.map((logo) => (
            <li key={logo.src} className="flex shrink-0 items-center justify-center">
              <img
                src={logo.src}
                alt={logo.alt}
                width={104}
                height={64}
                className="h-[64px] w-[104px] object-contain object-center opacity-95 transition-opacity hover:opacity-100"
                loading="lazy"
                decoding="async"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
