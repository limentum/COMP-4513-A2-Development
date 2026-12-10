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
    <footer className="app-footer py-4 mt-5">
      <Container>
        <Row className="gy-3 align-items-center">
          <Col md={5}>
            <div className="fw-semibold text-white">Northstar Goods</div>
            <div className="small text-secondary">
              COMP 4513 — Assignment #2: Single-Page React Application
            </div>
          </Col>

          /* Footer Navigation */
          <Col md={4}>
            <div className="d-flex flex-wrap gap-3 small">
              <Link to="/">Home</Link>
              <Link to="/browse">Browse</Link>
              <Link to="/cart">Cart</Link>
              <button
                type="button"
                className="btn btn-link p-0 small text-decoration-none"
                style={{ color: '#e2e8f0' }}
                onClick={onOpenAbout}
              >
                About Us
              </button>
            </div>
          </Col>

          /* GitHub link */
          <Col md={3} className="text-md-end small">
            <a
              href="https://github.com/limentum/COMP-4513-A2-Development"
              target="_blank"
              rel="noopener noreferrer"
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
