export function Logo({ size = 30 }: { size?: number }) {
  return (
    <svg viewBox="0 0 32 32" width={size} height={size} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="llave-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFCE00" />
          <stop offset="1" stopColor="#FFA800" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#llave-grad)" />
      <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none">
        <circle cx="12" cy="15.6" r="3.8" />
        <path d="M15.8 15.6h9.4" />
        <path d="M21.4 15.6v3.4" />
        <path d="M25.2 15.6v2.4" />
      </g>
    </svg>
  );
}
