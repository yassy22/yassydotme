import Image from "next/image";
import Link from "next/link";
import Nav from "@/app/components/sections/Nav";
import { contactHref } from "@/app/config/contact";
import { geist } from "@/app/fonts/landing";
import collection from "@/app/components/Collection.module.css";
import styles from "./about.module.css";

export const metadata = { title: "About Me — Yasmine" };

export default function About() {
  return (
    <div className={geist.className}>
      <Nav theme="light" />
      <main className={collection.surface}>
        <div className={collection.content}>
          <header className={collection.heading}>
            <h1>About me.</h1>
            <Image className={styles.hello} src="/mini/hello.svg" width={313} height={294} alt="" />
          </header>
          <div className={styles.bio}>
            <p>I’m Yasmine, a visual designer and creative developer based in Belgium.</p>
            <p>I design brand identities and build websites. I like figuring out how a brand should move, from the way a logo appears to how a button responds to a tap.</p>
          </div>
          <footer className={collection.footer}>
            <Link href="/all">View work ↗</Link>
            <a href={contactHref}>Get in touch ↗</a>
          </footer>
        </div>
      </main>
    </div>
  );
}
