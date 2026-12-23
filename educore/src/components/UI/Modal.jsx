import { useEffect } from "react";
import { Button } from "./Button.jsx";

export function Modal({ open, title, onClose, children, maxWidth = "560px" }) {
  useEffect(() => {
    if (!open) return;
    const h = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      role="dialog" aria-modal="true"
      style={{
        position: "fixed", inset: 0,
        background: "rgba(2,6,23,0.8)",
        backdropFilter: "blur(7px)",
        zIndex: 1000,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "1rem",
        animation: "fadeIn 0.2s ease",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--bg-surface)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "var(--radius-xl)",
          width: "100%", maxWidth,
          maxHeight: "90vh",
          display: "flex", flexDirection: "column",
          boxShadow: "var(--shadow-modal)",
          animation: "modalIn 0.25s cubic-bezier(0.34,1.56,0.64,1)",
        }}
      >
        {/* Header */}
        <div style={{
          padding: "1.25rem 1.75rem",
          borderBottom: "1px solid var(--border-subtle)",
          display: "flex", justifyContent: "space-between", alignItems: "center",
          flexShrink: 0,
        }}>
          <h2 style={{ margin: 0, fontSize: "1.05rem", fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--text-primary)", letterSpacing: "0.02em" }}>
            {title}
          </h2>
          <Button variant="ghost" size="sm" onClick={onClose} title="Close (Esc)"
            style={{ width: "32px", height: "32px", padding: 0, borderRadius: "8px" }}>
            ✕
          </Button>
        </div>

        {/* Body */}
        <div style={{ padding: "1.75rem", overflowY: "auto", flex: 1 }}>
          {children}
        </div>
      </div>
    </div>
  );
}
