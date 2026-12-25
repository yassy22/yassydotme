export default function Bloom({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 80 80" fill="none">
      <path fill="var(--home-accent)" d="M37 18C28-7 58-3 53 21C72 4 87 30 61 36C88 38 81 65 56 54C71 77 43 88 39 61C32 87 6 76 22 54C-3 66-8 36 18 37C-6 28 11 5 27 23C17 3 35-1 37 18Z"/>
      <g stroke="#FCFAF6" strokeLinecap="round" transform="rotate(-12 40 40)">
        <path strokeWidth="4" d="M33 31v6m13-6v6"/>
        <path strokeWidth="3" d="M27 44c5 13 22 13 27-1"/>
      </g>
    </svg>
  );
}
