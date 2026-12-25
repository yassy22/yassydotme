import UXStudy from "../../../components/UXStudy";
import { notFound } from "next/navigation";
import works from "../../../api/works/works";
import Nav from "../../../components/sections/Nav";
import Image from "next/image";
import Link from "next/link";
import Info from "../../../components/info";
import WorkPresentation from "../../../components/workPresentation";
import { geist } from "@/app/fonts/landing";
import ProjectSketch from "@/app/components/sections/ProjectSketch";
import collection from "@/app/components/Collection.module.css";
import styles from "@/app/components/Project.module.css";

interface WorkPageProps {
  params: { slug: string };
}

const WorkPage = async ({ params }: WorkPageProps) => {
  const { slug } = await params;
  const work = works.find((work) => work.slug === slug);

  if (!work || work.hidden) {
    notFound();
  }

  const nl = work.language === "nl";
  const visibleWorks = works.filter((w) => !w.hidden);
  const currentIndex = visibleWorks.findIndex((w) => w.slug === slug);
  const nextIndex = (currentIndex + 1) % visibleWorks.length;
  const nextWork = visibleWorks[nextIndex];
  const number = (value: number) => String(value).padStart(2, "0");
  const title = (project: typeof nextWork) => project.slug === "Muij" ? "Muji" : project.title;

  return (
    <div className={geist.className}>
      <Nav theme="light" />
      <main lang={work.language} className={collection.surface} style={{ background: "#FFFFFF" }}>
        <div className={collection.content}>
          <div className={styles.top}>
            <Link href="/all">← {nl ? "Alle projecten" : "Selected Works"}</Link>
            <span>{number(currentIndex + 1)} / {number(visibleWorks.length)}</span>
          </div>
          <header className={styles.title}>
            <h1>{title(work)}</h1>
            <ProjectSketch slug={work.slug} />
          </header>
          <div className={styles.cover}>
            <Image src={work.imageHeader[0]} alt={title(work)} fill priority unoptimized />
          </div>
          <Info work={work} />
          {work.template === "ux" && work.study?.length ? (
            <UXStudy language={work.language} sections={work.study} />
          ) : null}
          <WorkPresentation work={work} />
          <Link className={styles.next} href={`/works/${nextWork.slug}`}>
            <div>
              <span>{nl ? "Volgend project" : "Next project"} ↗</span>
              <h2>{title(nextWork)}</h2>
              <p lang="en">{Array.isArray(nextWork.roles) ? nextWork.roles.join(" · ") : nextWork.roles}</p>
            </div>
            <div className={styles.preview}>
              <Image src={nextWork.imageHeader[0]} alt="" fill unoptimized />
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
};

export async function generateStaticParams() {
  return works.filter((w) => !w.hidden).map((work) => ({ slug: work.slug }));
}

export default WorkPage;
