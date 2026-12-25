import type { Metadata } from "next";
import Experiment from "./Experiment";
import lab from "@/app/api/lab/lab";
import Collection from "@/app/components/Collection";
import styles from "./gallery.module.css";

export const metadata: Metadata = {
  title: "Lab — Yassydotme",
  description: "Experiments in code, 3D, and everything in between.",
};

export default function Lab() {
  const projects = lab.filter((project) => !project.hidden);
  return (
    <Collection lab count={projects.length}>
      <div className={styles.grid}>
        {projects.map(({ id, title, category, video, coverImage, image, images, demoUrl }, index) => (
          <Experiment key={id} id={id} title={title} category={category} video={video}
            image={coverImage ?? image ?? images?.[0]?.src} demoUrl={demoUrl} priority={index < 2} />
        ))}
      </div>
      {!projects.length && <p>New experiments on the way.</p>}
    </Collection>
  );
}
