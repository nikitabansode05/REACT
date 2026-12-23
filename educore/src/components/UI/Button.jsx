const VARIANTS = {
  primary:   { background: "linear-gradient(135deg,var(--accent-teal),var(--accent-cyan))", border: "none", color: "#fff" },
  secondary: { background: "var(--border-subtle)", border: "1px solid var(--border-muted)", color: "var(--text-muted)" },
  danger:    { background: "#7f1d1d", border: "1px solid #991b1b", color: "#f87171" },
  ghost:     { background: "transparent", border: "1px solid var(--border-subtle)", color: "var(--text-muted)" },
};

const SIZES = {
  sm: { padding: "0.3rem 0.65rem", fontSize: "0.78rem" },
  md: { padding: "0.6rem 1.1rem",  fontSize: "0.875rem" },
  lg: { padding: "0.75rem 1.5rem", fontSize: "1rem" },
};

export function Button({
  children, onClick, variant = "primary", size = "md",
  fullWidth = false, disabled = false, title, style: extra = {},
}) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={title}
      style={{
        ...VARIANTS[variant],
        ...SIZES[size],
        width: fullWidth ? "100%" : "auto",
        borderRadius: "var(--radius-md)",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        letterSpacing: "0.04em",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.5 : 1,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.4rem",
        transition: "opacity var(--transition)",
        ...extra,
      }}
      onMouseEnter={(e) => { if (!disabled) e.currentTarget.style.opacity = "0.85"; }}
      onMouseLeave={(e) => { if (!disabled) e.currentTarget.style.opacity = "1"; }}
    >
      {children}
    </button>
  );
}
