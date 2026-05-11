// PlanListView — table with the killer scenario gauge column
// Linear-style dense rows, hover-reveal chrome, sortable columns

const ListHeader = ({ label, width, align = "left", style }) => (
  <div style={{
    ...(width ? { flex: `0 0 ${width}px` } : { flex: 1 }),
    fontSize: 11, fontWeight: 600, letterSpacing: "0.04em",
    color: "var(--muted-foreground)", textTransform: "uppercase",
    textAlign: align, padding: "0 8px", ...style,
  }}>{label}</div>
);

const PlanRow = ({ plan, gaugeStyle, onSelect, selected, density }) => {
  const [hover, setHover] = React.useState(false);
  const portfolio = PORTFOLIO_BY_ID[plan.portfolioId];
  const rowH = density === "compact" ? 32 : density === "comfortable" ? 44 : 36;
  return (
    <div onClick={() => onSelect(plan.id)}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: "flex", alignItems: "center",
        height: rowH, padding: "0 6px",
        borderRadius: 6, cursor: "pointer",
        background: selected ? "color-mix(in srgb, var(--accent) 10%, transparent)"
                  : hover ? "var(--hover-bg)" : "transparent",
        transition: "background 100ms ease",
        marginBottom: 1,
        position: "relative",
      }}>
      {selected ? <div style={{
        position: "absolute", left: 0, top: 4, bottom: 4, width: 2,
        background: "var(--accent)", borderRadius: 1,
      }}/> : null}

      {/* Status icon (28px) */}
      <div style={{ flex: "0 0 24px", display: "flex", justifyContent: "center" }}>
        <StatusIcon id={plan.status} size={13}/>
      </div>

      {/* PLN-ID */}
      <div style={{ flex: "0 0 64px", padding: "0 8px", fontFamily: "var(--font-mono)", fontSize: 11.5, color: "var(--muted-foreground)" }}>
        {plan.id}
      </div>

      {/* Ticker */}
      <div style={{ flex: "0 0 56px", padding: "0 8px", fontFamily: "var(--font-mono)", fontSize: 12.5, fontWeight: 600 }}>
        {plan.ticker}
      </div>

      {/* Name (flex) */}
      <div style={{ flex: "1 1 220px", padding: "0 8px", fontSize: 13.5, color: "var(--foreground)", overflow: "hidden", whiteSpace: "nowrap", textOverflow: "ellipsis", minWidth: 180 }}>
        {plan.name}
      </div>

      {/* Strategy badge */}
      <div style={{ flex: "0 0 124px", padding: "0 8px", overflow: "hidden" }}>
        {plan.strategyId ? <StrategyBadge id={plan.strategyId}/> : <span style={{ fontSize: 11, color: "var(--muted-foreground)" }}>—</span>}
      </div>

      {/* Scenario gauge */}
      <div style={{ flex: "0 0 152px", padding: "0 8px" }}>
        <ScenarioGauge plan={plan} style={gaugeStyle} width={136}/>
      </div>

      {/* Return */}
      <div style={{ flex: "0 0 92px", padding: "0 8px", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 1 }}>
        <ReturnPill rate={plan.returnRate}/>
        <span style={{ fontSize: 10.5, fontFamily: "var(--font-mono)", color: "var(--muted-foreground)", fontVariantNumeric: "tabular-nums" }}>
          {plan.returnAmount != null ? (plan.returnAmount >= 0 ? "+" : "−") + fmt$(plan.returnAmount) : "—"}
        </span>
      </div>

      {/* Fills progress */}
      <div style={{ flex: "0 0 84px", padding: "0 8px", display: "flex", flexDirection: "column", gap: 3 }}>
        <span style={{ fontSize: 11, fontFamily: "var(--font-mono)", color: "var(--muted-foreground)", fontVariantNumeric: "tabular-nums" }}>
          {plan.fills}/{plan.totalFills || "—"}
        </span>
        <ProgressBar value={plan.progress} width={64}/>
      </div>

      {/* Updated */}
      <div style={{ flex: "0 0 48px", padding: "0 8px", fontSize: 11.5, color: "var(--muted-foreground)", textAlign: "right" }}>
        {plan.updated}
      </div>

      {/* hover chrome (more) */}
      <div style={{ flex: "0 0 22px", display: "flex", justifyContent: "center", opacity: hover ? 1 : 0, transition: "opacity 100ms ease" }}>
        <IconMore size={14} style={{ color: "var(--muted-foreground)" }}/>
      </div>
    </div>
  );
};

const PlanListView = ({ plans, onSelect, selectedId, gaugeStyle, density }) => {
  const [groupBy, setGroupBy] = React.useState("status");
  const [filter, setFilter]   = React.useState("all");

  const filtered = React.useMemo(() => {
    if (filter === "all") return plans;
    if (filter === "active") return plans.filter(p => p.status === "active");
    if (filter === "open")   return plans.filter(p => p.status !== "closed");
    return plans;
  }, [plans, filter]);

  const groups = React.useMemo(() => {
    if (groupBy === "none") return [{ key: "all", label: "All Plans", items: filtered }];
    if (groupBy === "status") {
      return STATUSES
        .map(s => ({ key: s.id, label: s.label, color: s.color, icon: s.icon, items: filtered.filter(p => p.status === s.id) }))
        .filter(g => g.items.length);
    }
    if (groupBy === "portfolio") {
      return PORTFOLIOS
        .map(p => ({ key: p.id, label: p.name, color: p.color, items: filtered.filter(pl => pl.portfolioId === p.id) }))
        .filter(g => g.items.length);
    }
    if (groupBy === "strategy") {
      return STRATEGIES
        .map(s => ({ key: s.id, label: s.name, color: s.color, items: filtered.filter(pl => pl.strategyId === s.id) }))
        .filter(g => g.items.length);
    }
    return [{ key: "all", label: "All", items: filtered }];
  }, [filtered, groupBy]);

  const totalReturn = filtered.reduce((sum, p) => sum + (p.returnAmount || 0), 0);
  const totalInvested = filtered.reduce((sum, p) => sum + (p.totalInvested || 0), 0);

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", overflow: "hidden" }}>
      {/* Filter / group / sort bar */}
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "8px 14px", borderBottom: "1px solid var(--border-subtle)",
        flexShrink: 0,
      }}>
        <Chip><IconFilter size={11}/> Filter</Chip>
        <Chip onClick={() => {
          const order = ["status", "portfolio", "strategy", "none"];
          setGroupBy(order[(order.indexOf(groupBy)+1) % order.length]);
        }} active={groupBy !== "none"}>
          <IconLayers size={11}/> Group: {groupBy}
        </Chip>
        <Chip><IconSort size={11}/> Sort</Chip>
        <div style={{ width: 1, height: 18, background: "var(--border)" }}/>
        <Chip dashed={false} active={filter==="all"}    onClick={()=>setFilter("all")}>All <span style={{opacity:.5}}>{plans.length}</span></Chip>
        <Chip dashed={false} active={filter==="open"}   onClick={()=>setFilter("open")}>Open</Chip>
        <Chip dashed={false} active={filter==="active"} onClick={()=>setFilter("active")}>Active</Chip>
        <div style={{ flex: 1 }}/>
        <span style={{ fontSize: 11.5, color: "var(--muted-foreground)", fontFamily: "var(--font-mono)", fontVariantNumeric: "tabular-nums" }}>
          {filtered.length} plans · {fmt$(totalInvested)} invested · <span style={{ color: totalReturn >= 0 ? "var(--success)" : "var(--destructive)" }}>{totalReturn >= 0 ? "+" : "−"}{fmt$(totalReturn)}</span>
        </span>
      </div>

      {/* Column headers */}
      <div style={{
        display: "flex", alignItems: "center",
        padding: "0 6px", height: 28, flexShrink: 0,
        borderBottom: "1px solid var(--border-subtle)",
        background: "var(--background)",
        minWidth: 880,
      }}>
        <ListHeader label="" width={24}/>
        <ListHeader label="ID" width={64}/>
        <ListHeader label="Ticker" width={56}/>
        <ListHeader label="Plan" style={{ flex: "1 1 220px", minWidth: 180 }}/>
        <ListHeader label="Strategy" width={124}/>
        <ListHeader label="Bear ─ Now ─ Bull" width={152}/>
        <ListHeader label="Return" width={92} align="right"/>
        <ListHeader label="Fills" width={84}/>
        <ListHeader label="Upd" width={48} align="right"/>
        <ListHeader label="" width={22}/>
      </div>

      {/* Groups */}
      <div style={{ flex: 1, overflow: "auto" }}>
        <div style={{ minWidth: 880, padding: "0 6px" }}>
        {groups.map(g => (
          <div key={g.key} style={{ marginBottom: 8 }}>
            <div style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "10px 8px 6px",
              fontSize: 12, fontWeight: 600,
            }}>
              {groupBy === "status" ? <StatusIcon id={g.key} size={12}/> :
                g.color ? <span style={{ width: 8, height: 8, borderRadius: 2, background: g.color }}/> : null}
              <span>{g.label}</span>
              <span style={{ fontSize: 11, color: "var(--muted-foreground)", fontWeight: 400, fontVariantNumeric: "tabular-nums" }}>{g.items.length}</span>
              <div style={{ flex: 1 }}/>
              <IconPlus size={12} style={{ color: "var(--muted-foreground)", cursor: "pointer", opacity: 0.6 }}/>
            </div>
            {g.items.map(p => (
              <PlanRow key={p.id} plan={p} gaugeStyle={gaugeStyle} density={density}
                onSelect={onSelect} selected={selectedId === p.id}/>
            ))}
          </div>
        ))}
        </div>
      </div>
    </div>
  );
};

window.PlanListView = PlanListView;
