import { Container } from "./container";

const AWARD_ITEMS = [
  {
    key: "bubble-certified-team",
    src: "/tools/bubble.svg",
    alt: "Bubble",
    text: "World's largest in-house team of certified Bubble developers",
  },
  {
    key: "openai-plugin",
    src: "/awards/openai.webp",
    alt: "OpenAI",
    text: "30,000+ installs on our OpenAI plugin for Bubble",
  },
  {
    key: "bubble-plugin-publisher",
    src: "/tools/bubble.svg",
    alt: "Bubble",
    text: "2nd biggest plugin publisher on the Bubble marketplace",
  },
  {
    key: "xano-partner",
    src: "/tools/xano.svg",
    alt: "Xano",
    text: "Official Xano Partner with the largest certified team globally",
  },
  {
    key: "clutch-reviews",
    src: "/awards/chakor.webp",
    alt: "Clutch",
    text: "50+ verified phone interviews from clients on Clutch",
  },
  {
    key: "retool-partner",
    src: "/awards/earlypartner.avif",
    alt: "Retool",
    text: "Early Partner in Retool's Certified Network",
  },
  {
    key: "flutterflow-partner",
    src: "/awards/flutterflow.avif",
    alt: "FlutterFlow",
    text: "Early Partner in Flutterflow's Certified Network",
  },
  {
    key: "weweb-partner",
    src: "/awards/official-partner.avif",
    alt: "WeWeb",
    text: "Official Partner with WeWeb's Growing Ecosystem",
  },
  {
    key: "bubble-template-publisher",
    src: "/tools/bubble.svg",
    alt: "Bubble",
    text: "2nd biggest template publisher on the Bubble marketplace",
  },
] as const;

/** Row 1: 5×234px + 4×16px gap = 1234px */
const AWARDS_GRID_MAX = "max-w-[1234px]";

function AwardCard({ src, alt, text }: { src: string; alt: string; text: string }) {
  return (
    <article className="flex h-[234px] w-[234px] shrink-0 flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div className="flex min-h-0 flex-1 flex-col items-start gap-4">
        <div className="flex h-[80px] w-[80px] shrink-0 items-center justify-center rounded-[8px] bg-[#F9F9F9]">
          <img
            src={src}
            alt={alt}
            width={48}
            height={48}
            className="h-[48px] w-[48px] object-contain"
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="min-h-0 w-full flex-1 overflow-y-auto text-left text-[length:15px] font-normal leading-[29px] text-[color:#667085] [scrollbar-width:thin]">
          {text}
        </p>
      </div>
    </article>
  );
}

export function AwardsSection() {
  return (
    <section id="company" className="bg-white py-16">
      <Container className="flex flex-col gap-10 sm:gap-12 md:gap-16">
        <header className="mx-auto flex max-w-[768px] flex-col items-center gap-3 text-center sm:gap-4">
          <p className="text-[length:15px] font-semibold leading-6 text-chakor-muted sm:text-base">
            Industry Recognition
          </p>
          <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight text-chakor-text sm:text-4xl sm:leading-[44px] sm:tracking-[-0.72px]">
            Leading in Low-Code & AI Development
          </h2>
          <p className="text-pretty text-base font-normal leading-[26px] text-chakor-accent sm:text-lg sm:leading-[30px]">
            Trusted by the platforms we build on. Preferred by founders building with us.
          </p>
        </header>

        <div className={`mx-auto w-full ${AWARDS_GRID_MAX}`}>
          {/* &lt; lg: 234×234 cards, 16px gaps, centered in grid cells */}
          <ul className="grid list-none grid-cols-1 justify-items-center gap-4 p-0 sm:grid-cols-2 md:grid-cols-3 lg:hidden">
            {AWARD_ITEMS.map((card) => (
              <li key={card.key} className="flex justify-center">
                <AwardCard src={card.src} alt={card.alt} text={card.text} />
              </li>
            ))}
          </ul>

          {/* lg+: fixed 234×234 cards, 16px gap — flex rows avoid grid track shrink overlap */}
          <div className="hidden w-full flex-col items-center gap-4 lg:flex">
            <ul className="flex w-full list-none flex-wrap justify-center gap-4 p-0">
              {AWARD_ITEMS.slice(0, 5).map((card) => (
                <li key={card.key} className="shrink-0">
                  <AwardCard src={card.src} alt={card.alt} text={card.text} />
                </li>
              ))}
            </ul>
            <ul className="flex w-full list-none flex-wrap justify-center gap-4 p-0">
              {AWARD_ITEMS.slice(5, 9).map((card) => (
                <li key={card.key} className="shrink-0">
                  <AwardCard src={card.src} alt={card.alt} text={card.text} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
