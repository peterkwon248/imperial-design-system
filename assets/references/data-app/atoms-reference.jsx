// Shared atoms — status pills, gauges, tags, kbd, chips
// Plot DS + Linear-style chrome

// Lookup helpers
const STATUS_BY_ID    = Object.fromEntries(window.STATUSES.map(s => [s.id, s]));
const PORTFOLIO_BY_ID = Object.fromEntries(window.PORTFOLIOS.map(p => [p.id, p]));
const STRATEGY_BY_ID  = Object.fromEntries(window.STRATEGIES.map(s => [s.id, s]));
window.STATUS_BY_ID = STATUS_BY_ID;
window.PORTFOLIO_BY_ID = PORTFOLIO_BY_ID;
window.STRATEGY_BY_ID  = STRATEGY_BY_ID;

// --- Status icon (per-status glyph)
const StatusIcon = ({ id, size = 14 }) => {
  const s = STATUS_BY_ID[id]; if (!s) return null;
  const Glyph = window[s.icon] || IconCircle;
  return <Glyph size={size} style={{ color: s.color }} />;
};

// --- Status pill (icon + label)
const StatusPill = ({ id, size = "sm" }) => {
  const s = STATUS_BY_ID[id]; if (!s) return null;
  const Glyph = window[s.icon] || IconCircle;
  const padY = size === "md" ? 4 : 2;
  const padX = size === "md" ? 8 : 6;
  const fs   = size === "md" ? 12.5 : 12;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 6,
      padding: `${padY}px ${padX}px`, borderRadius: 5,
      fontSize: fs, fontWeight: 500,
      background: `color-mix(in srgb, ${s.color} 12%, transparent)`,
      color: s.color, lineHeight: 1, whiteSpace: "nowrap",
    }}>
      <Glyph size={11} /> {s.label}
    </span>
  );
};

// --- Strategy badge
const StrategyBadge = ({ id, size = "sm" }) => {
  const s = STRATEGY_BY_ID[id]; if (!s) return null;
  return (
    <span style={{
      display: "inline-flex", alignItems: "center", gap: 5,
      padding: size === "md" ? "3px 8px" : "1px 6px",
      borderRadius: 4, fontSize: size === "md" ? 12 : 11, fontWeight: 500,
      background: `color-mix(in srgb, ${s.color} 14%, transparent)`,
      color: s.color, lineHeight: 1.4, whiteSpace: "nowrap",
    }}>
      <span style={{ fontFamily: "var(--font-mono)" }}>{s.icon}</span>{s.name}
    </span>
  );
};

// --- Return pill
const ReturnPill = ({ rate }) => {
  if (rate == null) return <span style={{ color: "var(--muted-foreground)", fontVariantNumeric: "tabular-nums" }}>—</span>;
  const pos = rate >= 0;
  const c = pos ? "var(--success)" : "var(--destructive)";
  return (
    <span style={{
      fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums",
      fontSize: 12.5, color: c, fontWeight: 500,
    }}>
      {pos ? "+" : ""}{rate.toFixed(2)}%
    </span>
  );
};

// --- Money formatter
const fmt$ = (n) => n == null ? "—" : "$" + Math.abs(n).toLocaleString(undefined, { maximumFractionDigits: 0 });
const fmtPx = (n) => n == null ? "—" : "$" + n.toFixed(2);
window.fmt$ = fmt$; window.fmtPx = fmtPx;

// --- Scenario gauge: 3 styles
// Maps current price onto bear–bull range
const gaugePct = (cur, bear, bull) => {
  const p = (cur - bear) / (bull - bear);
  return Math.max(0, Math.min(1, p));
};

const ScenarioGaugeBar = ({ plan, width = 140 }) => {
  const { currentPrice, scenarios } = plan;
  const pct = gaugePct(currentPrice, scenarios.bear, scenarios.bull);
  const basePct = gaugePct(scenarios.base, scenarios.bear, scenarios.bull);
  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ position: "relative", height: 6, borderRadius: 3, background: "var(--muted)", overflow: "visible" }}>
        {/* Bear–Bull gradient track */}
        <div style={{
          position: "absolute", inset: 0, borderRadius: 3,
          background: "linear-gradient(90deg, color-mix(in srgb, var(--destructive) 40%, transparent) 0%, color-mix(in srgb, var(--priority-medium) 40%, transparent) 50%, color-mix(in srgb, var(--success) 40%, transparent) 100%)",
        }}/>
        {/* Base tick */}
        <div style={{
          position: "absolute", left: `${basePct*100}%`, top: -2, bottom: -2,
          width: 1.5, background: "var(--muted-foreground)", opacity: 0.5,
        }}/>
        {/* Current price marker */}
        <div style={{
          position: "absolute", left: `calc(${pct*100}% - 5px)`, top: -2,
          width: 10, height: 10, borderRadius: "50%",
          background: "var(--foreground)",
          boxShadow: "0 0 0 2px var(--background)",
        }}/>
      </div>
      <div style={{
        display: "flex", justifyContent: "space-between",
        fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--muted-foreground)",
        fontVariantNumeric: "tabular-nums",
      }}>
        <span>{scenarios.bear}</span>
        <span style={{ color: "var(--foreground)", fontWeight: 500 }}>{currentPrice}</span>
        <span>{scenarios.bull}</span>
      </div>
    </div>
  );
};

const ScenarioGaugeDots = ({ plan, width = 140 }) => {
  const { currentPrice, scenarios } = plan;
  const pct = gaugePct(currentPrice, scenarios.bear, scenarios.bull);
  const dots = 14;
  const activeIdx = Math.round(pct * (dots - 1));
  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", gap: 2, alignItems: "center", height: 10 }}>
        {Array.from({length: dots}).map((_, i) => {
          const t = i / (dots - 1);
          const c = t < 0.33 ? "var(--destructive)" : t > 0.66 ? "var(--success)" : "var(--priority-medium)";
          const isActive = i === activeIdx;
          return (
            <span key={i} style={{
              flex: 1, height: isActive ? 10 : 4, borderRadius: 1,
              background: isActive ? c : `color-mix(in srgb, ${c} 25%, transparent)`,
              transition: "all 120ms ease",
            }}/>
          );
        })}
      </div>
      <div style={{
        display: "flex", justifyContent: "space-between",
        fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--muted-foreground)",
        fontVariantNumeric: "tabular-nums",
      }}>
        <span>{scenarios.bear}</span>
        <span style={{ color: "var(--foreground)", fontWeight: 500 }}>{currentPrice}</span>
        <span>{scenarios.bull}</span>
      </div>
    </div>
  );
};

const ScenarioGaugeSpark = ({ plan, width = 140 }) => {
  const { currentPrice, scenarios } = plan;
  const pct = gaugePct(currentPrice, scenarios.bear, scenarios.bull);
  // synth a smooth path that ends at currentPrice
  const w = width, h = 22;
  const points = 16;
  const seed = (plan.id.charCodeAt(plan.id.length-1) || 0);
  let path = "";
  for (let i = 0; i < points; i++) {
    const t = i / (points - 1);
    // last point = pct; ease toward it
    const wobble = Math.sin(i * 0.9 + seed) * 0.12 + Math.cos(i * 0.4 + seed) * 0.08;
    const y = (1 - (pct * t + wobble * (1 - Math.abs(t - 0.5)*2))) * h;
    const x = t * w;
    path += (i === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1) + " ";
  }
  const c = pct < 0.33 ? "var(--destructive)" : pct > 0.66 ? "var(--success)" : "var(--priority-medium)";
  return (
    <div style={{ width, display: "flex", flexDirection: "column", gap: 2 }}>
      <svg width={w} height={h} style={{ display: "block" }}>
        <defs>
          <linearGradient id={`spark-${plan.id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={c} stopOpacity="0.25"/>
            <stop offset="100%" stopColor={c} stopOpacity="0"/>
          </linearGradient>
        </defs>
        <path d={`${path} L ${w} ${h} L 0 ${h} Z`} fill={`url(#spark-${plan.id})`}/>
        <path d={path} fill="none" stroke={c} strokeWidth="1.4" strokeLinejoin="round"/>
        <circle cx={w} cy={(1-pct)*h} r="2.5" fill={c}/>
      </svg>
      <div style={{
        display: "flex", justifyContent: "space-between",
        fontSize: 10, fontFamily: "var(--font-mono)", color: "var(--muted-foreground)",
        fontVariantNumeric: "tabular-nums",
      }}>
        <span>{scenarios.bear}</span>
        <span style={{ color: "var(--foreground)", fontWeight: 500 }}>{currentPrice}</span>
        <span>{scenarios.bull}</span>
      </div>
    </div>
  );
};

const ScenarioGauge = ({ plan, style = "bar", width = 140 }) => {
  if (style === "dots")  return <ScenarioGaugeDots  plan={plan} width={width}/>;
  if (style === "spark") return <ScenarioGaugeSpark plan={plan} width={width}/>;
  return <ScenarioGaugeBar plan={plan} width={width}/>;
};

// Progress bar (fill progress)
const ProgressBar = ({ value = 0, width = 60 }) => (
  <div style={{ width, height: 4, borderRadius: 2, background: "var(--muted)", overflow: "hidden" }}>
    <div style={{ height: "100%", width: `${value*100}%`, background: "var(--accent)", borderRadius: 2 }}/>
  </div>
);

// Linear-style dashed chip (for filter / sort / +)
const Chip = ({ children, onClick, active, dashed = true, style: extra }) => (
  <button onClick={onClick} style={{
    display: "inline-flex", alignItems: "center", gap: 6, height: 26, padding: "0 10px",
    border: dashed ? "1px dashed var(--border)" : "1px solid var(--border)",
    borderRadius: 6, background: active ? "var(--active-bg)" : "transparent",
    color: active ? "var(--foreground)" : "var(--muted-foreground)",
    fontSize: 12, fontFamily: "inherit", cursor: "pointer", whiteSpace: "nowrap",
    transition: "border-color 120ms ease, color 120ms ease, background 120ms ease",
    ...extra,
  }}
    onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--foreground)"; e.currentTarget.style.color = "var(--foreground)"; }}
    onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.color = active ? "var(--foreground)" : "var(--muted-foreground)"; }}
  >
    {children}
  </button>
);

// Solid button
const Button = ({ children, onClick, variant = "default", size = "sm", style: extra }) => {
  const h = size === "md" ? 30 : 26;
  const styles = {
    default: { background: "var(--foreground)", color: "var(--background)", border: 0 },
    ghost:   { background: "transparent", color: "var(--foreground)", border: "1px solid var(--border)" },
    accent:  { background: "var(--accent)", color: "var(--accent-foreground)", border: 0 },
  }[variant];
  return (
    <button onClick={onClick} style={{
      display: "inline-flex", alignItems: "center", gap: 6, height: h, padding: "0 10px",
      borderRadius: 6, fontSize: 12.5, fontWeight: 500, cursor: "pointer", fontFamily: "inherit",
      transition: "opacity 120ms ease",
      ...styles, ...extra,
    }}
      onMouseEnter={(e) => e.currentTarget.style.opacity = "0.88"}
      onMouseLeave={(e) => e.currentTarget.style.opacity = "1"}
    >{children}</button>
  );
};

// kbd
const Kbd = ({ children }) => (
  <span style={{
    display: "inline-flex", alignItems: "center", justifyContent: "center",
    minWidth: 18, height: 18, padding: "0 5px", borderRadius: 4,
    background: "var(--card)", border: "1px solid var(--border)",
    fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--muted-foreground)",
  }}>{children}</span>
);

Object.assign(window, {
  StatusIcon, StatusPill, StrategyBadge, ReturnPill,
  ScenarioGauge, ScenarioGaugeBar, ScenarioGaugeDots, ScenarioGaugeSpark,
  ProgressBar, Chip, Button, Kbd, gaugePct,
});
