import { SubjectCard } from "./SubjectCard.jsx";
import { useSubjectContext } from "../../context/SubjectContext.jsx";

export function SubjectGrid() {
  const { filteredSubjects, openCreate } = useSubjectContext();

  if (filteredSubjects.length === 0) {
    return (
      <div style={{ textAlign: "center", padding: "6rem 2rem", color: "var(--border-muted)" }}>
        <p style={{ fontSize: "3.5rem", margin: "0 0 1rem", lineHeight: 1 }}>◌</p>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "1.1rem", fontWeight: 700, color: "var(--text-ghost)", margin: "0 0 0.5rem" }}>
          No subjects found
        </p>
        <p style={{ fontSize: "0.85rem", color: "var(--border-muted)", margin: "0 0 1.5rem", fontFamily: "var(--font-mono)" }}>
          Try adjusting your filters or create a new subject.
        </p>
        <button
          onClick={openCreate}
          style={{ background: "var(--border-subtle)", border: "1px solid var(--border-muted)", color: "var(--text-muted)", padding: "0.6rem 1.25rem", borderRadius: "var(--radius-md)", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: "0.875rem", cursor: "pointer" }}
        >
          ⊕ Create First Subject
        </button>
      </div>
    );
  }

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: "1.1rem" }}>
      {filteredSubjects.map((subject) => (
        <SubjectCard key={subject.id} subject={subject} />
      ))}
    </div>
  );
}
