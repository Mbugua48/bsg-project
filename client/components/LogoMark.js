export default function LogoMark({ width = 140, height = 45, color = '#1A1D23', dotColor = '#FF8C00', className = '' }) {
  return (
    <span className={className} style={{ display: 'inline-flex', lineHeight: 0 }}>
      <svg viewBox="0 0 220 72" width={width} height={height} role="img" aria-label="BSG logo">
        <text
          x="0"
          y="53"
          fontFamily="Syne, sans-serif"
          fontWeight="800"
          fontSize="52"
          fill="none"
          stroke={color}
          strokeWidth="6"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ letterSpacing: '-0.05em' }}
        >
          BSG
        </text>
        <circle cx="204" cy="18" r="8" fill={dotColor} />
      </svg>
    </span>
  )
}
