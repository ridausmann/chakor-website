import { CALENDLY_BOOKING_URL } from "@/lib/calendly";
import { ArrowUpRight } from "./arrow-up-right";
import { Container } from "./container";
import { SectionHeading } from "./section-heading";

const models = [
  {
    title: "Fixed Scope. Fixed Price.",
    description:
      "We handle everything — from scope to delivery, with clear budget and timeline.",
    bullets: [
      "✔️ Defined features, timeline, and cost",
      "✔️ Best for small to mid-sized builds with clear scope",
    ],
    cta: "Get a Quote",
    imageSrc: "/engagement/dollar-circle.svg",
    imageAlt: "Fixed price",
  },
  {
    title: "Flexible Scope. Dedicated Team.",
    description: "You lead the roadmap — we work as your embedded product team.",
    bullets: ["‍✔️ Evolving scope, long-term flexibility", "✔️ Ideal for growing products or shifting priorities"],
    cta: "Explore Setup",
    imageSrc: "/engagement/profile-2user.svg",
    imageAlt: "Dedicated team",
  },
] as const;

const bodyTextClass =
  "text-[length:15px] font-normal leading-snug text-[color:#333333] sm:text-[length:16px]";

export function EngagementSection() {
  return (
    <section id="services" className="bg-[#F4F4F4] py-20 sm:py-20 md:py-20">
      <Container className="flex flex-col gap-16 sm:gap-12 md:gap-16">
        <SectionHeading
          eyebrow="Engagement Models"
          title="Two Ways to Work With Us"
          description="From fixed-scope builds to flexible team setups — choose the model that suits your goals and level of involvement."
        />

        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-2">
          {models.map((m) => (
            <article
              key={m.title}
              className="flex max-h-[400px] flex-col justify-between gap-8 overflow-y-auto rounded-3xl bg-white p-6 shadow-[0_1px_3px_rgba(16,24,40,0.08)] sm:p-8 md:p-8"
            >
              <div>
                <img
                  src={m.imageSrc}
                  alt={m.imageAlt}
                  width={40}
                  height={40}
                  className="h-10 w-10 shrink-0 object-contain"
                  loading="lazy"
                  decoding="async"
                />
                <h3 className="mt-6 text-[length:22px] font-semibold leading-tight tracking-tight text-[color:#1D2939] sm:text-[length:24px] md:text-[length:28px]">
                  {m.title}
                </h3>
                {/* 8px below title (Tailwind gap-2 / mt-2) */}
                <p className={`mt-2 ${bodyTextClass}`}>{m.description}</p>
                {/* Same typography as description; reads as one block */}
                <ul className="mt-0 list-none p-0">
                  {m.bullets.map((line) => (
                    <li key={line} className={bodyTextClass}>
                      {line}
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={CALENDLY_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-4 inline-flex w-fit shrink-0 items-center justify-center gap-0 overflow-hidden rounded-full bg-[#E31B54] px-4 py-2.5 text-left text-[length:15px] font-semibold leading-5 text-white shadow-sm transition-[background-color,gap,padding] duration-200 ease-out hover:gap-2 hover:bg-[#2D2D2D] hover:px-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-chakor-brand sm:px-6 sm:text-[length:16px] sm:hover:px-7 md:mt-6 md:py-3"
              >
                {m.cta}
                <span className="inline-flex w-0 max-w-0 overflow-hidden opacity-0 transition-[max-width,width,opacity,margin] duration-200 ease-out group-hover:ml-0 group-hover:w-[14px] group-hover:max-w-[14px] group-hover:opacity-100">
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white" />
                </span>
              </a>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
