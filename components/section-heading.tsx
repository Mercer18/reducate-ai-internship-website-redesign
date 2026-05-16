type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "mx-auto text-center" : "max-w-3xl text-left";
  const eyebrowColor = tone === "dark" ? "text-mint" : "text-moss";
  const titleColor = tone === "dark" ? "text-pearl" : "text-ink";
  const descriptionColor = tone === "dark" ? "text-pearl/70" : "text-ink/70";

  return (
    <div className={alignment}>
      <p className={`eyebrow ${eyebrowColor}`}>{eyebrow}</p>
      <h2 className={`display-font mt-4 text-3xl leading-tight sm:text-4xl lg:text-5xl ${titleColor}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base leading-8 sm:text-lg ${descriptionColor}`}>{description}</p>
      ) : null}
    </div>
  );
}
