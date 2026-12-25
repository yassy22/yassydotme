"use client";

import { useEffect, useState } from "react";
import styles from "./Study.module.css";

export default function StudyNav({ labels, title }: { labels: string[]; title: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sections = labels.map((_, i) => document.getElementById(`section-${i + 1}`));
    const nav = document.querySelector("header nav")?.parentElement;
    function update() {
      const threshold = (nav?.offsetHeight ?? 0) + 100;
      let current = 0;
      sections.forEach((section, i) => {
        if (section && section.getBoundingClientRect().top <= threshold) current = i;
      });
      setActive(current);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [labels]);

  return (
    <nav className={styles.nav} aria-label={title}>
      <strong>{title}</strong>
      <ol>
        {labels.map((label, i) => (
          <li key={i}>
            <a href={`#section-${i + 1}`} aria-current={active === i ? "location" : undefined}>
              <span>{String(i + 1).padStart(2, "0")}</span>
              {label}
              {active === i && <span aria-hidden="true">→</span>}
            </a>
          </li>
        ))}
      </ol>
      <select aria-label={title} value={active} onChange={event => {
        const id = `section-${Number(event.target.value) + 1}`;
        if (window.location.hash === `#${id}`) {
          document.getElementById(id)?.scrollIntoView();
        } else {
          window.location.hash = id;
        }
      }}>
        {labels.map((label, i) => (
          <option key={i} value={i}>{String(i + 1).padStart(2, "0")} / {label}</option>
        ))}
      </select>
    </nav>
  );
}
