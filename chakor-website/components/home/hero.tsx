import Link from "next/link";
import { CALENDLY_BOOKING_URL } from "@/lib/calendly";
import { ArrowUpRight } from "./arrow-up-right";
import { Container } from "./container";

export function HeroSection() {
  return (
    <section className="bg-white pt-5 sm:pt-5">
      <Container>
        <div className="relative overflow-hidden rounded-2xl bg-chakor-surface px-6 py-16 sm:rounded-3xl sm:px-10 sm:py-20 md:py-24 lg:py-28">
          <img
            src="/LeftBG.svg"
            alt=""
            className="pointer-events-none absolute bottom-0 left-0 h-auto max-h-[min(45vh,380px)] w-auto max-w-[min(58%,400px)] select-none sm:max-h-[min(50vh,420px)] sm:max-w-[min(58%,480px)]"
            width={312}
            height={292}
            decoding="async"
            aria-hidden
          />
          <img
            src="/RightBg.svg"
            alt=""
            className="pointer-events-none absolute bottom-0 right-0 h-auto max-h-[min(45vh,380px)] w-auto max-w-[min(58%,400px)] select-none sm:max-h-[min(50vh,420px)] sm:max-w-[min(58%,480px)]"
            width={292}
            height={293}
            decoding="async"
            aria-hidden
          />

          <div className="relative z-[1] mx-auto flex flex-col items-center gap-4 text-center sm:gap-4">
            <h1 className="text-balance text-[clamp(2rem,5.5vw,3.875rem)] font-bold tracking-tight text-chakor-text">
            Fast, Scalable Product Development
            </h1>
            <p className="text-pretty text-[16px] font-normal leading-[30px] text-chakor-text">
            We use low-code and AI to build scalable applications, in a fraction of the time and cost.
            </p>
            <Link
              href={CALENDLY_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[44px] items-center justify-center gap-0 overflow-hidden rounded-full bg-chakor-brand px-5 text-sm font-semibold leading-5 text-white shadow-sm transition-[background-color,gap,padding] duration-200 ease-out hover:gap-2 hover:bg-[#2D2D2D] sm:px-5 sm:text-base"
            >
              Discuss the Project
              <span className="inline-flex w-0 max-w-0 overflow-hidden opacity-0 transition-[max-width,width,opacity,margin] duration-200 ease-out group-hover:ml-0 group-hover:w-[14px] group-hover:max-w-[14px] group-hover:opacity-100">
                <ArrowUpRight className="shrink-0 text-white" />
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
