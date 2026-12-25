"use client";

import { useState } from "react";
import Bloom from "../Bloom";
import styles from "../Hero.module.css";

export default function Introduction() {
  const [pinned, setPinned] = useState(false);
  return (
    <p className={`${styles.copy} leading-[1.45] tracking-[-0.015em] [text-wrap:balance]`}>
      I design and code websites, then spend a little too long getting that one{" "}
      <button type="button" className={styles.play} aria-pressed={pinned} onClick={() => setPinned(!pinned)}>
        hover effect
        <Bloom className={styles.flower} />
      </button>{" "}just right.
    </p>
  );
}
