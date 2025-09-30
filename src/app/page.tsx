"use client"

import { useEffect, useState } from "react"

type Trend = {
  id: string
  title: string
  short: string
  detail: string
}

const TRENDS: Trend[] = [
  {
    id: "multimodal",
    title: "Multimodal AI",
    short: "Text, images, audio & sensors together",
    detail:
      "By 2030 AI systems will routinely process and combine text, images, audio, and sensor data — enabling richer assistants, real-time perception and end-to-end automation in many domains.",
  },
  {
    id: "robotics",
    title: "Robotics in the real world",
    short: "Autonomous robots & edge AI",
    detail:
      "Robots and drones powered by on-device (edge) AI will take on logistics, inspection, caregiving and limited household tasks with increasing safety and autonomy.",
  },
  {
    id: "research",
    title: "Accelerated Research",
    short: "Faster drug & materials discovery",
    detail:
      "AI will dramatically accelerate scientific discovery — proposing molecules, optimizing experiments and reducing time-to-result across pharma, energy and material science.",
  },
  {
    id: "automation",
    title: "White-collar automation",
    short: "AI assists or automates many desk jobs",
    detail:
      "Tasks in finance, law, marketing and software development will be heavily augmented — many routine jobs will be automated, while new roles emerge around AI supervision and integration.",
  },
  {
    id: "ethics",
    title: "Governance & ethics",
    short: "Regulation, safety & standards",
    detail:
      "Regulation, safety standards and governance models will become central — balancing innovation with privacy, fairness and misuse prevention.",
  },
]

export default function AIPredictionsPage() {
  const [year, setYear] = useState<number>(2025)
  const [pakistanMode, setPakistanMode] = useState<boolean>(false)
  const years = [2025, 2026, 2027, 2028, 2029, 2030]

  // small animation hook to demonstrate subtle pulsing on year change
  useEffect(() => {
    // no-op placeholder if you later want effects
  }, [year])

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div style={styles.logo}>Ali Ahmad — AI 2030</div>
        <div style={styles.controls}>
          <label style={styles.switchLabel}>
            <input
              type="checkbox"
              checked={pakistanMode}
              onChange={(e) => setPakistanMode(e.target.checked)}
            />
            <span style={{ marginLeft: 8 }}>{pakistanMode ? "Pakistan View" : "Global View"}</span>
          </label>
        </div>
      </header>

      <section style={styles.hero}>
        <h1 style={styles.h1}>AI by 2030 — What to Expect</h1>
        <p style={styles.lead}>
          Short, practical forecast of major AI trends up to <strong>2030</strong>. Switch to
          Pakistan-specific impacts using the toggle on the top-right.
        </p>

        <div style={styles.timeline}>
          <div style={styles.timelineLabel}>Timeline</div>
          <div style={styles.years}>
            {years.map((y) => (
              <button
                key={y}
                onClick={() => setYear(y)}
                style={{
                  ...styles.yearBtn,
                  ...(y === year ? styles.yearBtnActive : {}),
                }}
                aria-pressed={y === year}
              >
                {y}
              </button>
            ))}
          </div>
          <div style={styles.yearNote}>Selected year: <strong>{year}</strong></div>
        </div>
      </section>

      <section style={styles.grid}>
        <article style={styles.cardLarge}>
          <h2 style={styles.cardH2}>Overview — {pakistanMode ? "Pakistan Focus" : "Global Focus"}</h2>
          <p style={styles.cardP}>
            {pakistanMode
              ? `By ${year}, Pakistan will increasingly use AI in agriculture, healthcare triage, education tools and early-stage fintech automation. Adoption will be uneven — big cities and startups will lead while rural areas adapt slower due to infrastructure. Local data, language support (Urdu/Punjabi), and affordable edge devices will be key.`
              : `By ${year}, AI will be more capable and integrated across work and daily life. Expect accelerated automation, multimodal assistants, industry-specific robots, and important governance/ethical debates. The pace varies by industry and region.`}
          </p>

          <div style={{ marginTop: 12 }}>
            <strong>Key outcomes by {year}:</strong>
            <ul>
              <li>More automation of routine tasks</li>
              <li>Better multimodal assistants (text+vision+audio)</li>
              <li>Faster scientific workflows & discovery</li>
              <li>Growing need for regulation and safety</li>
            </ul>
          </div>
        </article>

        <aside style={styles.side}>
          <h3 style={styles.sideH3}>Highlighted Trend</h3>
          <div style={styles.trendBox}>
            {TRENDS.map((t, i) => (
              <div key={t.id} style={styles.trendRow}>
                <div style={styles.trendIndex}>{i + 1}</div>
                <div>
                  <div style={styles.trendTitle}>{t.title}</div>
                  <div style={styles.trendShort}>{t.short}</div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section style={styles.detailsSection}>
        <h3 style={styles.h3}>Deep Dive</h3>
        <div style={styles.detailGrid}>
          {TRENDS.map((t) => (
            <div key={t.id} style={styles.detailCard}>
              <h4 style={styles.detailTitle}>{t.title}</h4>
              <p style={styles.detailText}>{t.detail}</p>
              <p style={styles.when}><strong>Expected by:</strong> {estimateForTrend(t.id)}</p>

              <div style={styles.impact}>
                <strong>Impact ({pakistanMode ? "Pakistan" : "Global"}):</strong>
                <p style={{ marginTop: 6 }}>
                  {pakistanMode ? impactPakistan(t.id, year) : impactGlobal(t.id, year)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={styles.footer}>
        <div>© {new Date().getFullYear()} Ali Ahmad — AI 2030 Forecast</div>
        <div style={{ fontSize: 12, color: "#98a0a8", marginTop: 6 }}>
          Note: Predictions are illustrative — not guaranteed. Use for planning & discussion.
        </div>
      </footer>
    </main>
  )
}

/* Utility functions (simple heuristics for the demo) */
function estimateForTrend(id: string) {
  switch (id) {
    case "multimodal":
      return "2025–2028 (mainstream by 2028–2030)"
    case "robotics":
      return "2026–2030 (gradual rollout in industry)"
    case "research":
      return "2025–2030 (accelerating now)"
    case "automation":
      return "2025–2030 (widespread augmentation)"
    case "ethics":
      return "2024–2030 (ongoing and intensifying)"
    default:
      return "2025–2030"
  }
}

function impactGlobal(id: string, year: number) {
  // very simple human-readable heuristics
  const progress = year - 2024
  switch (id) {
    case "multimodal":
      return progress >= 4
        ? "Widely deployed in consumer & enterprise assistants."
        : "Early deployments; rapid progress in research labs."
    case "robotics":
      return progress >= 5
        ? "Autonomous robots common in logistics and inspection."
        : "Niche industrial and pilot deployments."
    case "research":
      return progress >= 3
        ? "AI reduces R&D time significantly in many fields."
        : "Tooling improves, but domain validation ongoing."
    case "automation":
      return progress >= 4
        ? "Major productivity gains; many routine jobs automated."
        : "Strong augmentation; partial automation in many roles."
    case "ethics":
      return "Regulation and governance increasingly important; patchy global coordination."
    default:
      return "Moderate impact"
  }
}

function impactPakistan(id: string, year: number) {
  const progress = year - 2024
  switch (id) {
    case "multimodal":
      return progress >= 5
        ? "Better Urdu language tools and multimodal apps in cities."
        : "Improvements focused on startups and research groups; national coverage limited."
    case "robotics":
      return progress >= 6
        ? "Industrial automation and drones in agriculture/inspection grow."
        : "Slow adoption; mainly imports and pilots."
    case "research":
      return progress >= 3
        ? "Local researchers use AI-assisted tools; collaborations with international labs."
        : "Early adopters in universities and startups."
    case "automation":
      return progress >= 4
        ? "SMEs adopt automation tools; customer support and fintech see gains."
        : "Mainly pilot projects, pockets of automation in big firms."
    case "ethics":
      return "Policy discussions begin; need for data governance and local regulation becomes clear."
    default:
      return "Localized, gradual impact"
  }
}

/* Inline styles to avoid dependency on external CSS */
const styles: Record<string, React.CSSProperties> = {
  page: {
    fontFamily:
      'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
    color: "#0b1220",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "linear-gradient(180deg,#f8fafc,#eef2f7)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "18px 28px",
    borderBottom: "1px solid rgba(11,17,32,0.06)",
    background: "rgba(255,255,255,0.8)",
    backdropFilter: "blur(6px)",
    position: "sticky",
    top: 0,
    zIndex: 50,
  },
  logo: { fontWeight: 800, fontSize: 18, color: "#0f1724" },
  controls: { display: "flex", alignItems: "center", gap: 12 },
  hero: { padding: "36px 28px", textAlign: "center" },
  h1: { fontSize: 32, margin: 0, lineHeight: 1.05 },
  lead: { marginTop: 12, color: "#334155", maxWidth: 820, marginLeft: "auto", marginRight: "auto" },
  timeline: { marginTop: 20, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 },
  timelineLabel: { color: "#64748b", fontSize: 13, fontWeight: 700 },
  years: { display: "flex", gap: 8, flexWrap: "wrap" },
  yearBtn: {
    padding: "8px 12px",
    borderRadius: 8,
    border: "1px solid rgba(11,17,32,0.06)",
    background: "white",
    cursor: "pointer",
  },
  yearBtnActive: { background: "#0ea5a4", color: "white", border: "1px solid rgba(0,0,0,0.06)" },
  yearNote: { color: "#475569", fontSize: 13 },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 320px",
    gap: 20,
    alignItems: "start",
    padding: "20px 28px",
  },
  cardLarge: {
    padding: 18,
    borderRadius: 12,
    background: "white",
    boxShadow: "0 6px 20px rgba(12,20,40,0.06)",
  },
  cardH2: { margin: 0, fontSize: 20 },
  cardP: { color: "#334155", marginTop: 10, lineHeight: 1.6 },

  side: {},
  sideH3: { marginBottom: 8 },
  trendBox: {
    padding: 12,
    borderRadius: 10,
    background: "linear-gradient(180deg,#ffffff,#f8fafc)",
    boxShadow: "0 6px 18px rgba(12,20,40,0.04)",
  },
  trendRow: { display: "flex", gap: 12, marginBottom: 12, alignItems: "center" },
  trendIndex: {
    background: "#e6f8f6",
    color: "#065f54",
    width: 34,
    height: 34,
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
  },
  trendTitle: { fontWeight: 700 },
  trendShort: { fontSize: 13, color: "#475569" },

  detailsSection: { padding: "16px 28px" },
  h3: { margin: 0, fontSize: 18, marginBottom: 12 },
  detailGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 12 },
  detailCard: {
    background: "white",
    padding: 14,
    borderRadius: 10,
    boxShadow: "0 6px 20px rgba(12,20,40,0.04)",
  },
  detailTitle: { margin: 0, fontSize: 16 },
  detailText: { marginTop: 8, color: "#334155", lineHeight: 1.5 },
  when: { marginTop: 10, color: "#64748b", fontSize: 13 },
  impact: { marginTop: 10 },

  footer: {
    marginTop: "auto",
    padding: "24px 28px",
    textAlign: "center",
    color: "#475569",
    borderTop: "1px solid rgba(11,17,32,0.04)",
    background: "white",
  },
}
