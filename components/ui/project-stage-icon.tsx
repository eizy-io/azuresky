const stageDrawings = [
  <>
    <path d="M36 12v8m0 32v8M12 36h8m32 0h8M19 19l5 5m24 24 5 5m0-34-5 5M24 48l-5 5" />
    <circle cx="36" cy="36" r="14" />
    <path d="m36 26 2.8 7.2L46 36l-7.2 2.8L36 46l-2.8-7.2L26 36l7.2-2.8Z" />
  </>,
  <>
    <path d="M13 56h47M17 56V18h32M24 46l9-10 8 3 11-12m0 0h-8m8 0v8" />
    <circle cx="25" cy="45" r="2" />
    <path d="M27 22v-8m9 8v-5m9 5v-8M13 49h8m-8-9h5m-5-9h8" />
  </>,
  <>
    <path d="M44 56H20a4 4 0 0 1-4-4V18a4 4 0 0 1 4-4h24l10 10v19M44 14v10h10M23 31h22m-22 8h14m-14 8h9" />
    <path d="m49 39 10 4v7c0 6-6 10-10 12-4-2-10-6-10-12v-7Z" />
    <path d="m45 50 3 3 5-6" />
  </>,
  <>
    <path d="M12 30 35 17l25 13-24 14Zm0 0v15l24 13 24-13V30M36 44v14M23 36v15m25-14v14" />
    <path d="m24 23 12 7 12-6M36 30v14m-24-6 24 13 24-13" />
  </>,
  <>
    <path d="M14 57h44M20 57V39h8v18m4 0V31h8v26m4 0V21h8v36M19 29l10-7 8 1 13-10m0 0h-7m7 0v7" />
  </>,
  <>
    <path d="M16 58h41M23 58V18m8 40V18m-8 30 8-8-8-8 8-8m-8-6 4-5 22 5m-36 1h45v5H13Zm36 5v12l-3 3 3 3 3-3" />
    <path d="M41 53h16v5M44 49h10v4" />
  </>,
  <>
    <path d="M17 58V17h31v16M13 58h35m-26 0V22h18v13m-12 4h4" />
    <circle cx="46" cy="43" r="7" />
    <path d="M43 43h.01M51 48l10 10-3 3-3-3-2 2-3-3 2-2-4-4" />
  </>,
] as const;

interface ProjectStageIconProps {
  readonly stage: number;
  readonly className: string;
}

export function ProjectStageIcon({ stage, className }: ProjectStageIconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 72 72"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {stageDrawings[stage] ?? stageDrawings[0]}
    </svg>
  );
}
