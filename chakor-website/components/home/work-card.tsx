import Link from "next/link";

type WorkCardProps = {
  overlayTitle: string;
  overlaySubtitle: string;
  title: string;
  description: string;
  imageLabel: string;
};

export function WorkCard({
  overlayTitle,
  overlaySubtitle,
  title,
  description,
  imageLabel,
}: WorkCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white shadow-sm">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-800">
        <div
          className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-neutral-700 to-neutral-900 text-center text-xs text-white/50"
          role="img"
          aria-label={`PLACEHOLDER: ${imageLabel} — replace with Figma export`}
        >
          {imageLabel}
        </div>
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16">
          <p className="text-[32px] font-semibold leading-tight tracking-[-0.64px] text-white">
            {overlayTitle}
          </p>
          <p className="mt-1 text-base text-white/90">{overlaySubtitle}</p>
        </div>
      </div>
      <div className="flex flex-col gap-4 p-6">
        <h3 className="text-xl font-semibold leading-[25px] text-chakor-text">
          {title}
        </h3>
        <p className="text-sm leading-[22px] tracking-[0.28px] text-chakor-text">
          {description}
        </p>
        <Link
          href="#portfolio"
          className="inline-flex w-fit items-center justify-center rounded-lg bg-chakor-brand px-5 py-3 text-base font-semibold leading-5 text-white transition hover:opacity-90"
        >
          View Details
        </Link>
      </div>
    </article>
  );
}
