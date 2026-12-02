import Icon from "@/components/Icons";
import { contacts, profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="border-t-2 border-ink">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <h2 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
          Contact Me
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">
          I&rsquo;m open to new opportunities and happy to collaborate on interesting projects.
          Write to me at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="font-semibold underline decoration-marigold decoration-4 underline-offset-4 hover:decoration-leaf"
          >
            {profile.email}
          </a>{" "}
          or find me on any of these.
        </p>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2">
          {contacts.map(({ label, href, icon }) => (
            <li key={label}>
              <a
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="flex items-center gap-4 border-2 border-ink bg-pond px-6 py-5 font-display text-xl font-semibold shadow-[6px_6px_0_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-marigold"
              >
                <Icon name={icon} />
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
