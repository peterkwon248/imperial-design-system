/**
 * Transactional Email Header — Universal banner
 *
 * Dimensions: 600×200 (standard email width)
 * Engine: Satori (flexbox only)
 *
 * Use for: top banner of transactional emails (receipts, notifications,
 * password resets, verification, etc.)
 *
 * Best practice for email rendering:
 *  - Render to PNG and inline as <img> in email HTML
 *  - Email clients vary in CSS support; PNG is universally rendered
 *  - Pre-rendered: don't make this dynamic per recipient unless needed
 */
export const TransactionalEmailHeader = ({
  brand = 'Imperial',
  brandMark = 'I',
  tagline = 'Design system updates',
  accent = '#5E6AD2',
  accentTo = '#818CF8',
  theme = 'light',
}) => {
  const palette = theme === 'dark'
    ? {
        bg: '#0A0A0B',
        fg: '#FAFAFA',
        mutedFg: '#A1A1AA',
        wash: 'rgba(124,138,231,0.14)',
      }
    : {
        bg: '#FFFFFF',
        fg: '#18181B',
        mutedFg: '#52525B',
        wash: 'rgba(94,106,210,0.08)',
      };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        padding: '0 48px',
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: 'Geist',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Subtle wash, right side */}
      <div
        style={{
          position: 'absolute',
          top: -100,
          right: -100,
          width: 300,
          height: 300,
          borderRadius: 9999,
          background: palette.wash,
          display: 'flex',
        }}
      />

      {/* Left — brand mark + name */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            backgroundImage: `linear-gradient(135deg, ${accent}, ${accentTo})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 26,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            boxShadow: `0 2px 8px ${accent}40, inset 0 0 0 1px rgba(255,255,255,0.12)`,
          }}
        >
          {brandMark}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontSize: 24,
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: palette.fg,
              lineHeight: 1.2,
            }}
          >
            {brand}
          </span>
          <span
            style={{
              fontSize: 14,
              color: palette.mutedFg,
              letterSpacing: '-0.005em',
              marginTop: 2,
            }}
          >
            {tagline}
          </span>
        </div>
      </div>

      {/* Right — small accent line */}
      <div
        style={{
          marginLeft: 'auto',
          width: 4,
          height: 64,
          borderRadius: 2,
          backgroundImage: `linear-gradient(180deg, ${accent}, ${accentTo})`,
          display: 'flex',
          zIndex: 1,
        }}
      />
    </div>
  );
};

export default TransactionalEmailHeader;
