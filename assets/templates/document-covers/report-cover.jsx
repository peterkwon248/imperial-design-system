/**
 * Report Cover — PDF / Document front page
 *
 * Dimensions: 1200×1600 (web preview, 3:4 ratio)
 *              or 2550×3300 (print, US Letter @ 300dpi — scale prop accordingly)
 *
 * Use for: quarterly reports, white papers, design specs, internal documents
 * Engine: Satori (flexbox only)
 */
export const ReportCover = ({
  category = 'Quarterly Report',
  title = 'Imperial Design System',
  subtitle = 'Architecture, references, and the path to v1.0',
  period = 'Q2 2026',
  author = '권경훈 · Founder',
  organization = 'Imperial Studios',
  pageRef = '01 of 24',
  accent = '#5E6AD2',
  accentTo = '#818CF8',
  theme = 'dark',
}) => {
  const palette = theme === 'dark'
    ? {
        bg: '#0A0A0B',
        fg: '#FAFAFA',
        softFg: '#D4D4D8',
        mutedFg: '#A1A1AA',
        border: 'rgba(255,255,255,0.10)',
        wash: 'rgba(124,138,231,0.20)',
      }
    : {
        bg: '#FAFAFA',
        fg: '#18181B',
        softFg: '#3F3F46',
        mutedFg: '#52525B',
        border: 'rgba(0,0,0,0.08)',
        wash: 'rgba(94,106,210,0.12)',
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
      {/* Big accent block — bottom-left signature */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: 600,
          height: 600,
          backgroundImage: `linear-gradient(135deg, ${accent}, ${accentTo})`,
          display: 'flex',
          opacity: 0.95,
        }}
      />
      {/* Wash extending from accent */}
      <div
        style={{
          position: 'absolute',
          bottom: -400,
          left: 200,
          width: 1200,
          height: 1200,
          borderRadius: 9999,
          background: palette.wash,
          display: 'flex',
        }}
      />

      {/* Top — category + page ref */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          paddingBottom: 32,
          borderBottom: `1px solid ${palette.border}`,
          zIndex: 1,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 500,
            color: accent,
            textTransform: 'uppercase',
            letterSpacing: '0.14em',
            display: 'flex',
          }}
        >
          {category}
        </div>
        <div
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 18,
            color: palette.mutedFg,
            letterSpacing: '0.04em',
          }}
        >
          {pageRef}
        </div>
      </div>

      {/* Middle — period + title + subtitle */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'center',
          paddingLeft: 0,
          zIndex: 1,
        }}
      >
        <div
          style={{
            fontFamily: 'Geist Mono',
            fontSize: 26,
            color: palette.mutedFg,
            marginBottom: 40,
            letterSpacing: '0.04em',
            display: 'flex',
          }}
        >
          {period}
        </div>

        <div
          style={{
            fontSize: 96,
            fontWeight: 600,
            lineHeight: 1.02,
            letterSpacing: '-0.035em',
            color: palette.fg,
            marginBottom: 28,
            maxWidth: 900,
            display: 'flex',
          }}
        >
          {title}
        </div>

        <div
          style={{
            fontSize: 36,
            lineHeight: 1.35,
            color: palette.softFg,
            maxWidth: 800,
            display: 'flex',
          }}
        >
          {subtitle}
        </div>
      </div>

      {/* Bottom — author + organization (white text over accent block) */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          padding: 32,
          paddingLeft: 0,
          zIndex: 1,
        }}
      >
        <div
          style={{
            fontSize: 22,
            fontWeight: 600,
            color: theme === 'dark' ? palette.fg : palette.fg,
            letterSpacing: '-0.005em',
            display: 'flex',
          }}
        >
          {author}
        </div>
        <div
          style={{
            fontSize: 20,
            color: palette.mutedFg,
            display: 'flex',
          }}
        >
          {organization}
        </div>
      </div>
    </div>
  );
};

export default ReportCover;
