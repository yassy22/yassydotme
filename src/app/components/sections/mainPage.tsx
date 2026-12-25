"use client";
import Nav from "../sections/Nav";
import Works from "../Works";
import Hero from "../Hero";
import HomeFooter from "./HomeFooter";
import styles from "./Home.module.css";

export default function Home() {
  return (
    <div className={`${styles.page} ${styles.landing}`}>
      <Nav theme="light" />
      <main id="top">
        <Hero />
        <Works />
      </main>
      <HomeFooter />
    </div>
  );
}
