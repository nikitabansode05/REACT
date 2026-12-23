export function Toggle({ checked, onChange, label }) {
  return (
    <label style={{
      display: "flex", alignItems: "center", gap: "0.65rem",
      cursor: "pointer", fontSize: "0.875rem",
      color: "var(--text-muted)", fontFamily: "var(--font-mono)",
      userSelect: "none",
    }}>
      <div
        role="switch" aria-checked={checked} tabIndex={0}
        onClick={onChange}
        onKeyDown={(e) => (e.key === " " || e.key === "Enter") && onChange()}
        style={{
          width: "40px", height: "22px", borderRadius: "11px",
          background: checked ? "var(--accent-teal)" : "var(--border-subtle)",
          border: "1.5px solid var(--border-muted)",
          position: "relative",
          transition: "background var(--transition)",
          flexShrink: 0, cursor: "pointer",
        }}
      >
        <div style={{
          position: "absolute", top: "2px",
          left: checked ? "18px" : "2px",
          width: "14px", height: "14px",
          borderRadius: "50%", background: "#fff",
          transition: "left var(--transition)",
          boxShadow: "0 1px 3px rgba(0,0,0,0.3)",
        }} />
      </div>
      {label}
    </label>
  );
}
