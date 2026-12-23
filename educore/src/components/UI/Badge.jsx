export function Badge({ label, color }) {
  return (
    <span style={{
      padding: "0.2rem 0.6rem",
      borderRadius: "5px",
      fontSize: "0.7rem",
      fontWeight: 700,
      fontFamily: "var(--font-display)",
      letterSpacing: "0.06em",
      background: color + "22",
      color,
      border: `1px solid ${color}44`,
      display: "inline-flex",
      alignItems: "center",
      whiteSpace: "nowrap",
    }}>
      {label}
    </span>
  );
}
