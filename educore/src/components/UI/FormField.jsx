export function FormField({ label, required, error, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
      <label style={{
        fontSize: "0.72rem", fontWeight: 600,
        color: "var(--text-ghost)",
        textTransform: "uppercase", letterSpacing: "0.08em",
        fontFamily: "var(--font-display)",
        display: "flex", gap: "0.25rem", alignItems: "center",
      }}>
        {label}
        {required && <span style={{ color: "#f59e0b" }}>*</span>}
      </label>
      {children}
      {error && (
        <p role="alert" style={{ margin: 0, fontSize: "0.73rem", color: "#f87171", fontFamily: "var(--font-mono)" }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

export const inputStyle = (hasError = false) => ({
  width: "100%",
  background: "var(--bg-input)",
  border: `1.5px solid ${hasError ? "#dc2626" : "var(--border-subtle)"}`,
  borderRadius: "var(--radius-sm)",
  padding: "0.6rem 0.85rem",
  color: "var(--text-primary)",
  fontSize: "0.875rem",
  fontFamily: "var(--font-mono)",
  outline: "none",
  transition: "border-color var(--transition)",
  boxSizing: "border-box",
});
