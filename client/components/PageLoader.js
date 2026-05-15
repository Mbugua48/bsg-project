export default function PageLoader({ active }) {
  if (!active) return null

  return (
    <div className="page-loader-overlay" aria-live="polite">
      <div className="page-loader-card">
        <svg
          viewBox="0 0 220 72"
          width="220"
          height="72"
          role="img"
          aria-label="Loading logo"
          className="page-loader-svg"
        >
          <defs>
            <linearGradient id="page-loader-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#FF8C00" />
              <stop offset="100%" stopColor="#E8630A" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="53"
            fontFamily="Syne, sans-serif"
            fontWeight="800"
            fontSize="52"
            fill="none"
            stroke="url(#page-loader-gradient)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="loader-text"
          >
            BSG
          </text>
          <circle cx="204" cy="18" r="8" fill="#FF8C00" className="loader-dot" />
        </svg>
        <div className="page-loader-label">Loading…</div>
      </div>
    </div>
  )
}
