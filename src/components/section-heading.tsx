type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="reveal space-y-4">
      <p className="text-sm font-medium uppercase tracking-[0.32em] text-cyan-300/80">
        {eyebrow}
      </p>
      <div className="max-w-3xl space-y-4">
        <h2 className="text-4xl font-semibold text-white sm:text-5xl">
          {title}
        </h2>
        <p className="max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
          {description}
        </p>
      </div>
    </div>
  );
}
