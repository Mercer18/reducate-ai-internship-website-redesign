import { Quote } from "lucide-react";
import { testimonials } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Student Voices"
          title="The strongest signal is what students say after the work gets real."
          align="center"
        />

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="rounded-3xl border border-ink/10 bg-white p-6">
              <Quote className="size-6 text-gold" />
              <p className="mt-5 text-base leading-8 text-ink/75">{testimonial.quote}</p>
              <div className="mt-6">
                <p className="font-semibold text-ink">{testimonial.name}</p>
                <p className="text-sm text-ink/55">{testimonial.program}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

