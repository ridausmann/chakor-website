import { Container } from "./container";

const cells = Array.from({ length: 8 }, (_, i) => `Feature visual ${i + 1}`);

export function FeaturesGrid({ id }: { id?: string }) {
  return (
    <section id={id} className="bg-white py-12 sm:py-20">
      <Container>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cells.map((label) => (
            <div
              key={label}
              className="flex aspect-[4/3] items-center justify-center rounded-2xl border border-dashed border-chakor-muted/35 bg-chakor-surface text-center text-xs text-chakor-muted"
              role="img"
              aria-label={`PLACEHOLDER: ${label} from Figma — replace`}
            >
              {label}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
