import { ArrowRight, Download } from "lucide-react";

export function CTA() {
  return (
    <section id="apply" className="px-4 pb-20 sm:px-6 sm:pb-24 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] bg-pine px-6 py-10 text-pearl sm:px-10 sm:py-12 lg:px-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase text-mint">
              Admissions
            </p>
            <h2 className="display-font mt-4 max-w-3xl text-3xl leading-tight sm:text-4xl">
              Start with curiosity. Leave with capability.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-pearl/75 sm:text-base">
              Explore programs, compare pathways, and take the next step toward a university
              experience designed for work that does not exist yet.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a
              href="mailto:admissions@jguniversity.edu?subject=Application%20Inquiry"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-pearl px-6 text-sm font-semibold text-ink transition hover:bg-white"
            >
              Apply Now
              <ArrowRight className="size-4" />
            </a>
            <a
              href="mailto:admissions@jguniversity.edu?subject=Brochure%20Request"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-6 text-sm font-semibold text-pearl transition hover:border-white/40 hover:bg-white/10"
            >
              Request Brochure
              <Download className="size-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
