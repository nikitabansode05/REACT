import { Button } from "../UI/index.js";
import { useSubjectContext } from "../../context/SubjectContext.jsx";

export function Header() {
  const { openCreate } = useSubjectContext();
  return (
    <header style={{
      background: "var(--bg-raised)",
      borderBottom: "1px solid var(--border-subtle)",
      padding: "0 2rem",
      position: "sticky", top: 0, zIndex: 100,
    }}>
      <div style={{
        maxWidth: "1280px", margin: "0 auto",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "64px",
      }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
          <div style={{
            width: "38px", height: "38px", borderRadius: "10px",
            background: "linear-gradient(135deg,var(--accent-teal),var(--accent-cyan))",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: "1.15rem", flexShrink: 0,
          }}>◈</div>
          <div>
            <h1 style={{ margin: 0, fontSize: "1rem", fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "0.04em" }}>
              EduCore
            </h1>
            <p style={{ margin: 0, fontSize: "0.62rem", color: "var(--text-ghost)", letterSpacing: "0.1em", fontFamily: "var(--font-display)" }}>
              SUBJECT MANAGEMENT SYSTEM
            </p>
          </div>
        </div>

        <Button onClick={openCreate}>⊕ New Subject</Button>
      </div>
    </header>
  );
}
