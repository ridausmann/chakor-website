import { Container } from "./container";

function StatPill({
  bgClass,
  valueClass,
  labelClass,
  value,
  label,
}: {
  bgClass: string;
  valueClass: string;
  labelClass: string;
  value: string;
  label: string;
}) {
  return (
    <div
      className={`flex flex-1 flex-col gap-2 rounded-3xl p-6 md:min-h-0 ${bgClass}`}
    >
      {/* text-[length:…] + text color must not share ambiguous text-[px] (Tailwind v4 merges / mis-parses) */}
      <p className={`text-[length:32px] font-bold leading-none tracking-tight ${valueClass}`}>{value}</p>
      <p className={`text-[length:16px] leading-snug ${labelClass}`}>{label}</p>
    </div>
  );
}

export function TestimonialSpotlight() {
  return (
    <section className="bg-chakor-surface sm:py-16 md:py-20">
      <Container>
        <div className="flex flex-col gap-4 sm:gap-5">
          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-[minmax(0,347px)_minmax(0,499px)_minmax(0,361px)] md:gap-5 md:[grid-template-rows:400px]">
          {/* Row 1, col 1 — 120+ Apps: phone mockup bottom-centered, lower device cropped (overflow) */}
          <article className="relative flex min-h-[400px] w-full flex-col gap-6 overflow-hidden rounded-3xl bg-[#E61E32] md:h-[400px] md:min-h-0 md:max-h-[400px] md:max-w-[347px]">
            <div className="relative z-10 flex shrink-0 flex-col gap-2 px-6 pt-6">
              <h2 className="text-[length:32px] font-bold leading-tight tracking-tight text-white">120+ Apps</h2>
              <p className="text-[16px] font-normal leading-snug text-white">
                120+ Apps Launched Across Multiple Industries
              </p>
            </div>
            <div className="relative flex min-h-0 flex-1 items-end justify-center overflow-hidden">
              <img
                src="/spotlight/phone-dashboard.svg"
                alt="Smartphone displaying a business dashboard UI"
                width={640}
                height={900}
                loading="lazy"
                decoding="async"
                className="h-[min(118%,340px)] w-auto max-w-[115%] shrink-0 object-contain object-bottom translate-y-[18%] sm:h-[min(125%,380px)] sm:translate-y-[22%]"
              />
            </div>
          </article>

          {/* Row 1, col 2 — full-bleed image */}
          <div className="relative min-h-[280px] w-full overflow-hidden rounded-2xl sm:min-h-[320px] sm:rounded-3xl md:h-[400px] md:min-h-0 md:max-h-[400px] md:max-w-[499px] md:rounded-3xl">
            <img
              src="/spotlight/chakor-workspace.avif"
              alt="Business professionals shaking hands in a bright office environment"
              className="absolute inset-0 h-full w-full object-cover"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </div>

          {/* Row 1, col 4 — stacked stat pills */}
          <div className="flex min-h-[280px] w-full flex-col gap-4 sm:gap-5 md:h-[400px] md:min-h-0 md:max-h-[400px] md:max-w-[361px]">
            <StatPill
              bgClass="bg-[#ED5917]"
              valueClass="text-[color:#ffffff]"
              labelClass="text-[color:rgba(255,255,255,0.95)]"
              value="4.95/5"
              label="Average Client Rating"
            />
            <StatPill
              bgClass="bg-white"
              valueClass="text-[color:#333333]"
              labelClass="text-[color:#333333]"
              value="3x"
              label="Faster Development Than Traditional Coding"
            />
          </div>

          </div>

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-[minmax(0,361px)_minmax(0,347px)_minmax(0,499px)] md:gap-5 md:[grid-template-rows:400px]">
          {/* Row 2, col 1 — stacked stat pills */}
          <div className="flex min-h-[280px] w-full flex-col gap-4 sm:gap-5 md:h-[400px] md:min-h-0 md:max-h-[400px] md:max-w-[361px]">
            <StatPill
              bgClass="bg-white"
              valueClass="text-[color:#333333]"
              labelClass="text-[color:#333333]"
              value="6-8 Weeks"
              label="Average Project Delivery Time"
            />
            <StatPill
              bgClass="bg-[#05A8A9]"
              valueClass="text-[color:#ffffff]"
              labelClass="text-[color:rgba(255,255,255,0.95)]"
              value="100%"
              label="Custom, Scalable, and AI Powered"
            />
          </div>

          {/* Row 2, col 2 — image + copy (dark card) */}
          <article className="relative flex min-h-[320px] w-full flex-col gap-6 overflow-hidden rounded-2xl bg-gradient-to-b from-[#2a2a2a] to-[#0a0a0a] sm:rounded-3xl md:h-[400px] md:min-h-0 md:max-h-[400px] md:max-w-[347px] md:rounded-3xl">
            <div className="relative z-10 flex shrink-0 flex-col px-[24px] pt-[24px]">
              <h2 className="text-[length:32px] font-bold leading-tight tracking-tight text-white">
                15+ Govt-funded startups in US, UK & Italy
              </h2>
            </div>
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <img
                src="/spotlight/global-reach-globe.png"
                alt="3D globe illustration with various country flags pinned on it"
                className="absolute inset-0 h-full w-full object-cover object-top"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </div>
          </article>

          {/* Row 2, col 3 — full-bleed image + centered headline overlay (ref: team card mock) */}
          <div className="relative min-h-[280px] w-full overflow-hidden rounded-2xl sm:min-h-[320px] sm:rounded-3xl md:h-[400px] md:min-h-0 md:max-h-[400px] md:max-w-[499px] md:rounded-3xl">
            <img
              src="/spotlight/chakor-team.avif"
              alt="A diverse group of six smiling young adults standing together"
              className="absolute inset-0 h-full w-full object-cover object-bottom"
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
            />
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center px-6 text-center sm:px-8">
              <h2 className="max-w-[20ch] text-balance text-[length:32px] font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_28px_rgba(0,0,0,0.5)]">
                Building the Future, Together
              </h2>
            </div>
          </div>
        </div>
        </div>
      </Container>
    </section>
  );
}
