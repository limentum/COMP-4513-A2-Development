/**
 * @file AboutModal.jsx
 * Modal dialog displaying project overview, stack, author info, repo link, and attributions.
 */

import { Button, Modal } from 'react-bootstrap';

const TECH_STACK = [
  'React 19',
  'Vite',
  'React Bootstrap/Bootstrap 5',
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
    <Modal show={show} onHide={onHide} centered aria-labelledby="about-modal-title">
      <Modal.Header closeButton>
        <Modal.Title id="about-modal-title">
          About Northstar Goods
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <h6>Project Overview</h6>
        <p>
          Northstar Goods is a single-page e-commerce storefront built for{' '}
          <strong>COMP 4513 — Assignment #2</strong>. It retrieves 100 products from the
          DummyJSON Products API and supports filtering, sorting, product details,
          and a persistent shopping cart backed by localStorage.
        </p>

        <h6>Technologies Used</h6>
        <ul>
          {TECH_STACK.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <h6>Developer</h6>
        <p>Owen Farmer (201733344) — COMP 4513</p>

        <h6>Source Code</h6>
        <p>
          <a
            href="https://github.com/limentum/COMP-4513-A2-Development"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/limentum/COMP-4513-A2-Development
          </a>{' '}
          (Hosted via GitHub Pages)
        </p>

        <h6>Credits &amp; Attribution</h6>
        <ul className="mb-0">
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
          <li>
            <strong>AI Use</strong>: While I wanted to keep most of my code hand-written,
            I used Gemini for assistance/guidance with Bootstrap 5.
            I had previous Bootstrap experience for personal projects,
            but still felt pretty rusty with the framework.
          </li>
        </ul>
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
