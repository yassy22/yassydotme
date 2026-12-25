const drawings: Record<string, React.ReactNode> = {
  "music-and-movement": (
    <>
      <path d="M24 64C7 8 83-6 89 51M22 51C21 14 74 9 83 44" />
      <path fill="currentColor" d="M14 62Q13 53 24 48Q32 47 38 79C23 92 19 75 14 62ZM77 74Q73 51 77 42C99 35 103 72 77 74Z" />
      <path d="M65 70V39l-18 6v31" />
      <path fill="currentColor" d="M47 75c0 10-17 12-14 3q2-6 14-5m18-4c1 10-17 12-14 3q2-6 14-5" />
      <path d="m93 30 9-8m-8 15 11-2M7 43l-5-7" />
    </>
  ),
  solene: (
    <>
      <path d="M46 22C43 5 70 6 62 22C59 28 51 27 53 39L8 68Q1 75 16 75L95 73Q108 72 98 65L63 43" />
      <path fill="var(--ivory)" d="M54 43C19 13 12 63 53 48C96 67 88 16 54 43Z" />
      <path d="M54 46C52 55 38 58 45 84m11-38q20 16 7 39" />
      <circle cx="54" cy="45" r="5" fill="currentColor" />
    </>
  ),
  obscvra: (
    <>
      <path d="M42 35V24h21v11m-17-11C36 5 70 3 59 24M35 42Q11 46 21 81Q49 91 83 79Q92 44 69 42ZM35 42v-8h34v8" />
      <path fill="currentColor" d="M53 48C46 60 39 64 45 71Q53 79 60 70C65 63 58 59 53 48Z" />
      <path d="M86 10q-1 14-11 16 11 0 12 12 2-11 13-13-12-2-14-15ZM17 23v10m-5-5h10" />
    </>
  ),
  "sofa-club": (
    <>
      <path d="M9 29L52 64L98 29Q54 33 9 29ZM52 64v19m-20 1q17-3 39 0M26 41l56 1M63 40l23-30" />
      <ellipse cx="70" cy="31" rx="8" ry="11" transform="rotate(39 70 31)" fill="currentColor" />
      <path d="M32 29C32 0 2 7 8 25M15 17l8 9m25-15v11m-6-6h12" />
    </>
  ),
  Muij: (
    <>
      <path d="M13 81L23 57L78 7Q94 5 96 24L39 75Z M23 57Q31 54 39 75M67 18q13 1 17 18M31 62l42-39m-37 45 43-39" />
      <path fill="currentColor" d="M13 81L18 69Q25 70 26 78Z" />
      <path d="M15 86C46 82 66 66 57 78S84 76 99 68" />
    </>
  ),
  slipdesktop: (
    <>
      <path d="M29 36 36 84Q53 89 73 83L80 36M22 28h65v9H22ZM27 28l4-9 45 1 5 8M58 19l5-12h25" />
      <path fill="currentColor" d="M32 49Q57 54 78 47L75 71Q55 77 35 72Z" />
      <path stroke="var(--ivory)" d="M46 57v3m14-3v3m-14 4q7 8 15-1" />
      <path d="M15 45 7 41m6 11-8 1m85-5 10-5m-8 12 9 1" />
    </>
  ),
};

export default function ProjectSketch({ slug }: { slug: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 108 94" fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round">
      {drawings[slug]}
    </svg>
  );
}
