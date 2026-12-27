/**
 * Logo MakeInvoice — pastille lime (#C8F165) avec le M encre (#0E120F)
 * et un point encre, mot-symbole encre (ou blanc sur fond sombre).
 */
export default function Logo({ size = 32, showText = true, variant = 'default' }) {
  const wordColor = variant === 'light' ? '#FFFFFF' : '#0E120F';

  return (
    <div
      className="brand-logo"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size * 0.3,
        userSelect: 'none',
      }}
    >
      <span
        className="brand-badge"
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.3,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#C8F165',
          flexShrink: 0,
          position: 'relative',
        }}
      >
        <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
          <path
            d="M5 19V7.5C5 6.67 5.67 6 6.5 6H7.4C7.77 6 8.12 6.19 8.32 6.5L12 12.4L15.68 6.5C15.88 6.19 16.23 6 16.6 6H17.5C18.33 6 19 6.67 19 7.5V19"
            stroke="#0E120F"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span
          aria-hidden
          style={{
            position: 'absolute',
            right: size * 0.12,
            bottom: size * 0.12,
            width: size * 0.16,
            height: size * 0.16,
            borderRadius: '50%',
            background: '#0E120F',
          }}
        />
      </span>

      {showText && (
        <span
          style={{
            fontSize: size * 0.58,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: 1,
            fontFamily: "'Bricolage Grotesque', 'Inter', sans-serif",
            color: wordColor,
          }}
        >
          MakeInvoice<span style={{ color: variant === 'light' ? '#C8F165' : '#7d9c1f' }}>.</span>
        </span>
      )}
    </div>
  );
}
