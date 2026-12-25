import Link from "next/link";
import type { IWork } from "../data/type";
import styles from "./Project.module.css";

export default function Info({ work }: { work: IWork }) {
  const roles = work.detailRoles ?? work.roles;
  const nl = work.language === "nl";
  return (
    <section className={styles.info} aria-label={nl ? "Projectoverzicht" : "Project overview"}>
      <div>
        <h2>Disciplines</h2>
        <p>{Array.isArray(roles) ? roles.join(" · ") : roles}</p>
      </div>
      <div>
        <p className={styles.description}>{work.description.trim()}</p>
        {(work.link?.trim() || work.research?.trim()) && (
          <div className={styles.links}>
            {work.link?.trim() && (
              <Link href={work.link}>
                {work.link.includes("figma.com/proto/") ? (nl ? "Bekijk het prototype" : "View prototype") : (nl ? "Bekijk het project" : "View the project")} ↗
              </Link>
            )}
            {work.research?.trim() && <Link href={work.research}>{nl ? "Bronnenonderzoek" : "Desk research"} ↗</Link>}
          </div>
        )}
      </div>
    </section>
  );
}
