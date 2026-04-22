
import { Container } from "./container";
import { SectionHeading } from "./section-heading";
import { CalendlyInlineWidget } from "./calendly-inline-widget";

function ClockIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 7v5l3 2"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function VideoIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden
    >
      <rect
        x="3"
        y="6"
        width="11"
        height="12"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M14 10l5-2.5v9L14 14v-4Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ScheduleSection() {
  return (
    <section id="contact" className="bg-chakor-surface py-16 sm:py-20 md:py-20">
      <Container className="flex flex-col items-center gap-3">
        <SectionHeading
          eyebrow="Book a Call"
          eyebrowClassName="text-[#667085]"
          title="Let’s Talk About Your Product"
          titleClassName="text-[#101828]"
          description="We’ve helped 150+ founders turn ideas into fast, scalable products — let’s see how we can help you next."
        />

        <CalendlyInlineWidget />
      </Container>
    </section>
  );
}
