import Image from "next/image";
import { campusHighlights, campusImages } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";

export function Campus() {
  return (
    <section id="campus" className="bg-white py-20 sm:py-24">
      <div className="section-shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Campus"
              title="A place built for attention, collaboration, and momentum."
              description="Students need more than classrooms. They need spaces that support focused work, peer energy, and a sense that their education is connected to a bigger future."
            />

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {campusHighlights.map((highlight) => (
                <li
                  key={highlight}
                  className="rounded-2xl border border-ink/10 bg-pearl px-4 py-4 text-sm font-medium text-ink"
                >
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
            <div className="relative min-h-[360px] overflow-hidden rounded-[2rem]">
              <Image
                src={campusImages[0].src}
                alt={campusImages[0].alt}
                fill
                loading="eager"
                className="object-cover"
              />
            </div>
            <div className="grid gap-4">
              {campusImages.slice(1).map((image) => (
                <div key={image.src} className="relative min-h-[172px] overflow-hidden rounded-[2rem]">
                  <Image src={image.src} alt={image.alt} fill loading="eager" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
