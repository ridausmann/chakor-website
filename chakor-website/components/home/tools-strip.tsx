import { Container } from "./container";

const tools = [
  { label: "Bubble", src: "/tools/bubble.svg", alt: "Bubble" },
  { label: "Framer", src: "/tools/framer.avif", alt: "Framer" },
  { label: "Xano", src: "/tools/xano.svg", alt: "Xano" },
  { label: "Lovable", src: "/tools/lovable.avif", alt: "Lovable" },
  { label: "Airtable", src: "/tools/airtable.svg", alt: "Airtable" },
  { label: "Figma", src: "/tools/figma.avif", alt: "Figma" },
] as const;

export function ToolsStrip() {
  return (
    <section className="bg-white py-16">
      <Container className="flex flex-col items-center gap-8">
        <p className="text-center text-base font-semibold leading-6 text-chakor-muted">
          Tools we use
        </p>
        <ul className="flex list-none flex-row flex-wrap items-center justify-center gap-6 sm:flex-nowrap lg:gap-8">
          {tools.map((tool) => (
            <li key={tool.label}>
              <div className="flex h-[80px] w-[80px] items-center justify-center rounded-[8px] bg-[#F9F9F9] ">
                <img
                  src={tool.src}
                  alt={tool.alt}
                  width={48}
                  height={48}
                  className="h-10 w-10 object-contain sm:h-11 sm:w-11 md:h-12 md:w-12"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
