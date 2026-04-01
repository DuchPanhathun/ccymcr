interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** left = start-aligned block. middle = centered block, text centered. right = centered block, text right-aligned inside. */
  align?: "left" | "right" | "middle";
}

export default function SectionHeading({ eyebrow, title, subtitle, align = "right" }: SectionHeadingProps) {
  const containerClass =
    align === "left"
      ? "mb-12 flex w-full max-w-4xl flex-col items-start text-left"
      : align === "middle"
        ? "mb-12 mx-auto flex w-full max-w-3xl flex-col items-center text-center"
        : "mb-12 mx-auto flex max-w-3xl flex-col items-end text-right";

  const accentClass =
    align === "left"
      ? "self-start"
      : align === "middle"
        ? "mx-auto"
        : "self-end";

  return (
    <div className={containerClass}>
      {eyebrow && (
        <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">{title}</h2>
      <div className={`mb-6 h-1 w-20 rounded-full bg-primary ${accentClass}`} />
      {subtitle && <p className="text-lg text-gray-600 leading-relaxed">{subtitle}</p>}
    </div>
  );
}
