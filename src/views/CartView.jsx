/**
 * @file CartView.jsx
 * Shopping Cart view displaying persistent cart items, item removal confirmation modal,
 * shipping method/destination selectors, order summary with tax rules, and checkout.
 */

import { useState } from 'react';
import { Alert, Button, Card, Col, Container, Form, Row, Table } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ConfirmModal from '../components/ConfirmModal';
import { formatCurrency } from '../utils/formatters';
import {
  calculateCartSummary,
  DESTINATIONS,
  FREE_SHIPPING_THRESHOLD,
  SHIPPING_METHODS,
} from '../utils/shipping';

/**
 * Shopping cart view component.
 * @param {object} props
 * @param {Array<{id: number, title: string, price: number, thumbnail: string, quantity: number}>} props.cartItems
 * @param {(productId: number, quantity: number) => void} props.onUpdateQuantity
 * @param {(productId: number) => void} props.onRemoveItem
 * @param {() => void} props.onCheckout
 */
function CartView({ cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) {
  const [shippingMethod, setShippingMethod] = useState('Standard');
  const [destination, setDestination] = useState('Canada');
  const [itemToDelete, setItemToDelete] = useState(null);

  const isEmpty = cartItems.length === 0;
  const summary = calculateCartSummary(cartItems, shippingMethod, destination);
  const amountRemainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - summary.merchandise,
  );

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      onRemoveItem(itemToDelete.id);
      setItemToDelete(null);
    }
  };

  return (
    <Container className="py-4">
      <h1 className="h2 fw-bold mb-4">Shopping Cart</h1>

      <Card className="border shadow-sm mb-4">
        <Card.Body className="p-3 p-md-4">
          {isEmpty ? (
            <Alert variant="info" className="mb-0 d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div>
                <strong>Your shopping cart is empty.</strong> Add products from the catalog to get
                started.
              </div>
              <Button as={Link} to="/browse" variant="primary" size="sm">
                Browse Products
              </Button>
            </Alert>
          ) : (
            <Table responsive hover className="align-middle mb-0">
              <thead className="table-light">
                <tr>
                  <th style={{ width: 56 }} aria-label="Remove item"></th>
                  <th>Items</th>
                  <th className="text-end">Price</th>
                  <th className="text-center" style={{ width: 150 }}>
                    Quantity
                  </th>
                  <th className="text-end">Subtotal</th>
                </tr>
              </thead>
              <tbody>
                {cartItems.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => setItemToDelete(item)}
                        aria-label={`Remove ${item.title} from cart`}
                        title="Remove item"
                      >
                        −
                      </Button>
                    </td>
                    <td>
                      <div className="d-flex align-items-center gap-3">
                        <Link to={`/product/${item.id}`} className="flex-shrink-0">
                          <img src={item.thumbnail} alt={item.title} className="cart-thumb border" />
                        </Link>
                        <Link
                          to={`/product/${item.id}`}
                          className="fw-semibold text-dark text-decoration-none"
                        >
                          {item.title}
                        </Link>
                      </div>
                    </td>
                    <td className="text-end">{formatCurrency(item.price)}</td>
                    <td>
                      <div className="d-flex align-items-center justify-content-center gap-1">
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          disabled={item.quantity <= 1}
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          aria-label={`Decrease quantity of ${item.title}`}
                        >
                          −
                        </Button>
                        <span className="px-2 fw-semibold" style={{ minWidth: 28, textAlign: 'center' }}>
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline-secondary"
                          size="sm"
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          aria-label={`Increase quantity of ${item.title}`}
                        >
                          +
                        </Button>
                      </div>
                    </td>
                    <td className="text-end fw-semibold">
                      {formatCurrency(item.price * item.quantity)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>

      <Row className="g-4">
        <Col md={6}>
          <Card className="border shadow-sm h-100">
            <Card.Body className="p-4">
              <h2 className="h5 fw-bold mb-3">Shipping</h2>

              <Form.Group className="mb-3" controlId="shipping-method-select">
                <Form.Label className="small fw-semibold">Shipping Method</Form.Label>
                <Form.Select
                  value={shippingMethod}
                  onChange={(e) => setShippingMethod(e.target.value)}
                  disabled={isEmpty}
                >
                  {SHIPPING_METHODS.map((method) => (
                    <option key={method} value={method}>
                      {method}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <Form.Group className="mb-3" controlId="shipping-destination-select">
                <Form.Label className="small fw-semibold">Destination</Form.Label>
                <Form.Select
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  disabled={isEmpty}
                >
                  {DESTINATIONS.map((dest) => (
                    <option key={dest} value={dest}>
                      {dest}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>

              <p className="small text-muted mb-0">
                {isEmpty
                  ? 'Shipping options are disabled while your cart is empty.'
                  : summary.isFreeShipping
                    ? 'Your order qualifies for free shipping (merchandise over $500).'
                    : `Add more than ${formatCurrency(amountRemainingForFreeShipping)} in merchandise to unlock free shipping over $500.`}
              </p>
            </Card.Body>
          </Card>
        </Col>

        <Col md={6}>
          <Card className="border shadow-sm h-100">
            <Card.Body className="p-4 d-flex flex-column">
              <h2 className="h5 fw-bold mb-3">Summary</h2>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">Merchandise</span>
                <span className="fw-medium">{formatCurrency(summary.merchandise)}</span>
              </div>

              <div className="d-flex justify-content-between mb-2">
                <span className="text-muted">
                  Shipping {summary.isFreeShipping ? '(Free over $500)' : ''}
                </span>
                <span className="fw-medium">
                  {summary.isFreeShipping ? '$0.00 (Free)' : formatCurrency(summary.shipping)}
                </span>
              </div>

              <div className="d-flex justify-content-between mb-3 pb-3 border-bottom">
                <span className="text-muted">
                  Tax {destination === 'Canada' ? '(5% Canada)' : '(0% outside Canada)'}
                </span>
                <span className="fw-medium">{formatCurrency(summary.tax)}</span>
              </div>

              <div className="d-flex justify-content-between align-items-center mb-4">
                <span className="h5 fw-bold mb-0">Total</span>
                <span className="h4 fw-bold text-primary mb-0">
                  {formatCurrency(summary.total)}
                </span>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="mt-auto w-100 fw-semibold"
                disabled={isEmpty}
                onClick={onCheckout}
              >
                Checkout
              </Button>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <ConfirmModal
        show={Boolean(itemToDelete)}
        title="Remove Item"
        message={
          itemToDelete
            ? `Are you sure you want to remove "${itemToDelete.title}" from your cart?`
            : ''
        }
        confirmLabel="Remove"
        onConfirm={handleConfirmDelete}
        onCancel={() => setItemToDelete(null)}
      />
    </Container>
  );
}

export default CartView;
