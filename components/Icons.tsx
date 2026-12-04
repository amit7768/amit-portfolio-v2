export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden>
      <path d="M3 13L13 3m0 0H5m8 0v8" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function AwardIcon({ name }: { name: "medal" | "orbit" | "star" | "cap" }) {
  const p = { stroke: "currentColor", strokeWidth: 1.5, fill: "none" } as const;
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden>
      {name === "medal" && (<><circle cx="14" cy="17" r="7" {...p} /><path d="M10 4l4 6 4-6" {...p} /><path d="M14 14l1 2.2 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z" fill="currentColor" /></>)}
      {name === "orbit" && (<><circle cx="14" cy="14" r="3.5" fill="currentColor" /><ellipse cx="14" cy="14" rx="11" ry="5" transform="rotate(-25 14 14)" {...p} /><circle cx="23.5" cy="9.5" r="1.6" fill="currentColor" /></>)}
      {name === "star" && <path d="M14 3l3.2 7 7.6.8-5.7 5.1 1.6 7.5L14 19.6 7.3 23.4l1.6-7.5L3.2 10.8l7.6-.8z" {...p} />}
      {name === "cap" && (<><path d="M2 11l12-6 12 6-12 6z" {...p} /><path d="M7 13.5V19c2 2 12 2 14 0v-5.5M24 12v7" {...p} /></>)}
    </svg>
  );
}

export function Social({ name }: { name: "linkedin" | "github" | "mail" }) {
  if (name === "linkedin")
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C20.6 8.65 21 11.3 21 14.7V21h-4v-5.6c0-1.34-.03-3.06-1.86-3.06-1.87 0-2.15 1.46-2.15 2.96V21H9z" />
      </svg>
    );
  if (name === "github")
    return (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
        <path d="M12 .5a11.5 11.5 0 00-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.08-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 015.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.8 1.18 1.82 1.18 3.08 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0012 .5z" />
      </svg>
    );
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.5 6l8.5 7 8.5-7" />
    </svg>
  );
}
