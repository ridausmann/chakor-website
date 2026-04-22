import { Container } from "./container";

export function SectionDivider() {
  return (
    <div className="bg-white">
      <Container>
        <div className="h-px w-full bg-neutral-200" />
      </Container>
    </div>
  );
}
