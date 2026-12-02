import Image from "next/image";
import type { Project } from "@/lib/data";

const buttonBase =
  "inline-block border-2 border-ink px-5 py-2 font-display font-semibold transition";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, description, tags, image, demo, github } = project;

  return (
    <article className="grid overflow-hidden border-2 border-ink bg-pond shadow-[8px_8px_0_0_var(--color-ink)] md:grid-cols-[1.25fr_1fr]">
      {/* Screenshot in a simple browser frame */}
      <div className="border-b-2 border-ink md:border-b-0 md:border-r-2">
        <div className="flex items-center gap-1.5 border-b-2 border-ink bg-mist px-3 py-2" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-ink/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-ink/30" />
        </div>
        <div className="relative aspect-[16/10] bg-mist">
          <Image
            src={image}
            alt={`Screenshot of the ${title} website`}
            fill
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="flex flex-col p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold sm:text-3xl">{title}</h3>
        <p className="mt-3 text-lg leading-relaxed">{description}</p>

        <ul className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li key={tag} className="bg-ink px-3 py-1 text-sm font-medium text-mist">
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-8">
          {demo ? (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className={`${buttonBase} bg-marigold hover:-translate-y-0.5 hover:bg-mist`}
            >
              Live Demo
            </a>
          ) : (
            <span
              aria-disabled="true"
              className={`${buttonBase} cursor-not-allowed border-dashed bg-transparent opacity-60`}
            >
              Live Demo soon
            </span>
          )}
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonBase} bg-mist hover:-translate-y-0.5 hover:bg-marigold`}
          >
            GitHub
          </a>
        </div>
      </div>
    </article>
  );
}
