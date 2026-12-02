"use client";

import { useEffect, useState } from "react";
import { navLinks, profile } from "@/lib/data";

export default function Navbar() {
  const [active, setActive] = useState("#home");

  // Highlight the link of the section currently in view
  useEffect(() => {
    const sections = navLinks
      .map(({ href }) => document.querySelector(href))
      .filter((el): el is Element => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-10 border-b-2 border-ink bg-mist">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-2 px-6 py-3 sm:py-4"
      >
        <a href="#home" className="font-display text-lg font-bold tracking-tight">
          {profile.name}
        </a>
        <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm font-medium sm:gap-x-6">
          {navLinks.map(({ href, label }) => {
            const isActive = active === href;
            return (
              <li key={href}>
                <a
                  href={href}
                  aria-current={isActive ? "true" : undefined}
                  className={`border-b-4 pb-1 transition-colors ${
                    isActive ? "border-marigold" : "border-transparent hover:border-leaf"
                  }`}
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
