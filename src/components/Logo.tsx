interface LogoProps {
  compact?: boolean;
  className?: string;
}

export function Logo({ compact = false, className = '' }: LogoProps) {
  return (
    <span className={`logo ${compact ? 'logo--compact' : ''} ${className}`.trim()} aria-label="Кто я?">
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 40 40" focusable="false">
          <path
            d="M20 2.5l4.7 10.4 11.2-1.5-6.2 9.4 7.6 8.5-11.4-.5L20 38l-5.9-9.2-11.4.5 7.6-8.5-6.2-9.4 11.2 1.5L20 2.5z"
            fill="var(--sun)"
            stroke="var(--ink)"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path
            d="M16 15.2c.2-2.6 1.9-4.2 4.4-4.2 2.5 0 4.2 1.6 4.2 3.9 0 1.8-.9 2.8-2.4 3.8-1.4.9-1.9 1.6-1.9 3.1v.5"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle cx="20.2" cy="27.6" r="2.1" fill="var(--ink)" />
        </svg>
      </span>
      <span className="logo__word">Кто я?</span>
    </span>
  );
}
