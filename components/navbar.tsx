"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/data/site";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/60 bg-pearl/85 backdrop-blur">
      <div className="section-shell flex h-20 items-center justify-between">
        <a href="#" className="flex items-center gap-3" aria-label="JG University home">
          <span className="display-font flex size-11 items-center justify-center rounded-full bg-ink text-xl text-pearl">
            JG
          </span>
          <span className="display-font text-xl text-ink">University</span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink/70 transition hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#apply"
            className="inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-semibold text-pearl transition hover:bg-pine"
          >
            Apply Now
          </a>
        </div>

        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-full border border-ink/10 text-ink lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-ink/10 bg-pearl px-4 py-4 lg:hidden" aria-label="Mobile navigation">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-2xl px-4 py-3 text-sm font-medium text-ink transition hover:bg-white"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#apply"
              className="mt-2 inline-flex h-12 items-center justify-center rounded-2xl bg-ink px-5 text-sm font-semibold text-pearl"
              onClick={() => setOpen(false)}
            >
              Apply Now
            </a>
          </div>
        </nav>
      ) : null}
    </header>
  );
}

