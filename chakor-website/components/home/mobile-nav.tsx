"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Company", href: "#company" },
  { label: "Blog", href: "#blog" },
  { label: "Our Work", href: "#portfolio" },
  { label: "Products", href: "#products" },
  { label: "Our Services", href: "#services" },
] as const;

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg border border-black/10 bg-white"
        aria-expanded={open}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="block h-0.5 w-5 bg-chakor-text" />
        <span className="block h-0.5 w-5 bg-chakor-text" />
        <span className="block h-0.5 w-5 bg-chakor-text" />
      </button>
      {open ? (
        <div className="absolute left-0 right-0 top-full z-50 border-b border-black/5 bg-white px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-chakor-nav-strong"
                onClick={() => setOpen(false)}
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </div>
  );
}
