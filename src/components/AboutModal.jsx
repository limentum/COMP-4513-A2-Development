/**
 * @file AboutModal.jsx
 * Modal dialog displaying project overview, stack, author info, repo link, and attributions.
 */

import { Badge, Button, Col, Modal, Row } from 'react-bootstrap';

const TECH_STACK = [
  'React 19',
  'Vite',
  'React Bootstrap',
  'Bootstrap 5',
  'React Router (HashRouter)',
  'DummyJSON API',
];

/**
 * About Us dialog component.
 * @param {object} props
 * @param {boolean} props.show - Controls modal visibility.
 * @param {() => void} props.onHide - Callback when modal is closed.
 */
function AboutModal({ show, onHide }) {
  return (
    <Modal show={show} onHide={onHide} centered size="lg" aria-labelledby="about-modal-title">
      <Modal.Header closeButton>
        <Modal.Title id="about-modal-title" className="fw-bold">
          About Northstar Goods
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-4">
        <section className="mb-4">
          <h6 className="text-uppercase text-muted small fw-bold mb-2">Project Overview</h6>
          <p className="mb-0 text-body">
            Northstar Goods is a single-page e-commerce storefront built for{' '}
            <strong>COMP 4513 — Assignment #2</strong>. It retrieves 100 products from the
            DummyJSON Products API and supports filtering, sorting, product details,
            and a persistent shopping cart backed by{' '}
            <code>localStorage</code>.
          </p>
        </section>

        <section className="mb-4">
          <h6 className="text-uppercase text-muted small fw-bold mb-2">Technologies Used</h6>
          <div className="d-flex flex-wrap gap-2">
            {TECH_STACK.map((tech) => (
              <Badge key={tech} bg="light" text="dark" className="border px-3 py-2 fw-medium">
                {tech}
              </Badge>
            ))}
          </div>
        </section>

        <Row className="g-3 mb-4">
          <Col sm={6}>
            <div className="p-3 rounded bg-light border h-100">
              <h6 className="text-uppercase text-muted small fw-bold mb-1">Developer</h6>
              <p className="mb-0 fw-semibold">Owen Farmer (201733344)</p>
              <p className="mb-0 small text-muted">COMP 4513</p>
            </div>
          </Col>
          <Col sm={6}>
            <div className="p-3 rounded bg-light border h-100">
              <h6 className="text-uppercase text-muted small fw-bold mb-1">Source Code</h6>
              <a
                href="https://github.com/limentum/COMP-4513-A2-Development"
                target="_blank"
                rel="noopener noreferrer"
                className="fw-semibold text-decoration-none"
              >
                github.com/limentum/COMP-4513-A2-Development
              </a>
              <p className="mb-0 small text-muted mt-1">Hosted via GitHub Pages</p>
            </div>
          </Col>
        </Row>

        <section className="p-3 rounded border bg-white">
          <h6 className="text-uppercase text-muted small fw-bold mb-2">
            Credits &amp; Attribution
          </h6>
          <ul className="small text-muted mb-0 ps-3">
            <li>
              Product catalog data and images provided by{' '}
              <a
                href="https://dummyjson.com/docs/products"
                target="_blank"
                rel="noopener noreferrer"
              >
                DummyJSON Products API
              </a>
              .
            </li>
            <li>
              UI components built with{' '}
              <a
                href="https://react-bootstrap.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                React Bootstrap
              </a>{' '}
              and Bootstrap 5.
            </li>
          </ul>
        </section>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onHide}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default AboutModal;
