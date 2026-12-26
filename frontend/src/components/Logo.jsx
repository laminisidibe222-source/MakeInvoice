/**
 * Logo MakeInvoice — pastille carrée rouge corail (#F04B36) avec le M blanc,
 * mot-symbole encre et point final rouge (façon « Skot. »).
 */
export default function Logo({ size = 32, showText = true, variant = 'default' }) {
  const wordColor = variant === 'light' ? '#FFFFFF' : '#1C1C1C';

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
          borderRadius: size * 0.32,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F04B36',
          flexShrink: 0,
        }}
      >
        <svg width={size * 0.62} height={size * 0.62} viewBox="0 0 24 24" fill="none">
          <path
            d="M5 19V7.5C5 6.67 5.67 6 6.5 6H7.4C7.77 6 8.12 6.19 8.32 6.5L12 12.4L15.68 6.5C15.88 6.19 16.23 6 16.6 6H17.5C18.33 6 19 6.67 19 7.5V19"
            stroke="white"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {showText && (
        <span
          style={{
            fontSize: size * 0.56,
            fontWeight: 600,
            letterSpacing: '-0.045em',
            lineHeight: 1,
            fontFamily: "'Inter', -apple-system, sans-serif",
            color: wordColor,
          }}
        >
          MakeInvoice<span style={{ color: '#F04B36' }}>.</span>
        </span>
      )}
    </div>
  );
}
