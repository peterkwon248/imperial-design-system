/**
 * Launch Announcement — Product release OG card
 *
 * Dimensions: 1200×630
 * Use for: version launches, feature releases, milestone announcements
 *
 * Differentiator from og-card: prominent version badge, mega-display title, dual-line lead
 */
export const LaunchAnnouncement = ({
  version = 'v0.3',
  product = 'Imperial',
  productMark = 'I',
  headline = 'Universal references',
  highlight = 'are here',
  leadLine1 = 'Four reference patterns. One foundation.',
  leadLine2 = 'Built for the long term.',
  accent = '#5E6AD2',
  accentTo = '#818CF8',
  theme = 'dark',
}) => {
  const palette = theme === 'dark'
    ? {
        bg: '#0A0A0B',
        fg: '#FAFAFA',
        mutedFg: '#A1A1AA',
        wash: 'rgba(124,138,231,0.22)',
        wash2: 'rgba(94,106,210,0.10)',
      }
    : {
        bg: '#FAFAFA',
        fg: '#18181B',
        mutedFg: '#52525B',
        wash: 'rgba(94,106,210,0.14)',
        wash2: 'rgba(94,106,210,0.06)',
      };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: 72,
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: 'Geist',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background — two layered washes for depth */}
      <div
        style={{
          position: 'absolute',
          top: -300,
          left: '50%',
          width: 1000,
          height: 700,
          marginLeft: -500,
          borderRadius: 9999,
          background: palette.wash,
          display: 'flex',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -200,
          right: -100,
          width: 600,
          height: 600,
          borderRadius: 9999,
          background: palette.wash2,
          display: 'flex',
        }}
      />

      {/* Top — brand + version badge */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          zIndex: 1,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              backgroundImage: `linear-gradient(135deg, ${accent}, ${accentTo})`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '-0.04em',
              boxShadow: `0 2px 6px ${accent}40, inset 0 0 0 1px rgba(255,255,255,0.12)`,
            }}
          >
            {productMark}
          </div>
          <span style={{ fontSize: 24, fontWeight: 600, letterSpacing: '-0.02em' }}>
            {product}
          </span>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 16px 8px 12px',
            borderRadius: 9999,
            backgroundColor: theme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)',
            border: `1px solid ${theme === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)'}`,
          }}
        >
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: 9999,
              background: accent,
              display: 'flex',
            }}
          />
          <span
            style={{
              fontFamily: 'Geist Mono',
              fontSize: 18,
              fontWeight: 500,
              color: palette.fg,
            }}
          >
            {version}
          </span>
        </div>
      </div>

      {/* Middle — headline */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'center',
          zIndex: 1,
        }}
      >
        <div
          style={{
            fontSize: 96,
            fontWeight: 600,
            lineHeight: 0.98,
            letterSpacing: '-0.04em',
            color: palette.fg,
            display: 'flex',
            flexWrap: 'wrap',
            gap: 24,
          }}
        >
          <span>{headline}</span>
          <span
            style={{
              backgroundImage: `linear-gradient(135deg, ${accent}, ${accentTo})`,
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              fontStyle: 'italic',
              fontFamily: 'Playfair Display',
              fontWeight: 500,
              display: 'flex',
            }}
          >
            {highlight}
          </span>
        </div>
      </div>

      {/* Bottom — lead text */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 4,
          zIndex: 1,
        }}
      >
        <div
          style={{
            fontSize: 28,
            lineHeight: 1.3,
            color: palette.mutedFg,
            display: 'flex',
          }}
        >
          {leadLine1}
        </div>
        <div
          style={{
            fontSize: 28,
            lineHeight: 1.3,
            color: palette.mutedFg,
            display: 'flex',
          }}
        >
          {leadLine2}
        </div>
      </div>
    </div>
  );
};

export default LaunchAnnouncement;
