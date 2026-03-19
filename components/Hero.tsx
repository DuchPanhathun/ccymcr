import Link from "next/link";

interface HeroProps {
  title: string;
  subtitle: string;
  primaryCTA?: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
  backgroundImage?: string;
  variant?: "default" | "centered" | "split";
}

export default function Hero({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  backgroundImage,
  variant = "default",
}: HeroProps) {
  if (variant === "centered") {
    return (
      <section
        className="relative bg-gradient-to-br from-primary/10 to-secondary-green/10 overflow-hidden"
        style={
          backgroundImage
            ? {
                backgroundImage: `linear-gradient(rgba(15, 161, 76, 0.85), rgba(2, 129, 33, 0.85)), url(${backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }
            : {}
        }
      >
        <div className="mx-auto max-w-7xl px-6 py-24 md:py-32 text-center">
          <h1
            className={`text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 ${
              backgroundImage ? "text-white" : "text-gray-900"
            }`}
          >
            {title}
          </h1>
          <p
            className={`text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed ${
              backgroundImage ? "text-white/95" : "text-gray-600"
            }`}
          >
            {subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            {primaryCTA && (
              <Link
                href={primaryCTA.href}
                className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary-blue"
              >
                {primaryCTA.text}
              </Link>
            )}
            {secondaryCTA && (
              <Link
                href={secondaryCTA.href}
                className={`inline-block px-8 py-3.5 rounded-lg border-2 font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue ${
                  backgroundImage
                    ? "border-white text-white hover:bg-white hover:text-primary"
                    : "border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white"
                }`}
              >
                {secondaryCTA.text}
              </Link>
            )}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 max-w-xl">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight">
            {title}
          </h1>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">{subtitle}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            {primaryCTA && (
              <Link
                href={primaryCTA.href}
                className="inline-block px-8 py-3.5 rounded-lg bg-primary text-white font-semibold shadow-lg hover:bg-[#0d8a40] transition-all hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-secondary-blue text-center"
              >
                {primaryCTA.text}
              </Link>
            )}
            {secondaryCTA && (
              <Link
                href={secondaryCTA.href}
                className="inline-block px-8 py-3.5 rounded-lg border-2 border-gray-900 text-gray-900 font-semibold hover:bg-gray-900 hover:text-white transition-all focus:outline-none focus:ring-2 focus:ring-secondary-blue text-center"
              >
                {secondaryCTA.text}
              </Link>
            )}
          </div>
        </div>
        <div className="flex-1">
          <div
            className="w-full aspect-[4/3] rounded-2xl bg-gradient-to-br from-primary/20 to-secondary-green/20 shadow-2xl"
            style={
              backgroundImage
                ? { backgroundImage: `url(${backgroundImage})`, backgroundSize: "cover", backgroundPosition: "center" }
                : {}
            }
          />
        </div>
      </div>
    </section>
  );
}
