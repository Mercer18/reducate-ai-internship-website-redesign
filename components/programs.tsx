import { ArrowRight } from "lucide-react";
import { programGroups } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";

export function Programs() {
  return (
    <section id="programs" className="bg-ink py-20 text-pearl sm:py-24">
      <div className="section-shell">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Programs"
            title="Programs with enough breadth to explore and enough focus to matter."
            description="A curated view of the academic portfolio, organized to help students understand the path before they inspect every course detail."
            tone="dark"
          />

          <a
            href="#apply"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-5 text-sm font-semibold text-pearl transition hover:border-white/40 hover:bg-white/10"
          >
            View Admissions
            <ArrowRight className="size-4" />
          </a>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {programGroups.map((group) => (
            <article
              key={group.title}
              className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-white/25 hover:bg-white/10"
            >
              <h3 className="display-font text-2xl">{group.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-pearl/75">
                {group.programs.map((program) => (
                  <li key={program} className="flex items-center gap-3">
                    <span className="size-1.5 rounded-full bg-gold" />
                    {program}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
