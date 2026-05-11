/**
 * Feature Showcase Poster — Print-ready 8.5×11"
 *
 * Dimensions: 2550×3300 (US Letter @ 300dpi)
 *              or pass dimensions for A4 (2480×3508)
 *
 * Use for: print posters, event flyers, single-feature highlight
 * Engine: Satori (flexbox only)
 *
 * Note: Designed for print/large display — type scale is huge,
 * not suitable for screen at native resolution. Scale down to 720×933
 * for screen preview.
 */
export const FeatureShowcasePoster = ({
  eyebrow = 'Imperial v0.3',
  title = 'Designed for the long term.',
  description = 'A universal design system for building many products with one visual language. Linear-style restraint with 2.5D depth.',
  brand = 'Imperial Design System',
  brandMark = 'I',
  cta = 'imperial-design-system.dev',
  accent = '#5E6AD2',
  accentTo = '#818CF8',
  theme = 'light',
}) => {
  const palette = theme === 'dark'
    ? {
        bg: '#0A0A0B',
        fg: '#FAFAFA',
        softFg: '#D4D4D8',
        mutedFg: '#A1A1AA',
        wash: 'rgba(124,138,231,0.24)',
      }
    : {
        bg: '#FAFAFA',
        fg: '#18181B',
        softFg: '#3F3F46',
        mutedFg: '#52525B',
        wash: 'rgba(94,106,210,0.16)',
      };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: 180,
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: 'Geist',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background wash — bottom-right */}
      <div
        style={{
          position: 'absolute',
          bottom: -800,
          right: -400,
          width: 2400,
          height: 2400,
          borderRadius: 9999,
          background: palette.wash,
          display: 'flex',
        }}
      />

      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: 96,
            height: 96,
            borderRadius: 24,
            backgroundImage: `linear-gradient(135deg, ${accent}, ${accentTo})`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 56,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            boxShadow: `0 6px 24px ${accent}40, inset 0 0 0 2px rgba(255,255,255,0.12)`,
          }}
        >
          {brandMark}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              fontSize: 48,
              fontWeight: 600,
              letterSpacing: '-0.02em',
              color: palette.fg,
              lineHeight: 1,
            }}
          >
            {brand.split(' ')[0]}
          </span>
          <span
            style={{
              fontSize: 28,
              color: palette.mutedFg,
              letterSpacing: '-0.005em',
              marginTop: 8,
            }}
          >
            {brand.split(' ').slice(1).join(' ')}
          </span>
        </div>
      </div>

      {/* Big middle block */}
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
            fontSize: 56,
            fontWeight: 500,
            color: accent,
            textTransform: 'uppercase',
            letterSpacing: '0.18em',
            marginBottom: 56,
            display: 'flex',
          }}
        >
          {eyebrow}
        </div>

        <div
          style={{
            fontSize: 220,
            fontWeight: 600,
            lineHeight: 0.95,
            letterSpacing: '-0.045em',
            color: palette.fg,
            marginBottom: 64,
            display: 'flex',
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontSize: 56,
            lineHeight: 1.35,
            color: palette.softFg,
            maxWidth: 1900,
            display: 'flex',
          }}
        >
          {description}
        </div>
      </div>

      {/* Footer — accent line + CTA */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 32,
          zIndex: 1,
        }}
      >
        <div
          style={{
            width: 200,
            height: 12,
            borderRadius: 6,
            backgroundImage: `linear-gradient(90deg, ${accent}, ${accentTo})`,
            display: 'flex',
          }}
        />
        <span
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 44,
            color: palette.mutedFg,
            letterSpacing: '0.02em',
          }}
        >
          {cta}
        </span>
      </div>
    </div>
  );
};

export default FeatureShowcasePoster;
