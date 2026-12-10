/**
 * @file ProductView.jsx
 * Single Product view displaying breadcrumbs, interactive image modal, metadata,
 * add-to-cart controls, and tabbed Specifications & Reviews.
 */

import { useState } from 'react';
import {
  Alert,
  Badge,
  Breadcrumb,
  Button,
  Col,
  Container,
  Form,
  Modal,
  Row,
  Tab,
  Table,
  Tabs,
} from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import StarRating from '../components/StarRating';
import { formatCategoryName, formatCurrency, formatReviewDate } from '../utils/formatters';

/**
 * Single product detail view.
 * @param {object} props
 * @param {Array<object>} props.products - Full fetched product list.
 * @param {boolean} props.loading - Whether products are currently loading.
 * @param {string|null} props.error - Error message if fetch failed.
 * @param {() => void} props.onRetry - Retries the product fetch.
 * @param {(product: object, quantity: number) => void} props.onAddToCart - Adds items to cart.
 */
function ProductView({ products, loading, error, onRetry, onAddToCart }) {
  const { id } = useParams();
  const product = products.find((item) => item.id === Number(id));

  const [selectedImage, setSelectedImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [showImageModal, setShowImageModal] = useState(false);

  if (loading) {
    return (
      <Container className="py-5">
        <LoadingSpinner message="Loading product details..." />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="d-flex align-items-center justify-content-between">
          <span>Unable to load product: {error}</span>
          <Button variant="outline-danger" size="sm" onClick={onRetry}>
            Retry
          </Button>
        </Alert>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container className="py-5">
        <Alert variant="warning">
          <h2 className="h5 fw-bold mb-2">Product not found</h2>
          <p className="mb-3">We could not find a product matching ID #{id}.</p>
          <Button as={Link} to="/browse" variant="primary" size="sm">
            Back to Browse
          </Button>
        </Alert>
      </Container>
    );
  }

  const displayImage = selectedImage || product.images?.[0] || product.thumbnail;
  const isOutOfStock = product.stock <= 0 || product.availabilityStatus === 'Out of Stock';
  const stockBadgeVariant = isOutOfStock
    ? 'danger'
    : product.availabilityStatus === 'Low Stock'
      ? 'warning'
      : 'success';

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const safeQuantity = Math.max(1, Math.floor(Number(quantity) || 1));
    onAddToCart(product, safeQuantity);
  };

  return (
    <Container className="py-4">
      <Breadcrumb className="mb-4 small">
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
          Home
        </Breadcrumb.Item>
        <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/browse' }}>
          Browse
        </Breadcrumb.Item>
        <Breadcrumb.Item active>{product.title}</Breadcrumb.Item>
      </Breadcrumb>

      <div className="bg-white border rounded-3 p-4 shadow-sm mb-4">
        <Row className="g-4 align-items-start">
          <Col md={6}>
            <div
              className="product-detail-img-wrap"
              role="button"
              tabIndex={0}
              onClick={() => setShowImageModal(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setShowImageModal(true);
                }
              }}
              aria-label={`View full-size image of ${product.title}`}
            >
              <img src={displayImage} alt={product.title} className="product-detail-img" />
              <Badge
                bg="dark"
                className="position-absolute bottom-0 end-0 m-3 opacity-75 fw-normal"
              >
                Click to enlarge
              </Badge>
            </div>

            {product.images?.length > 1 && (
              <div className="d-flex flex-wrap gap-2 mt-3">
                {product.images.map((imgUrl, index) => (
                  <button
                    key={imgUrl}
                    type="button"
                    className={`product-thumb-btn ${imgUrl === displayImage ? 'active' : ''}`}
                    onClick={() => setSelectedImage(imgUrl)}
                    aria-label={`View product image ${index + 1}`}
                  >
                    <img src={imgUrl} alt={`${product.title} thumbnail ${index + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </Col>

          <Col md={6}>
            <div className="mb-2 d-flex flex-wrap align-items-center gap-2">
              <Badge bg="light" text="dark" className="border">
                {formatCategoryName(product.category)}
              </Badge>
              {product.brand && <span className="small text-muted fw-medium">{product.brand}</span>}
            </div>

            <h1 className="h2 fw-bold mb-2">{product.title}</h1>

            <div className="d-flex flex-wrap align-items-center gap-3 mb-3">
              <span className="fs-3 fw-bold text-dark">{formatCurrency(product.price)}</span>
              {product.discountPercentage > 0 && (
                <Badge bg="info" text="dark">
                  {product.discountPercentage.toFixed(0)}% off
                </Badge>
              )}
            </div>

            <div className="d-flex flex-wrap align-items-center gap-3 mb-3 pb-3 border-bottom">
              <StarRating rating={product.rating} showValue size={17} />
              <span className="small text-muted">SKU: {product.sku || 'N/A'}</span>
            </div>

            {product.tags?.length > 0 && (
              <div className="d-flex flex-wrap gap-2 mb-3">
                {product.tags.map((tag) => (
                  <Badge key={tag} pill bg="light" text="dark" className="border px-3 py-1">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}

            <div className="mb-3">
              <Badge
                bg={stockBadgeVariant}
                text={stockBadgeVariant === 'warning' ? 'dark' : undefined}
                className="px-3 py-2"
              >
                {product.availabilityStatus || (isOutOfStock ? 'Out of Stock' : 'In Stock')} (
                {product.stock} available)
              </Badge>
            </div>

            <p className="text-body mb-4">{product.description}</p>

            <Form
              onSubmit={handleAddSubmit}
              className="p-3 rounded-3 bg-light border d-flex flex-wrap align-items-end gap-3"
            >
              <div>
                <Form.Label htmlFor="product-qty-input" className="small fw-semibold mb-1">
                  Quantity
                </Form.Label>
                <Form.Control
                  id="product-qty-input"
                  type="number"
                  min={1}
                  max={Math.max(1, product.stock || 99)}
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  style={{ width: 96 }}
                />
              </div>
              <Button
                type="submit"
                variant="primary"
                className="px-4 fw-semibold"
                disabled={isOutOfStock}
              >
                + Add to Cart
              </Button>
            </Form>
          </Col>
        </Row>
      </div>

      <div className="bg-white border rounded-3 p-4 shadow-sm">
        <Tabs defaultActiveKey="specifications" id="product-details-tabs" className="mb-3">
          <Tab eventKey="specifications" title="Specifications">
            <Table striped bordered responsive className="mb-0 align-middle">
              <tbody>
                <tr>
                  <th style={{ width: '28%' }}>Weight</th>
                  <td>{product.weight !== undefined ? `${product.weight} kg` : 'N/A'}</td>
                </tr>
                <tr>
                  <th>Dimensions</th>
                  <td>
                    {product.dimensions
                      ? `${product.dimensions.width} × ${product.dimensions.height} × ${product.dimensions.depth} cm`
                      : 'N/A'}
                  </td>
                </tr>
                <tr>
                  <th>Warranty Information</th>
                  <td>{product.warrantyInformation || 'N/A'}</td>
                </tr>
                <tr>
                  <th>Shipping Information</th>
                  <td>{product.shippingInformation || 'N/A'}</td>
                </tr>
                <tr>
                  <th>Return Policy</th>
                  <td>{product.returnPolicy || 'N/A'}</td>
                </tr>
                <tr>
                  <th>Minimum Order Quantity</th>
                  <td>{product.minimumOrderQuantity ?? 1}</td>
                </tr>
              </tbody>
            </Table>
          </Tab>

          <Tab
            eventKey="reviews"
            title={`Reviews (${product.reviews ? product.reviews.length : 0})`}
          >
            {!product.reviews || product.reviews.length === 0 ? (
              <p className="text-muted mb-0">No customer reviews yet for this product.</p>
            ) : (
              <div className="reviews-scroll pe-2">
                {product.reviews.map((review, index) => (
                  <div
                    key={`${review.reviewerName}-${review.date}-${index}`}
                    className="p-3 mb-2 rounded border bg-light"
                  >
                    <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-1">
                      <div className="d-flex align-items-center gap-2">
                        <StarRating rating={review.rating} size={15} />
                        <strong className="small">{review.reviewerName}</strong>
                      </div>
                      <span className="small text-muted">{formatReviewDate(review.date)}</span>
                    </div>
                    <p className="mb-0 small text-body">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </Tab>
        </Tabs>
      </div>

      <Modal
        show={showImageModal}
        onHide={() => setShowImageModal(false)}
        centered
        size="lg"
        aria-labelledby="product-image-modal-title"
      >
        <Modal.Header closeButton>
          <Modal.Title id="product-image-modal-title" className="h5 fw-bold">
            {product.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center bg-light p-4">
          <img
            src={displayImage}
            alt={product.title}
            style={{ maxHeight: '70vh', maxWidth: '100%', objectFit: 'contain' }}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" size="sm" onClick={() => setShowImageModal(false)}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default ProductView;
