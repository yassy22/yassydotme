import Image from "next/image";
import Link from "next/link";
import works from "@/app/api/works/works";
import Collection from "@/app/components/Collection";
import styles from "@/app/components/Collection.module.css";

export default function All() {
  const projects = works.filter(work => !work.hidden);
  return (
    <Collection count={projects.length}>
      <div className={styles.grid}>
        {projects.map((work, index) => (
          <Link className={styles.card} key={work.slug} href={`/works/${work.slug}`}>
            <div className={styles.art}>
              <Image src={work.imageHeader[0]} alt="" fill priority={index < 2} unoptimized />
            </div>
            <div className={styles.workCaption}>
              <h2>{work.slug === "Muij" ? "Muji" : work.title}</h2>
              <p>{Array.isArray(work.roles) ? work.roles.slice(0, 2).join(" · ") : work.roles}</p>
            </div>
          </Link>
        ))}
      </div>
    </Collection>
  );
}
