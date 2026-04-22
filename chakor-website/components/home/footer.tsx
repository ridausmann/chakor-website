import Image from "next/image";
import Link from "next/link";
import { CALENDLY_BOOKING_URL } from "@/lib/calendly";
import { Container } from "./container";

type FooterLink = { label: string; href: string; external?: boolean };

type NavGroup = { heading: string; links: readonly FooterLink[] };

/** Row 1 — same baseline; row 2 aligns under row 1 (Information under Company, etc.). */
const FOOTER_NAV_ROW1: readonly NavGroup[] = [
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Team", href: "#" },
      { label: "Work", href: "#portfolio" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Web", href: "#" },
      { label: "Mobile", href: "#" },
      { label: "UI / UX", href: "#" },
    ],
  },
  {
    heading: "Products",
    links: [
      { label: "Templates", href: "#products" },
      { label: "Plugins", href: "#products" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy Policy", href: "#" },
      { label: "Terms of Use", href: "#" },
    ],
  },
];

const FOOTER_NAV_ROW2: readonly (NavGroup | null)[] = [
  {
    heading: "Information",
    links: [
      { label: "Process", href: "#" },
      { label: "Engagement Models", href: "#services" },
      { label: "FAQ", href: "#" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Blog", href: "#blog" },
      { label: "Tutorial Videos", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    heading: "Connect",
    links: [
      { label: "Contact", href: "#contact" },
      { label: "Locations", href: "#footer-locations" },
      { label: "Talk to us", href: CALENDLY_BOOKING_URL, external: true },
    ],
  },
  null,
];

type Office = { country: string; address: string; phone: string; phoneHref: string };

/** Row 1: US, UK, Spain — row 2: Pakistan, UAE (layout per design). */
const LOCATIONS_ROW1: Office[] = [
  {
    country: "United States",
    address: "200 S 1st St, Ann Arbor, MI 48104, United States",
    phone: "+1 302 207 5077",
    phoneHref: "tel:+13022075077",
  },
  {
    country: "United Kingdom",
    address: "140 Borough High St, London SE1 1LB, United Kingdom",
    phone: "(+44 7440 744468)",
    phoneHref: "tel:+447440744468",
  },
  {
    country: "Spain",
    address: "Carrer de Ramon Turró, 169, A, Sant Martí, 08005 Barcelona, Spain",
    phone: "+34 618 419 681",
    phoneHref: "tel:+34618419681",
  },
];

const LOCATIONS_ROW2: Office[] = [
  {
    country: "Pakistan",
    address: "48-A, XX, DHA Phase 3, Lahore, Pakistan",
    phone: "+92 33 242567 00",
    phoneHref: "tel:+923324256700",
  },
  {
    country: "UAE",
    address: "Building A1, Dubai Digital Park, DSO, Dubai, UAE",
    phone: "+1 302 207 5077",
    phoneHref: "tel:+13022075077",
  },
];

/** Uploaded assets in `/public`; Instagram filename contains a space (URL-encoded). */
const SOCIAL_LINKS = [
  {
    label: "Instagram",
    href: "#",
    src: "/6837a7d49595cf797817a885_instagram-logo-fill-svgrepo-com%201.svg",
  },
  { label: "Facebook", href: "#", src: "/6837a84f66615a6d9dfcb8eb_Facebook.svg" },
  { label: "X", href: "#", src: "/68b43abdca27902565fc9ad2_x logo-p-500.webp" },
  { label: "LinkedIn", href: "#", src: "/6837a82d3548c370fb511a4e_Linkedin.svg" },
  { label: "YouTube", href: "#", src: "/687cfe737e1ac20916bddcd0_youtube-168-svgrepo-com.svg" },
] as const;

function OfficeBlock({
  office,
  variant = "compact",
}: {
  office: Office;
  /** Row 2 (PK / UAE): wider column cap per layout. */
  variant?: "compact" | "wide";
}) {
  const widthClass =
    variant === "wide"
      ? "max-w-[275px] min-w-0"
      : "max-w-[210px] min-w-0 sm:w-[210px]";
  return (
    <div className={`w-full ${widthClass}`}>
      <div className="flex flex-col gap-[12px]">
        <p className="text-[length:20px] font-semibold leading-tight text-white">{office.country}</p>
        <p className="text-[length:16px] font-normal leading-relaxed text-[#f0f0f0]">{office.address}</p>
        <a
          href={office.phoneHref}
          className="w-fit text-[length:16px] font-normal leading-relaxed text-[#f0f0f0] transition-colors hover:text-white"
        >
          {office.phone}
        </a>
      </div>
    </div>
  );
}

function FooterNavGroup({ group }: { group: NavGroup }) {
  return (
    <div className="w-full max-w-[210px] shrink-0 sm:w-[210px]">
      <p className="mb-2 text-[length:16px] font-normal leading-tight text-white">{group.heading}</p>
      <ul className="flex flex-col gap-1">
        {group.links.map((link) => (
          <li key={link.label}>
            <FooterLinkItem link={link} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterLinkItem({ link }: { link: FooterLink }) {
  const className =
    "text-[length:14px] leading-snug text-[#d7dbe580] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/40";

  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
      </a>
    );
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  );
}

export function SiteFooter() {
  return (
    <footer className="pb-[32px] pt-10 sm:pt-16">
      <Container>
        <div className="overflow-hidden rounded-[28px] bg-[#333333] px-[32px] py-[48px]">
          {/* Top: Chakor column (max 250) + 32px gap + nav columns (210 max each, no gap between) */}
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:gap-0">
            <div className="w-full max-w-[250px] shrink-0 lg:mr-[32px]">
              <Link href="/" className="inline-block h-[48px] w-[136px] shrink-0">
                <Image
                  src="/chakor.svg"
                  alt="Chakor"
                  width={136}
                  height={48}
                  className="h-[48px] w-[136px] object-contain object-left"
                />
              </Link>
              <p className="mt-[24px] text-[length:16px] font-normal leading-relaxed text-[#c7c7c7]">
                Make your complicated finance more simple.
              </p>
            </div>

            <nav
              className="flex min-w-0 flex-1 flex-col gap-10"
              aria-label="Footer"
            >
              <div className="flex flex-wrap gap-x-0 gap-y-10">
                {FOOTER_NAV_ROW1.map((group) => (
                  <FooterNavGroup key={group.heading} group={group} />
                ))}
              </div>
              <div className="flex flex-wrap gap-x-0 gap-y-10">
                {FOOTER_NAV_ROW2.map((group) =>
                  group ? (
                    <FooterNavGroup key={group.heading} group={group} />
                  ) : (
                    <div
                      key="nav-row2-spacer"
                      className="hidden w-full max-w-[210px] shrink-0 sm:block sm:w-[210px]"
                      aria-hidden
                    />
                  ),
                )}
              </div>
            </nav>
          </div>

          <div className="-mx-[32px] my-8 h-px bg-[#ffffff] sm:my-8" aria-hidden />

          {/* Bottom: locations — CTA column + 32px + address rows (row1: US, UK, ES — row2: PK, AE) */}
          <div
            id="footer-locations"
            className="flex scroll-mt-24 flex-col gap-10 lg:flex-row lg:items-start lg:gap-0"
          >
            <div className="flex w-full max-w-[250px] shrink-0 flex-col gap-[24px] lg:mr-[32px]">
              <div className="h-[97px] w-[96px] shrink-0">
                <Image
                  src="/chakor-small.svg"
                  alt=""
                  width={96}
                  height={97}
                  className="h-[97px] w-[96px] object-contain"
                  aria-hidden
                />
              </div>
              <div className="flex flex-col gap-[8px]">
                <p className="text-[length:16px] font-medium leading-normal text-[#c7c7c7]">Our locations</p>
                <p className="text-[length:28px] font-normal leading-tight tracking-tight text-white">
                  Visit our offices
                </p>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col gap-10">
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-x-0">
                {LOCATIONS_ROW1.map((office) => (
                  <OfficeBlock key={office.country} office={office}  variant="wide"/>
                ))}
              </div>
              <div className="grid grid-cols-1 gap-10 sm:grid-cols-3 sm:gap-x-0">
                {LOCATIONS_ROW2.map((office) => (
                  <OfficeBlock key={office.country} office={office} variant="wide" />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bar below dark card */}
        <div className="mt-[32px] flex flex-col items-center justify-between gap-6 sm:flex-row">
          <p className="text-center text-sm text-[#333333] sm:text-left">© 2026 Chakor LLC. All right reserved.</p>
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#ECECEC] transition-colors hover:bg-[#E2E2E2]"
                >
                  <Image
                    src={s.src}
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                    unoptimized
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
