import Image from "next/image";
import Icon from "@/components/Icons";
import { contacts, profile } from "@/lib/data";

const socials = contacts.filter((c) => c.label === "GitHub" || c.label === "LinkedIn");

export default function Hero() {
  return (
    <section id="home" className="mx-auto max-w-5xl px-6 py-14 sm:py-24">
      <div className="grid items-center gap-14 md:grid-cols-[1.5fr_1fr]">
        <div>
          <p className="inline-flex items-center gap-2 border-2 border-ink bg-pond px-3 py-1 text-sm font-medium">
            <span className="relative flex h-2.5 w-2.5" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-leaf opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-leaf" />
            </span>
            Open to opportunities
          </p>

          <p className="mt-8 font-display text-2xl font-medium text-leaf">Hi, I&rsquo;m</p>
          <h1 className="mt-2 font-display text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-7xl">
            {profile.name}.
          </h1>
          <p className="mt-6 inline-block bg-marigold px-3 py-1 font-display text-lg font-semibold">
            {profile.role}
          </p>
          <p className="mt-8 max-w-xl text-lg leading-relaxed">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="border-2 border-ink bg-marigold px-6 py-3 font-display font-semibold shadow-[4px_4px_0_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_var(--color-ink)]"
            >
              View My Projects
            </a>
            <a
              href={profile.resume}
              download
              className="border-2 border-ink bg-mist px-6 py-3 font-display font-semibold shadow-[4px_4px_0_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-pond hover:shadow-[6px_6px_0_0_var(--color-ink)]"
            >
              Download Resume
            </a>
          </div>

          <ul className="mt-8 flex gap-3">
            {socials.map(({ label, href, icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-11 w-11 items-center justify-center border-2 border-ink bg-pond transition-colors hover:bg-marigold"
                >
                  <Icon name={icon} size={22} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm -rotate-2 overflow-hidden border-2 border-ink bg-pond shadow-[8px_8px_0_0_var(--color-ink)]">
          <Image
            src="/shyam.jpg"
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="(min-width: 768px) 360px, 90vw"
            className="object-cover object-[50%_30%]"
          />
        </div>
      </div>
    </section>
  );
}
