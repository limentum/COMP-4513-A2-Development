/**
 * @file ConfirmModal.jsx
 * Reusable confirmation modal dialog.
 */

import { Button, Modal } from 'react-bootstrap';

/**
 * Confirmation modal component.
 * @param {object} props
 * @param {boolean} props.show - Whether the modal is open.
 * @param {string} props.title - Dialog heading.
 * @param {string} props.message - Confirmation prompt text.
 * @param {string} [props.confirmLabel="Confirm"] - Text for the confirm button.
 * @param {string} [props.confirmVariant="danger"] - Bootstrap button variant for confirm button.
 * @param {() => void} props.onConfirm - Callback when user confirms.
 * @param {() => void} props.onCancel - Callback when user cancels or dismisses.
 */
function ConfirmModal({
  show,
  title,
  message,
  confirmLabel = 'Confirm',
  confirmVariant = 'danger',
  onConfirm,
  onCancel,
}) {
  return (
    <Modal show={show} onHide={onCancel} centered size="sm" aria-labelledby="confirm-modal-title">
      <Modal.Header closeButton>
        <Modal.Title id="confirm-modal-title" className="h5 fw-bold">
          {title}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>{message}</Modal.Body>

      <Modal.Footer>
        <Button variant="outline-secondary" size="sm" onClick={onCancel}>
          Cancel
        </Button>
        <Button variant={confirmVariant} size="sm" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ConfirmModal;
