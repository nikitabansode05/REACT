import { useState, useCallback } from "react";

export function useModal() {
  const [mode,    setMode]    = useState(null);
  const [payload, setPayload] = useState(null);

  const open = useCallback((m, data = null) => {
    setMode(m);
    setPayload(data);
  }, []);

  const close = useCallback(() => {
    setMode(null);
    setPayload(null);
  }, []);

  return { mode, payload, open, close, isOpen: (m) => mode === m };
}
