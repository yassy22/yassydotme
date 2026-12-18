import Image from "next/image";
import type { IWork } from "../data/type";
import { NewYork } from "../fonts/newyork";

export default function UXStudy({ sections }: { sections: NonNullable<IWork["study"]> }) {
  return (
    <article data-nav="light" className={NewYork.variable + " mx-auto max-w-[1500px] px-6 lg:px-16"}>
      {sections.map((s, i) => (
        <section key={i} className="border-t border-black/15 py-12 md:py-20">
          <div className="grid gap-6 md:grid-cols-3">
            <p className="text-xs uppercase tracking-widest">{String(i+1).padStart(2,"0")} / {s.label}</p>
            <div className="md:col-span-2">
              <h2 className="font-newYork text-4xl leading-tight md:text-6xl">{s.title}</h2>
              <p className="mt-6 max-w-[62ch] text-base leading-7 text-black/75 md:text-lg">{s.body}</p>
              {s.quote && <blockquote className="mt-8 border-l border-current pl-5 text-xl italic">{s.quote}</blockquote>}
            </div>
          </div>
          {s.screens?.length ? (
            <div className="mt-10 grid gap-6 md:grid-flow-col md:auto-cols-fr">
              {s.screens.map(({ src, caption, position }) => (
                <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden bg-black/5">
                    <Image src={src} alt={caption} fill unoptimized className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]" style={{ objectPosition: position || "top" }} />
                  </div>
                  <span className="mt-3 flex justify-between gap-3 text-sm">{caption}<span>Full screen ↗</span></span>
                </a>
              ))}
            </div>
          ) : null}
        </section>
      ))}
    </article>
  );
}
