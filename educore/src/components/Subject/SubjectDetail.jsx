import { Badge, Button } from "../UI/index.js";
import { CATEGORY_COLORS, LEVEL_COLORS } from "../../constants/index.js";
import { formatDate } from "../../utils/index.js";
import { useSubjectContext } from "../../context/SubjectContext.jsx";

function DetailRow({ label, value }) {
  return (
    <div style={{ background: "var(--bg-input)", border: "1px solid var(--border-subtle)", borderRadius: "var(--radius-sm)", padding: "0.85rem 1rem" }}>
      <p style={{ margin: "0 0 0.25rem", fontSize: "0.68rem", color: "var(--text-ghost)", fontFamily: "var(--font-display)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.08em" }}>{label}</p>
      <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--text-secondary)", fontFamily: "var(--font-mono)", lineHeight: 1.6 }}>{value || "—"}</p>
    </div>
  );
}

export function SubjectDetail({ subject, onClose }) {
  const { openEdit, handleDelete } = useSubjectContext();
  if (!subject) return null;

  const accent = CATEGORY_COLORS[subject.category] ?? "#6366f1";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: "0 0 0.35rem", fontFamily: "var(--font-mono)", fontSize: "0.72rem", color: "var(--text-ghost)", letterSpacing: "0.1em" }}>{subject.code}</p>
          <h2 style={{ margin: 0, fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "1.35rem", color: "var(--text-primary)", lineHeight: 1.2 }}>{subject.name}</h2>
        </div>
        <span style={{ padding: "0.25rem 0.65rem", borderRadius: "6px", fontSize: "0.68rem", fontWeight: 700, fontFamily: "var(--font-display)", letterSpacing: "0.07em", background: subject.active ? "#14532d" : "#1c1917", color: subject.active ? "#4ade80" : "#78716c", flexShrink: 0 }}>
          {subject.active ? "ACTIVE" : "INACTIVE"}
        </span>
      </div>

      {/* Badges */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
        <Badge label={subject.category}           color={accent} />
        <Badge label={subject.level}              color={LEVEL_COLORS[subject.level]} />
        <Badge label={`${subject.credits} Credits`} color="var(--text-muted)" />
      </div>

      <DetailRow label="Instructor"  value={subject.instructor} />
      <DetailRow label="Description" value={subject.description} />
      <DetailRow label="Created"     value={formatDate(subject.createdAt)} />
      {subject.updatedAt && <DetailRow label="Last Updated" value={formatDate(subject.updatedAt)} />}

      {/* Actions */}
      <div style={{ display: "flex", gap: "0.75rem", paddingTop: "0.5rem", borderTop: "1px solid var(--border-subtle)" }}>
        <Button variant="danger" size="sm" onClick={() => { handleDelete(subject.id); onClose(); }}>⊗ Delete</Button>
        <div style={{ flex: 1 }} />
        <Button variant="secondary" onClick={onClose}>Close</Button>
        <Button variant="primary"   onClick={() => openEdit(subject)}>✎ Edit</Button>
      </div>
    </div>
  );
}
