import { Modal } from "../UI/index.js";
import { SubjectForm }   from "./SubjectForm.jsx";
import { SubjectDetail } from "./SubjectDetail.jsx";
import { useSubjectContext } from "../../context/SubjectContext.jsx";
import { MODAL_MODES } from "../../constants/index.js";

export function SubjectModals() {
  const { modal, handleCreate, handleUpdate } = useSubjectContext();
  const { isOpen, payload, close } = modal;

  return (
    <>
      {/* Create */}
      <Modal open={isOpen(MODAL_MODES.CREATE)} title="Create New Subject" onClose={close}>
        <SubjectForm onSubmit={handleCreate} onCancel={close} submitLabel="Create Subject" />
      </Modal>

      {/* Edit */}
      <Modal open={isOpen(MODAL_MODES.EDIT)} title="Edit Subject" onClose={close}>
        {payload && (
          <SubjectForm
            initial={payload}
            onSubmit={(data) => handleUpdate(payload.id, data)}
            onCancel={close}
            submitLabel="Save Changes"
          />
        )}
      </Modal>

      {/* View */}
      <Modal open={isOpen(MODAL_MODES.VIEW)} title="Subject Details" onClose={close} maxWidth="520px">
        {payload && <SubjectDetail subject={payload} onClose={close} />}
      </Modal>
    </>
  );
}
