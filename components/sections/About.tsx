import { aboutItems } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="border-t-2 border-ink">
      <div className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <h2 className="font-display text-5xl font-extrabold tracking-tight sm:text-6xl">
          About Me
        </h2>

        <div className="mt-12 grid gap-x-12 gap-y-8 md:grid-cols-2">
          {aboutItems.map((item) => (
            <div key={item.label} className="border-l-4 border-marigold pl-5">
              <h3 className="font-display text-xl font-bold text-leaf">{item.label}</h3>
              <p className="mt-2 text-lg leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
