import { useState } from "react";
import { Badge, Button } from "../UI/index.js";
import { CATEGORY_COLORS, LEVEL_COLORS } from "../../constants/index.js";
import { useSubjectContext } from "../../context/SubjectContext.jsx";

export function SubjectCard({ subject }) {
  const { handleDelete, openEdit, openView } = useSubjectContext();
  const [confirm, setConfirm] = useState(false);
  const accent = CATEGORY_COLORS[subject.category] ?? "#6366f1";

  return (
    <article
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-lg)",
        padding: "1.4rem",
        display: "flex", flexDirection: "column", gap: "0.85rem",
        position: "relative", overflow: "hidden",
        transition: "border-color var(--transition), transform var(--transition), box-shadow var(--transition)",
        animation: "cardIn 0.35s ease both",
      }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = "var(--border-muted)"; e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "var(--shadow-card)"; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = "var(--border-subtle)"; e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}
    >
      {/* Accent bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "3px", background: `linear-gradient(90deg,${accent},transparent)` }} />

      {/* Top row */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.5rem" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: "0 0 0.3rem", fontFamily: "var(--font-mono)", fontSize: "0.68rem", color: "var(--text-ghost)", letterSpacing: "0.1em" }}>
            {subject.code}
          </p>
          <h3
            onClick={() => openView(subject)}
            style={{ margin: 0, fontSize: "1rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text-primary)", cursor: "pointer", lineHeight: 1.3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", transition: "color var(--transition)" }}
            onMouseEnter={(e) => e.target.style.color = "#5eead4"}
            onMouseLeave={(e) => e.target.style.color = "var(--text-primary)"}
          >
            {subject.name}
          </h3>
        </div>
        <span style={{ padding: "0.2rem 0.55rem", borderRadius: "5px", fontSize: "0.62rem", fontWeight: 700, fontFamily: "var(--font-display)", letterSpacing: "0.07em", background: subject.active ? "#14532d" : "#1c1917", color: subject.active ? "#4ade80" : "#78716c", flexShrink: 0 }}>
          {subject.active ? "ACTIVE" : "INACTIVE"}
        </span>
      </div>

      {/* Badges */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.4rem" }}>
        <Badge label={subject.category} color={accent} />
        <Badge label={subject.level}    color={LEVEL_COLORS[subject.level]} />
        <Badge label={`${subject.credits} CR`} color="var(--text-muted)" />
      </div>

      {/* Description */}
      <p style={{ margin: 0, fontSize: "0.8rem", color: "var(--text-faint)", fontFamily: "var(--font-mono)", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
        {subject.description || "No description provided."}
      </p>

      {/* Footer */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingTop: "0.75rem", borderTop: "1px solid var(--border-subtle)", gap: "0.5rem" }}>
        <span style={{ fontSize: "0.72rem", color: "var(--text-ghost)", fontFamily: "var(--font-mono)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          👤 {subject.instructor}
        </span>
        <div style={{ display: "flex", gap: "0.4rem", flexShrink: 0 }}>
          {confirm ? (
            <>
              <Button variant="ghost"  size="sm" onClick={() => setConfirm(false)}>Cancel</Button>
              <Button variant="danger" size="sm" onClick={() => handleDelete(subject.id)}>Confirm</Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" onClick={() => openView(subject)} title="View" style={{ color: "var(--text-muted)" }}>⊙</Button>
              <Button variant="ghost" size="sm" onClick={() => openEdit(subject)}  title="Edit" style={{ color: "#38bdf8", borderColor: "#38bdf844" }}>✎</Button>
              <Button variant="ghost" size="sm" onClick={() => setConfirm(true)}   title="Delete" style={{ color: "#f87171", borderColor: "#f8717144" }}>⊗</Button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
