import Link from "next/link";
import { CALENDLY_BOOKING_URL } from "@/lib/calendly";
import { ArrowUpRight } from "./arrow-up-right";
import { Container } from "./container";

export function ConsultationCta() {
  return (
    <section className="bg-white py-16">
      <Container>
        <div className="relative flex h-[480px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-[#333333] px-6 text-center sm:rounded-3xl sm:px-10">
          <img
            src="/consultation/diamonds-bottom-left.svg"
            alt=""
            width={320}
            height={200}
            className="pointer-events-none absolute bottom-0 left-0 h-auto max-h-[min(45vh,380px)] w-auto max-w-[min(58%,400px)] select-none sm:max-h-[min(50vh,420px)] sm:max-w-[min(58%,480px)]"
            loading="lazy"
            decoding="async"
            aria-hidden
          />
          <img
            src="/consultation/diamonds-bottom-right.svg"
            alt=""
            width={320}
            height={200}
            className="pointer-events-none absolute bottom-0 right-0 h-auto max-h-[min(45vh,380px)] w-auto max-w-[min(58%,400px)] select-none sm:max-h-[min(50vh,420px)] sm:max-w-[min(58%,480px)]"
            loading="lazy"
            decoding="async"
            aria-hidden
          />

          <div className="relative z-[1] mx-auto flex flex-col items-center gap-4 text-center">
            <h2 className="text-balance text-[clamp(1.875rem,5.5vw,62px)] font-bold leading-[88px] tracking-tight text-white">
            Ready to Build Something Great?
            </h2>
            <p className="text-pretty text-[length:16px] font-normal leading-[30px] text-white/90">
            Let’s bring your idea to life with a clean, scalable product, delivered faster than traditional dev teams.
            </p>
            <Link
              href={CALENDLY_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-[52px] items-center justify-center gap-0 overflow-hidden rounded-full bg-chakor-brand px-4 text-sm font-semibold leading-5 text-white shadow-sm transition-[background-color,color,gap,padding] duration-200 ease-out hover:gap-2 hover:bg-white hover:px-5 hover:text-black sm:px-6 sm:text-base sm:hover:px-7"
            >
              Book a Call
              <span className="inline-flex w-0 max-w-0 overflow-hidden opacity-0 transition-[max-width,width,opacity,margin] duration-200 ease-out group-hover:ml-0 group-hover:w-[14px] group-hover:max-w-[14px] group-hover:opacity-100">
                <ArrowUpRight className="shrink-0 text-inherit" />
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
