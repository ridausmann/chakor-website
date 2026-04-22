import Image from "next/image";
import Link from "next/link";
import { CALENDLY_BOOKING_URL } from "@/lib/calendly";
import { ArrowUpRight } from "./arrow-up-right";
import { Container } from "./container";
import { MobileNav } from "./mobile-nav";

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
      aria-hidden
    >
      <path
        d="M3 4.5L6 7.5L9 4.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const navMain = [
  { label: "Company", href: "", chevron: false },
  { label: "Services", href: "", chevron: false },
  { label: "Work", href: "", chevron: false },
  { label: "Products", href: "#products", chevron: true },
  { label: "Blog", href: "#blog", chevron: false },
  { label: "Contact", href: "", chevron: false },
] as const;

export function SiteHeader() {
  return (
    <header className="relative border-b border-transparent bg-white py-4">
      <Container className="relative flex h-14 items-center justify-between gap-3 sm:h-14">
        <Link
          href="/"
          className="relative h-[45px] w-[130px] shrink-0 sm:h-12"
        >
          <Image
            src="/logo.svg"
            alt="Chakor"
            fill
            className="object-contain object-left"
            priority
          />
        </Link>

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 lg:flex"
          aria-label="Primary"
        >
          <div className="flex items-center gap-2 h-[56px] rounded-full bg-[#EBEBEB] px-4 py-3 ">
            {navMain.map((item) => (
              <Link
                key={item.label}
                href={item.href || "#"}
                className="flex items-center gap-0.5 whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-regular leading-5 tracking-[-0.02em]  text-[#222222] transition-colors hover:bg-[#FFFFFF] hover:text-chakor-nav-strong"
              >
                {item.label}
                {item.chevron ? (
                  <ChevronDown className="ml-0.5 shrink-0" />
                ) : null}
              </Link>
            ))}
          </div>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <MobileNav />
          <Link
            href={CALENDLY_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex h-[52px] items-center justify-center gap-0 overflow-hidden rounded-full bg-chakor-brand px-4 text-sm leading-5 text-white shadow-sm transition-[background-color,gap,padding] duration-200 ease-out hover:gap-2 sm:px-5 sm:text-base"
          >
            Book a call
            <span className="inline-flex w-0 max-w-0 overflow-hidden opacity-0 transition-[max-width,width,opacity,margin] duration-200 ease-out group-hover:ml-0 group-hover:w-[14px] group-hover:max-w-[14px] group-hover:opacity-100">
              <ArrowUpRight className="shrink-0 text-white" />
            </span>
          </Link>
        </div>
      </Container>
    </header>
  );
}
