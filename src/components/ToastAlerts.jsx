/**
 * @file ToastAlerts.jsx
 * Toast notifications for cart additions, removals, and checkout.
 */

import { Toast, ToastContainer } from 'react-bootstrap';

/**
 * Renders toast messages.
 * @param {object} props
 * @param {Array<{id: number, title: string, message: string, variant?: string}>} props.toasts
 * @param {(id: number) => void} props.onClose - Removes a toast by id.
 */
function ToastAlerts({ toasts, onClose }) {
  return (
    <ToastContainer position="bottom-end" className="p-3 position-fixed" style={{ zIndex: 1080 }}>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          bg={toast.variant || 'dark'}
          onClose={() => onClose(toast.id)}
          delay={3200}
          autohide
          className="text-white shadow"
        >
          <Toast.Header closeButton>
            <strong className="me-auto">{toast.title}</strong>
          </Toast.Header>
          <Toast.Body>{toast.message}</Toast.Body>
        </Toast>
      ))}
    </ToastContainer>
  );
}

export default ToastAlerts;
