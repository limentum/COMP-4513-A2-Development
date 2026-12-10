/**
 * @file LoadingSpinner.jsx
 * Centered loading animation displayed while product data is fetched from DummyJSON.
 */

import { Spinner } from 'react-bootstrap';

/**
 * Displays a centered spinner.
 * @param {object} props
 * @param {string} [props.message="Loading products..."] - Status text shown below spinner.
 */
function LoadingSpinner({ message = 'Loading products...' }) {
  return (
    <div
      className="d-flex flex-column align-items-center justify-content-center py-5 my-4"
      role="status"
      aria-live="polite"
    >
      <Spinner animation="border" variant="primary" style={{ width: '2.75rem', height: '2.75rem' }} />
      <p className="mt-3 text-muted fw-medium mb-0">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
