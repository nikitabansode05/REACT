import React, { createContext, useContext } from "react";
import { useSubjects } from "../hooks/useSubjects";
import { useToast } from "../hooks/useToast";
import { useModal } from "../hooks/useModal";
import { MODAL_MODES } from "../constants";

const SubjectContext = createContext(null);

/**
 * SubjectProvider — wraps the app and provides all subject-related state
 * and actions via context.
 */
export function SubjectProvider({ children }) {
  const subjectStore = useSubjects();
  const toast = useToast();
  const modal = useModal();

  // ── Composed actions (CRUD + toast + modal orchestration) ─────────────────
  const handleCreate = (formData) => {
    subjectStore.createSubject(formData);
    modal.close();
    toast.success("Subject created successfully");
  };

  const handleUpdate = (id, formData) => {
    subjectStore.updateSubject(id, formData);
    modal.close();
    toast.success("Subject updated successfully");
  };

  const handleDelete = (id) => {
    subjectStore.deleteSubject(id);
    toast.error("Subject deleted");
  };

  const handleToggleActive = (id) => {
    subjectStore.toggleActive(id);
    toast.info("Subject status updated");
  };

  const openCreate = () => modal.open(MODAL_MODES.CREATE);
  const openEdit = (subject) => modal.open(MODAL_MODES.EDIT, subject);
  const openView = (subject) => modal.open(MODAL_MODES.VIEW, subject);

  return (
    <SubjectContext.Provider
      value={{
        ...subjectStore,
        toast,
        modal,
        // Composed handlers
        handleCreate,
        handleUpdate,
        handleDelete,
        handleToggleActive,
        // Modal openers
        openCreate,
        openEdit,
        openView,
      }}
    >
      {children}
    </SubjectContext.Provider>
  );
}

/**
 * useSubjectContext — typed hook to consume SubjectContext.
 * Throws if used outside of SubjectProvider.
 */
export function useSubjectContext() {
  const ctx = useContext(SubjectContext);
  if (!ctx) {
    throw new Error("useSubjectContext must be used within a SubjectProvider");
  }
  return ctx;
}
