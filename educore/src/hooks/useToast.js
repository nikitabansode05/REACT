import { useState, useCallback } from "react";
import { generateId } from "../utils/index.js";
import { TOAST_TYPES } from "../constants/index.js";

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const add = useCallback((message, type = TOAST_TYPES.SUCCESS) => {
    const id = generateId();
    setToasts((p) => [...p, { id, message, type }]);
    setTimeout(() => setToasts((p) => p.filter((t) => t.id !== id)), 3500);
  }, []);

  const remove = useCallback((id) =>
    setToasts((p) => p.filter((t) => t.id !== id)), []);

  return {
    toasts,
    remove,
    success: (msg) => add(msg, TOAST_TYPES.SUCCESS),
    error:   (msg) => add(msg, TOAST_TYPES.ERROR),
    info:    (msg) => add(msg, TOAST_TYPES.INFO),
  };
}
