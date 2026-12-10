/**
 * @file Header.jsx
 * Persistent top navigation bar shared across all views.
 * Clicking the brand logo navigates Home; Cart badge updates dynamically.
 */

import { Badge, Button, Container, Nav, Navbar } from 'react-bootstrap';
import { Link, NavLink } from 'react-router-dom';

/**
 * Top navigation header component.
 * @param {object} props
 * @param {number} props.cartCount - Total number of item units in the shopping cart.
 * @param {() => void} props.onOpenAbout - Callback to open the About Us modal dialog.
 */
function Header({ cartCount, onOpenAbout }) {
  return (
    <Navbar expand="md" bg="dark" variant="dark">
      <Container>
        <Navbar.Brand as={Link} to="/" className="fw-semibold">
          Northstar Goods
        </Navbar.Brand>

        <div className="d-flex align-items-center gap-2 order-md-3">
          <Button
            as={Link}
            to="/cart"
            variant="outline-light"
            size="sm"
            className="d-flex align-items-center gap-2 px-3 py-1"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <span>Cart</span>
            <Badge bg="primary" pill>
              {cartCount}
            </Badge>
          </Button>
          <Navbar.Toggle aria-controls="main-navbar-nav" />
        </div>

        <Navbar.Collapse id="main-navbar-nav" className="order-md-2">
          <Nav className="me-auto">
            <Nav.Link as={NavLink} to="/" end>
              Home
            </Nav.Link>
            <Nav.Link as={NavLink} to="/browse">
              Browse
            </Nav.Link>
            <Nav.Link as="button" type="button" className="btn btn-link text-start" onClick={onOpenAbout}>
              About
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
