import React, { createContext, useContext } from "react";
import { useSubjects } from "../hooks/useSubjects.js";
import { useToast }    from "../hooks/useToast.js";
import { useModal }    from "../hooks/useModal.js";
import { MODAL_MODES } from "../constants/index.js";

const SubjectContext = createContext(null);

export function SubjectProvider({ children }) {
  const store = useSubjects();
  const toast = useToast();
  const modal = useModal();

  /* Composed CRUD + side-effects */
  const handleCreate = (formData) => {
    store.createSubject(formData);
    modal.close();
    toast.success("Subject created successfully");
  };

  const handleUpdate = (id, formData) => {
    store.updateSubject(id, formData);
    modal.close();
    toast.success("Subject updated successfully");
  };

  const handleDelete = (id) => {
    store.deleteSubject(id);
    toast.error("Subject deleted");
  };

  const handleToggleActive = (id) => {
    store.toggleActive(id);
    toast.info("Subject status updated");
  };

  /* Modal openers */
  const openCreate = ()           => modal.open(MODAL_MODES.CREATE);
  const openEdit   = (subject)    => modal.open(MODAL_MODES.EDIT,   subject);
  const openView   = (subject)    => modal.open(MODAL_MODES.VIEW,   subject);

  return (
    <SubjectContext.Provider value={{
      ...store, toast, modal,
      handleCreate, handleUpdate, handleDelete, handleToggleActive,
      openCreate, openEdit, openView,
    }}>
      {children}
    </SubjectContext.Provider>
  );
}

export function useSubjectContext() {
  const ctx = useContext(SubjectContext);
  if (!ctx) throw new Error("useSubjectContext must be used within SubjectProvider");
  return ctx;
}
