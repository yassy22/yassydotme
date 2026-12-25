import { geist } from "../fonts/landing";
import Introduction from "./sections/Introduction";
import HeroDrawings from "./HeroDrawings";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section
      data-nav="light"
      className={`${geist.className} ${styles.hero}`}
    >
      <HeroDrawings />
      <p className={styles.status}>Available for work · Based in Belgium</p>
      <div className={styles.layout}>
        <h1 className={styles.title}>
          <span className={styles.greeting}>Hi, I’m </span>
          <video
            aria-hidden="true"
            src="/video/intro.mp4"
            poster="/video/intro.jpg"
            autoPlay
            muted
            loop
            playsInline
            className={`${styles.bubble} block h-[1.05em] w-[2.25em] shrink-0 rounded-full bg-[var(--home-accent)] object-cover`}
          />
          <span className={`${styles.name} font-semibold  tracking-[-0.075em]`}>
            Yasmine<span className={styles.period}>.
              <svg aria-hidden="true" viewBox="0 0 48 48" className={styles.rays}>
                <path d="M7 25Q11 14 10 5M18 29Q27 15 36 10M24 39L44 34" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round"/>
              </svg>
            </span>
          </span>
        </h1>
        <div className={styles.intro}>
          <Introduction />
          <svg aria-hidden="true" className={styles.signature} viewBox="0 0 170 80">
            <path
              pathLength="1"
              strokeWidth="5"
              d="M6 23C14 6 29 4 24 17C8 57 42 32 50 9C43 29 32 70 13 68C-1 65 21 51 34 48L55 41
                 C63 27 70 27 73 33C68 21 47 41 54 48C59 53 73 35 75 29C66 53 76 48 94 29
                 C87 34 102 44 89 47Q79 47 85 43C98 41 107 34 113 27C105 33 120 44 108 46Q98 46 104 42Q122 38 132 26
                 C118 57 144 41 151 25C142 51 132 75 115 73C102 71 124 55 155 45"
            />
            <circle cx="162" cy="41" r="3.6" fill="currentColor" stroke="none" />
          </svg>
        </div>
      </div>
      <a href="#selected-works" aria-label="View selected works" className={styles.scrollLink}>
        <svg aria-hidden="true" viewBox="0 0 94 102" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path pathLength="1" d="M7 10C29 3 75 29 60 51C50 66 29 46 48 36C76 22 96 62 53 94M51 76L52 95L72 92" />
        </svg>
      </a>
    </section>
  );
}
