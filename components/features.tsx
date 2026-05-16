import { BriefcaseBusiness, FlaskConical, GraduationCap, Network } from "lucide-react";
import { features } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";

const icons = [Network, FlaskConical, GraduationCap, BriefcaseBusiness];

export function Features() {
  return (
    <section id="why-us" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Why JG"
          title="The difference is not one feature. It is how the whole system compounds."
          description="Every part of the experience is designed to make students more capable: broader thinking, stronger practice, better judgment, and more relevant mentorship."
          align="center"
        />

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = icons[index];

            return (
              <article
                key={feature.title}
                className="rounded-3xl border border-ink/10 bg-white p-5 transition hover:-translate-y-1 hover:border-moss/30 hover:shadow-soft"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-mint text-pine">
                  <Icon className="size-5" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-ink/65">{feature.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
