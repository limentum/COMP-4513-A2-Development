/**
 * @file Footer.jsx
 * Persistent page footer with navigation links and GitHub link.
 */

import { Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

/**
 * Global footer component.
 * @param {object} props
 * @param {() => void} props.onOpenAbout - Callback to open the About Us modal dialog.
 */
function Footer({ onOpenAbout }) {
  return (
    <footer className="bg-light border-top text-muted py-4 mt-5">
      <Container>
        <Row className="gy-3 align-items-center">
          <Col md={5}>
            <div className="fw-semibold text-dark">Northstar Goods</div>
            <div className="small text-muted">
              COMP 4513 — Assignment #2: Single-Page React Application
            </div>
          </Col>

          <Col md={4}>
            <div className="d-flex flex-wrap gap-3 small">
              <Link to="/" className="link-secondary text-decoration-none">
                Home
              </Link>
              <Link to="/browse" className="link-secondary text-decoration-none">
                Browse
              </Link>
              <Link to="/cart" className="link-secondary text-decoration-none">
                Cart
              </Link>
              <button
                type="button"
                className="btn btn-link btn-sm p-0 link-secondary text-decoration-none align-baseline"
                onClick={onOpenAbout}
              >
                About Us
              </button>
            </div>
          </Col>

          <Col md={3} className="text-md-end small">
            <a
              href="https://github.com/limentum/COMP-4513-A2-Development"
              target="_blank"
              rel="noopener noreferrer"
              className="link-secondary text-decoration-none"
            >
              GitHub Repository ↗
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
}

export default Footer;
