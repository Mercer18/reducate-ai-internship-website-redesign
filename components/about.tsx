import { values } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <SectionHeading
            eyebrow="About"
            title="A university designed for the way students actually grow."
            description="The strongest institutions do more than award degrees. They create judgment, technical depth, confidence, and enough exposure for students to make good decisions after graduation."
          />

          <div className="grid gap-4 sm:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl border border-ink/10 bg-white p-5 transition hover:-translate-y-1 hover:border-moss/30 hover:shadow-soft"
              >
                <h3 className="text-lg font-semibold text-ink">{value.title}</h3>
                <p className="mt-4 text-sm leading-7 text-ink/65">{value.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

