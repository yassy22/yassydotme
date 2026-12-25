import Link from "next/link";
import { geist } from "../fonts/landing";
import Nav from "./sections/Nav";
import Image from "next/image";
import home from "./sections/Home.module.css";
import styles from "./Collection.module.css";

export default function Collection({ lab = false, count, children }: {
  lab?: boolean;
  count: number;
  children: React.ReactNode;
}) {
  return (
    <div className={`${home.page} ${geist.className}`}>
      <Nav theme="light" />
      <main className={`${styles.surface} ${lab ? styles.lab : ""}`}>
        <div className={styles.content}>
          <header className={styles.heading}>
            <h1>{lab ? "Lab" : "Selected Works"}<sup>{String(count).padStart(2, "0")}</sup></h1>
            {lab && (
              <div className={styles.intro}>
                <p>No brief, just curiosity.</p>
                <p>A collection of things I made while learning, playing around and trying something new.</p>
              </div>
            )}
            {lab ? <Image src="/mini/coding.svg" alt="" width={390} height={287} className={styles.coding} /> : (
              <Image src="/mini/drawing.svg" alt="" width={352} height={334} className={styles.drawing} />
            )}
          </header>
          {children}
          <footer className={styles.footer}>
            <Link href="/">{lab ? "← Home" : "Home"}</Link>
            <Link href={lab ? "/all" : "/lab"}>{lab ? "Selected Works ↗" : "Explore Lab"}</Link>
          </footer>
        </div>
      </main>
    </div>
  );
}
