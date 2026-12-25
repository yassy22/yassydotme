"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { contactHref } from "../../config/contact";
import { geist } from "../../fonts/landing";
import styles from "./HomeFooter.module.css";

function Letter() {
  return (
    <svg aria-hidden="true" viewBox="0 0 160 126" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M37 78Q4 77 9 44q1-6 7 3l7 8-2-12q1-8 7 1l8 13m93 11q17-6 14-27" />
      <path d="M140 47c-6-4-16-16-10-19l7 4c-9-24 0-22 5-6 4-23 12-18 7 3 12-16 13-2 0 15" />
      <path d="m120 25-6-6m12-2-3-7" />
      <g transform="rotate(-9 80 70)">
        <path fill="currentColor" d="M30 46Q29 40 36 40L122 42Q130 42 129 49L130 102Q130 107 124 107L35 105Q28 105 29 99Z" />
        <path stroke="var(--ivory)" strokeWidth="3" d="M35 46Q74 80 81 79Q88 79 124 48M34 99l29-27m62 28L98 73" />
        <path fill="var(--ivory)" stroke="none" d="M80 68C66 52 52 71 80 89C110 72 94 52 80 68Z" />
      </g>
    </svg>
  );
}

export default function HomeFooter() {
  const [feedback, setFeedback] = useState("");
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactHref.slice("mailto:".length));
      window.clearTimeout(timer.current);
      setFeedback("✓ Copied");
      timer.current = window.setTimeout(() => setFeedback(""), 2500);
    } catch {
      window.clearTimeout(timer.current);
      setFeedback("Select the email above to copy it.");
    }
  }

  return (
    <footer className={`${styles.footer} ${geist.className}`}>
      <div className={styles.contact}>
        <svg className={styles.plane} aria-hidden="true" viewBox="0 0 228 115" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path strokeWidth="2" strokeDasharray="3 7" d="M5 97C55 113 115 56 85 48C56 40 77 121 152 58" />
          <path strokeWidth="3.5" d="M147 38L221 6L195 74L174 50L162 63L163 44Z" />
          <path strokeWidth="3.5" d="M163 44L221 6L174 50M162 63L180 57" />
        </svg>
        <h2>Let’s <Letter /> <span>talk.</span></h2>
        <a href={contactHref} className={styles.email}>
          {contactHref.slice("mailto:".length)} <span aria-hidden="true">↗</span>
        </a>
        <button type="button" className={styles.copy} onClick={copyEmail} onBlur={() => setFeedback("")}>
          Copy email
        </button>
        <span role="status" className={styles.feedback} data-copied={feedback === "✓ Copied"}>{feedback}</span>
      </div>
      <div className={styles.end}>
        <span>Yasmine Yahye Aden</span>
        <Link href="/about">About me</Link>
        <Link href="/lab">Lab</Link>
        <a href="#top" className={styles.back}>
          <span className={styles.peek} aria-hidden="true"></span>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
