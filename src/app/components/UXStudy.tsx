import Image from "next/image";
import type { IWork } from "../data/type";

import StudyNav from "./StudyNav";
import styles from "./Study.module.css";

export default function UXStudy({ sections, language }: {
  sections: NonNullable<IWork["study"]>;
  language?: IWork["language"];
}) {
  const nl = language === "nl";
  return (
    <article className={styles.study}>
      <StudyNav title={nl ? "Inhoud" : "Contents"} labels={sections.map(section => section.label)} />
      <div>
      {sections.map((s, i) => (
        <section key={i} id={`section-${i + 1}`} tabIndex={-1} className={styles.chapter}>

            <p className="mb-4 text-base font-medium">{String(i+1).padStart(2,"0")} / {s.label}</p>
            <div className="min-w-0">
              <h2 className="text-3xl font-medium tracking-[-0.055em] leading-[1.08] md:text-5xl lg:text-6xl">{s.title}</h2>
              <p className="mt-6 max-w-[62ch] text-base leading-7 text-black/75 md:text-lg">{s.body}</p>
              {s.note && <p className="mt-8 border-l border-current pl-5 text-xl">{s.note}</p>}
              {s.quote && <blockquote className="mt-8 border-l border-current pl-5 text-xl italic">{s.quote}</blockquote>}
            </div>
          {/* Study captures are private and available only in the local preview. */}
          {process.env.NODE_ENV === "development" && s.screens?.length ? (
            <div className="mt-10 grid gap-6 md:grid-flow-col md:auto-cols-fr">
              {s.screens.map(({ src, caption, position }) => (
                <a key={src} href={src} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative aspect-[3/2] overflow-hidden bg-black/5">
                    <Image src={src} alt={caption} fill unoptimized className="object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]" style={{ objectPosition: position || "top" }} />
                  </div>
                  <span className="mt-3 flex justify-between gap-3 text-sm">{caption}<span>{nl ? "Vergroten" : "Full screen"} ↗</span></span>
                </a>
              ))}
            </div>
          ) : null}
        </section>
      ))}
      </div>
    </article>
  );
}
