/**
 * OG Card — Universal social sharing card
 *
 * Dimensions: 1200×630 (Twitter, LinkedIn, Facebook all crop to this)
 * Engine: Satori (flexbox only, no grid, no transforms, no CSS variables)
 *
 * Usage:
 *   import { OGCard } from './og-card';
 *
 *   // Next.js Edge runtime:
 *   return new ImageResponse(
 *     <OGCard title="..." subtitle="..." accent="#5E6AD2" />,
 *     { width: 1200, height: 630 }
 *   );
 *
 * Props:
 *   - title (required): main headline, ~6-10 words max
 *   - subtitle: supporting line, ~10-15 words max
 *   - brand: product/brand name (top-left)
 *   - brandMark: single letter shown in colored square (e.g., "I" for Imperial)
 *   - accent: hex color (defaults to Imperial indigo)
 *   - accentTo: gradient end hex (defaults to lighter indigo)
 *   - theme: 'dark' | 'light' (defaults to dark — matches social platform defaults)
 *   - eyebrow: small label above title (e.g., "Launch", "Guide", "v0.3")
 */
export const OGCard = ({
  title = 'Imperial Design System',
  subtitle = 'A universal design system for building many products with one visual language.',
  brand = 'Imperial',
  brandMark = 'I',
  accent = '#5E6AD2',
  accentTo = '#818CF8',
  theme = 'dark',
  eyebrow,
}) => {
  // Theme palette — Satori needs literal values
  const palette = theme === 'dark'
    ? {
        bg: '#0A0A0B',
        fg: '#FAFAFA',
        mutedFg: '#A1A1AA',
        cardBg: '#131316',
        border: 'rgba(255,255,255,0.06)',
        wash: 'rgba(124,138,231,0.18)',
      }
    : {
        bg: '#FAFAFA',
        fg: '#18181B',
        mutedFg: '#52525B',
        cardBg: '#FFFFFF',
        border: 'rgba(0,0,0,0.06)',
        wash: 'rgba(94,106,210,0.10)',
      };

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: 80,
        backgroundColor: palette.bg,
        color: palette.fg,
        fontFamily: 'Geist',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background wash — top-right radial-feel via positioned circle */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          right: -200,
          width: 800,
          height: 800,
          borderRadius: 9999,
          background: palette.wash,
          display: 'flex',
        }}
      />

      {/* Top — brand */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, zIndex: 1 }}>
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
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            boxShadow: `0 2px 6px ${accent}40, inset 0 0 0 1px rgba(255,255,255,0.12)`,
          }}
        >
          {brandMark}
        </div>
        <span
          style={{
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: '-0.02em',
            color: palette.fg,
          }}
        >
          {brand}
        </span>
      </div>

      {/* Middle — title + subtitle */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'center',
          maxWidth: 960,
          zIndex: 1,
        }}
      >
        {eyebrow && (
          <div
            style={{
              fontSize: 20,
              fontWeight: 500,
              color: accent,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              marginBottom: 24,
              display: 'flex',
            }}
          >
            {eyebrow}
          </div>
        )}
        <div
          style={{
            fontSize: 72,
            fontWeight: 600,
            lineHeight: 1.05,
            letterSpacing: '-0.035em',
            color: palette.fg,
            marginBottom: 24,
            display: 'flex',
          }}
        >
          {title}
        </div>
        <div
          style={{
            fontSize: 26,
            lineHeight: 1.4,
            color: palette.mutedFg,
            maxWidth: 800,
            display: 'flex',
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Bottom — divider + accent line */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, zIndex: 1 }}>
        <div
          style={{
            width: 64,
            height: 4,
            borderRadius: 2,
            backgroundImage: `linear-gradient(90deg, ${accent}, ${accentTo})`,
            display: 'flex',
          }}
        />
        <div
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 18,
            color: palette.mutedFg,
            letterSpacing: '0.02em',
          }}
        >
          imperial-design-system
        </div>
      </div>
    </div>
  );
};

export default OGCard;
