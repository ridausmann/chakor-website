type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  descriptionClassName?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  eyebrowClassName = "text-chakor-muted",
  titleClassName = "text-chakor-text",
  descriptionClassName = "text-lg font-normal leading-[30px] text-chakor-accent sm:text-xl",
}: Props) {
  return (
    <div className="mx-auto flex w-full max-w-[820px] flex-col items-center gap-3 text-center sm:gap-3">
      <p
        className={`text-base font-semibold leading-6 sm:text-base ${eyebrowClassName}`}
      >
        {eyebrow}
      </p>
      <h2
        className={`text-3xl font-semibold leading-[44px] tracking-[-0.72px] sm:text-4xl ${titleClassName}`}
      >
        {title}
      </h2>
      {description ? <p className={descriptionClassName}>{description}</p> : null}
    </div>
  );
}
