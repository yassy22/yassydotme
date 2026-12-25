import Bloom from "./Bloom";
import styles from "./HeroDrawings.module.css";

export default function HeroDrawings() {
  return (
    <div aria-hidden="true" className={styles.drawings}>
      <svg className={styles.spark} viewBox="0 0 90 90">
        <path fill="currentColor" d="M32 7Q34 42 61 46Q34 49 29 82Q27 51 4 46Q29 42 32 7Z"/>
        <path d="M70 5Q71 22 85 23Q71 25 69 41Q68 25 55 23Q69 21 70 5ZM55 69l10 10m-9 0 10-11"/>
      </svg>
      <svg className={styles.comet} viewBox="0 0 146 110">
        <path d="M8 21Q30 19 63 36M22 10Q38 11 51 19M19 36q22 1 32 9" />
        <g transform="rotate(13 94 62)">
          <path
            fill="none"
            d="M79 47C87 14 94 4 106 45C143 41 151 46 119 69C136 106 120 104 94 83C65 105 53 103 69 68C32 48 43 40 79 47Z"
          />
          <path fill="currentColor" d="M70 52Q80 49 91 52C92 72 71 73 70 52ZM98 52Q111 49 120 51C120 70 99 72 98 52Z" />
          <path d="M90 55q4-3 9 0m-9 18q7 5 13-2" />
          <path stroke="var(--ivory)" strokeWidth="2" d="m79 54-3 5m32-5-3 5" />
        </g>
      </svg>

      <svg className={styles.flyingEye} viewBox="0 0 170 106">
        <g transform="rotate(-13 85 60)">
          <path d="M46 55.5C32 47 24 23 16 26C6 30 18 51 27 57C10 45 4 56 23 68C8 67 15 83 50 75" />
          <path d="M115 53C137 46 151 12 159 20C167 29 147 51 140 55C158 41 169 53 144 66C164 62 151 83 119 74" />
          <g className={styles.blink}>
            <path fill="none" d="M39 64Q78 12 128 65Q88 112 39 64Z" />
            <path d="M58 48q-7-5-8-13m23 6q-4-7-3-15m20 16 4-16m11 22q7-4 10-12" />
            <path fill="currentColor" d="M58 65C59 42 88 39 91 61C94 89 56 93 58 65Z" />
            <circle cx="80" cy="56" r="4.3" fill="var(--ivory)" stroke="none" />
          </g>
          <path d="M7 39Q4 30 7 26M135 31l9-13m-4 16 8-7" />
        </g>
      </svg>

      <svg className={styles.walker} viewBox="0 0 150 148">
        <path strokeWidth="5" d="M61 69Q61 102 30 102M73 71C78 100 102 64 101 106" />
        <path d="M9 85l14 3M5 93l10 1m-4-18 17 6m81 45 15-2m-4 9 10-5" />
        <Sneaker pose="translate(30 102) rotate(43)" />
        <Sneaker pose="translate(101 106) rotate(-23)" />
        <g stroke="none" transform="translate(27 4) rotate(21 40 40)">
          <svg width="80" height="80">
            <Bloom />
          </svg>
        </g>
      </svg>
    </div>
  );
}

function Sneaker({ pose }: { pose: string }) {
  return (
    <g transform={pose} fill="none">
      <path d="M-9-2Q1 2 10-2L13 5Q39 0 36 20Q16 25-10 21Q-13 12-9-2Z" />
      <path fill="none" d="M-10 16Q12 20 36 15M14 5l2 5m5-5 1 4M-9 4q6 4 12 2" />
    </g>
  );
}
