import TechIcon from "@/components/TechIcon";
import { skillGroups } from "@/lib/data";

export default function Skills() {
  return (
    <section id="skills" className="border-t-2 border-ink">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <h2 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
          My Skills
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="border-b-2 border-ink pb-2 font-display text-xl font-bold text-leaf">
                {group.title}
              </h3>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {group.items.map((skill) => (
                  <li
                    key={skill}
                    className="flex items-center gap-3 border-2 border-ink bg-pond px-3 py-3 font-display font-semibold shadow-[3px_3px_0_0_var(--color-ink)] transition hover:-translate-y-0.5 hover:bg-marigold"
                  >
                    <TechIcon name={skill} />
                    <span className="leading-tight">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
