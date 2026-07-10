const fmt = (v, d = 2) => (v == null || Number.isNaN(v) ? "—" : Number(v).toFixed(d));

export default function MetricsGrid({ result }) {
  const bs = result.brainstorming_methods || result.alternative_methods || {};
  const rg = result.research_grade || {};
  const summary = rg.summary || {};
  const fdc = bs.fixed_distance_circle || {};
  const ptd = bs.projected_tip_distance || {};
  const ia = bs.inscribed_angle || {};
  const tipVal = bs.tip_validation || {};

  const m1 = fdc.median_radius_nm ?? fdc.headline_value ?? fdc.mean_radius_nm;
  const m2 = ptd.median_distance_l_nm ?? ptd.headline_value ?? ptd.mean_distance_l_nm;
  const m3 = ia.median_angle_deg ?? ia.headline_value ?? ia.mean_angle_deg;

  return (
    <section className="metrics-grid">
      <article className="metric-card highlight research-card">
        <span className="metric-label">Osculating circle R</span>
        <span className="metric-value">
          {summary.mean_radius_um != null ? `${fmt(summary.mean_radius_um, 3)} μm` : "—"}
        </span>
        <span className="metric-sub">
          {summary.accepted_count ?? 0} accepted · conf {summary.mean_confidence != null ? `${fmt(summary.mean_confidence * 100, 1)}%` : "—"}
        </span>
      </article>
      <article className="metric-card">
        <span className="metric-label">Method 1 — Median R100</span>
        <span className="metric-value">
          {m1 != null ? `${fmt(m1)} nm` : "—"}
        </span>
        <span className="metric-sub">
          {fdc.count ?? 0} tips · {tipVal.n_accepted ?? "—"}/{tipVal.n_detected_candidates ?? "—"} accepted
        </span>
      </article>
      <article className="metric-card">
        <span className="metric-label">Method 2 — Median l</span>
        <span className="metric-value">
          {m2 != null ? `${fmt(m2)} nm` : "—"}
        </span>
        <span className="metric-sub">{ptd.count ?? 0} tips (separate metric)</span>
      </article>
      <article className="metric-card">
        <span className="metric-label">Method 3 — Median θ100</span>
        <span className="metric-value">
          {m3 != null ? `${fmt(m3)}°` : "—"}
        </span>
        <span className="metric-sub">{ia.count ?? 0} tips (angle, not radius)</span>
      </article>
    </section>
  );
}
