import { Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { navItems } from "@/data/site";

const socials = [
  { label: "Instagram", icon: Instagram },
  { label: "LinkedIn", icon: Linkedin },
  { label: "YouTube", icon: Youtube },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-pearl py-10">
      <div className="section-shell grid gap-10 md:grid-cols-[1.1fr_0.9fr_0.9fr]">
        <div>
          <a href="#" className="flex items-center gap-3" aria-label="JG University home">
            <span className="display-font flex size-11 items-center justify-center rounded-full bg-ink text-xl text-pearl">
              JG
            </span>
            <span className="display-font text-xl text-ink">University</span>
          </a>
          <p className="mt-4 max-w-sm text-sm leading-7 text-ink/65">
            A future-focused university experience built around applied learning, academic depth,
            and stronger student outcomes.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase text-ink/55">Explore</h3>
          <div className="mt-4 grid gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-ink/70 transition hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase text-ink/55">Contact</h3>
          <div className="mt-4 grid gap-3 text-sm text-ink/70">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0" />
              Ahmedabad, Gujarat
            </p>
            <p className="flex items-center gap-3">
              <Phone className="size-4 shrink-0" />
              +91 98765 43210
            </p>
            <p className="flex items-center gap-3">
              <Mail className="size-4 shrink-0" />
              admissions@jguniversity.edu
            </p>
          </div>

          <div className="mt-5 flex gap-2">
            {socials.map(({ label, icon: Icon }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="inline-flex size-10 items-center justify-center rounded-full border border-ink/10 text-ink transition hover:border-ink/30 hover:bg-white"
              >
                <Icon className="size-4" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="section-shell mt-10 border-t border-ink/10 pt-5 text-sm text-ink/50">
        (c) {new Date().getFullYear()} JG University. All rights reserved.
      </div>
    </footer>
  );
}
