import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { heroStats } from "@/data/site";

export function Hero() {
  return (
    <section className="relative isolate bg-hero-glow pt-28 sm:pt-32">
      <div className="section-shell grid min-h-[calc(100vh-5rem)] items-center gap-12 py-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-moss/15 bg-white/80 px-4 py-2 text-sm font-medium text-pine">
            <Sparkles className="size-4" />
            Future-ready university experience
          </div>

          <h1 className="display-font text-balance mt-6 break-words text-3xl leading-tight text-ink sm:text-5xl lg:text-6xl xl:text-7xl">
            Learn beyond books. Build beyond expectations.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-8 text-ink/70 sm:text-lg">
            A modern academic ecosystem built around applied learning, ambitious programs,
            and the confidence to move from classroom knowledge to real-world impact.
          </p>

          <div className="mt-8 flex max-w-full flex-col gap-3 sm:flex-row">
            <a
              href="#programs"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-semibold text-pearl transition hover:bg-pine"
            >
              Explore Programs
              <ArrowRight className="size-4" />
            </a>
            <a
              href="#campus"
              className="inline-flex h-12 items-center justify-center rounded-full border border-ink/15 bg-white/80 px-6 text-sm font-semibold text-ink transition hover:border-ink/30 hover:bg-white"
            >
              View Campus
            </a>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-3 gap-2 sm:gap-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="glass-panel rounded-3xl p-3 sm:p-4">
                <p className="display-font text-2xl text-ink sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-[10px] font-semibold uppercase text-ink/50 sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-h-[420px] sm:min-h-[560px]">
          <div className="absolute inset-0 rounded-[2rem] bg-pine" />
          <div className="absolute -left-3 top-8 h-28 w-28 rounded-full bg-gold/85 blur-2xl sm:-left-6 sm:h-40 sm:w-40" />
          <div className="absolute bottom-8 right-0 h-32 w-32 rounded-full bg-mint blur-2xl sm:h-48 sm:w-48" />
          <Image
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1400&q=80"
            alt="Students walking across a university campus"
            fill
            priority
            className="rounded-[2rem] object-cover object-center"
          />
          <div className="glass-panel absolute bottom-5 left-5 max-w-[220px] rounded-3xl p-4 motion-safe:animate-float sm:bottom-7 sm:left-7">
            <p className="text-sm font-semibold text-ink">Admissions open</p>
            <p className="mt-1 text-sm leading-6 text-ink/65">
              Undergraduate and postgraduate applications now available.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
