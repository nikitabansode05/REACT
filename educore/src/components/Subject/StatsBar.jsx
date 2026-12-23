import { useSubjectContext } from "../../context/SubjectContext.jsx";

const STAT_CONFIG = [
  { key: "total",        label: "Total Subjects", icon: "◈", color: "#6366f1" },
  { key: "active",       label: "Active",          icon: "◉", color: "#22c55e" },
  { key: "categories",   label: "Categories",      icon: "◍", color: "#f59e0b" },
  { key: "totalCredits", label: "Total Credits",   icon: "◎", color: "#0ea5e9" },
];

export function StatsBar() {
  const { stats } = useSubjectContext();
  return (
    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
      gap: "1rem", marginBottom: "1.75rem",
    }}>
      {STAT_CONFIG.map(({ key, label, icon, color }) => (
        <div key={key} style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-lg)",
          padding: "1.1rem 1.25rem",
          position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg,${color},transparent)` }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.6rem" }}>
            <span style={{ fontSize: "0.68rem", color: "var(--text-ghost)", fontFamily: "var(--font-display)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              {label}
            </span>
            <span style={{ color, fontSize: "1rem" }}>{icon}</span>
          </div>
          <p style={{ margin: 0, fontSize: "2rem", fontFamily: "var(--font-display)", fontWeight: 800, color, lineHeight: 1 }}>
            {stats[key]}
          </p>
        </div>
      ))}
    </div>
  );
}
