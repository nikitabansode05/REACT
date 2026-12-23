import { TOAST_TYPES } from "../../constants/index.js";

const STYLES = {
  [TOAST_TYPES.SUCCESS]: { bg: "#0d9488", icon: "✓" },
  [TOAST_TYPES.ERROR]:   { bg: "#dc2626", icon: "✕" },
  [TOAST_TYPES.INFO]:    { bg: "#1e40af", icon: "ℹ" },
};

function ToastItem({ toast, onRemove }) {
  const { bg, icon } = STYLES[toast.type] ?? STYLES.success;
  return (
    <div
      role="alert"
      onClick={() => onRemove(toast.id)}
      style={{
        background: bg, color: "#fff",
        padding: "0.85rem 1.2rem",
        borderRadius: "var(--radius-md)",
        fontSize: "0.875rem",
        fontFamily: "var(--font-mono)",
        cursor: "pointer",
        boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
        maxWidth: "340px",
        animation: "slideUp 0.3s ease",
        display: "flex", alignItems: "center", gap: "0.6rem",
        userSelect: "none",
      }}
    >
      <span>{icon}</span>
      {toast.message}
    </div>
  );
}

export function ToastContainer({ toasts, onRemove }) {
  if (!toasts.length) return null;
  return (
    <div
      aria-live="polite"
      style={{
        position: "fixed", bottom: "2rem", right: "2rem",
        zIndex: 9999,
        display: "flex", flexDirection: "column", gap: "0.75rem",
        pointerEvents: "none",
      }}
    >
      {toasts.map((t) => (
        <div key={t.id} style={{ pointerEvents: "auto" }}>
          <ToastItem toast={t} onRemove={onRemove} />
        </div>
      ))}
    </div>
  );
}
