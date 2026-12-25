"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { geist } from "../../fonts/landing";
import works from "../../api/works/works";
import ProjectSketch from "./ProjectSketch";
import styles from "./ScrollWorks.module.css";

const projects = works.filter(work => !work.hidden);
const title = (work: typeof projects[number]) => work.slug === "Muij" ? "Muji" : work.title;

export default function ScrollWorks() {
  const [active, setActive] = useState(projects[0]);

  return (
    <section id="selected-works" aria-labelledby="selected-works-title" className={`${styles.gallery} ${geist.className}`}>
      <div className={styles.heading}>
        <h2 id="selected-works-title">Selected work <sup>{String(projects.length).padStart(2, "0")}</sup></h2>
        <Link href="/all" className={styles.indexLink}>View all</Link>
      </div>
      <div className={styles.index}>
        <ul className={styles.list}>
          {projects.map(work => (
            <li key={work.id}>
              <Link href={`/works/${work.slug}`} className={styles.project}
                data-active={active === work}
                onPointerEnter={event => {
                  if (event.pointerType !== "touch") setActive(work);
                }}
                onFocus={() => setActive(work)}>
                <ProjectSketch slug={work.slug} />
                <span className={styles.label}>
                  {title(work)}
                  <span className={styles.role}>{Array.isArray(work.roles) ? work.roles.slice(0, 2).join(" · ") : work.roles}</span>
                </span>
                <span className={styles.thumb}>
                  <Image src={work.imageHeader[0]} alt="" fill unoptimized />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className={styles.preview} href={`/works/${active.slug}`} aria-label={`Open ${title(active)}`}>
          <div className={styles.art}>
            {projects.map(work => (
              <Image key={work.id} src={work.imageHeader[0]} alt="" fill unoptimized
                data-active={work === active} />
            ))}
          </div>
          <div className={styles.caption}>
            <span>{title(active)}</span>
            <span>{Array.isArray(active.roles) ? active.roles.slice(0, 2).join(" / ") : active.roles}</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
