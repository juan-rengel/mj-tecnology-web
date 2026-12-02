import type { getSocialLinks } from "../config/commercial";

type Profile = ReturnType<typeof getSocialLinks>[number];

export function SocialProfileLink({
  label,
  href,
  className,
  iconOnly = false,
}: Profile & { className?: string; iconOnly?: boolean }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {label === "Facebook" && (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M14 22v-9h3l.5-4H14V7c0-1.1.3-2 2-2h2V1.5a25 25 0 0 0-2.9-.2C12 1.3 10 3.2 10 6.7V9H7v4h3v9z" />
        </svg>
      )}
      {label === "Instagram" && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <path d="M17.5 6.5h.01" strokeLinecap="round" />
        </svg>
      )}
      {iconOnly ? <span className="sr-only">{label}</span> : label}
    </a>
  );
}
