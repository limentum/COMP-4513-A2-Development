/**
 * @file ProductCard.jsx
 * Reusable product summary card used in the Home featured grid and Browse catalog grid.
 */

import { Badge, Button, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { formatCategoryName, formatCurrency } from '../utils/formatters';
import StarRating from './StarRating';

/**
 * Product summary card component.
 * @param {object} props
 * @param {object} props.product - Product record from DummyJSON.
 * @param {(product: object, quantity: number) => void} props.onAddToCart - Adds 1 unit to cart.
 * @param {boolean} [props.featured=false] - Uses a taller image container on the Home view.
 */
function ProductCard({ product, onAddToCart, featured = false }) {
  return (
    <Card className="product-card h-100">
      <Link
        to={`/product/${product.id}`}
        className={`product-thumb-wrap text-decoration-none ${featured ? 'featured-thumb' : ''}`}
      >
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-thumb-img"
          loading="lazy"
        />
      </Link>

      <Card.Body className="d-flex flex-column p-3">
        <div className="mb-2">
          <Badge bg="light" text="dark" className="border fw-medium text-muted">
            {formatCategoryName(product.category)}
          </Badge>
        </div>

        <Card.Title className="h6 fw-semibold mb-2">
          <Link to={`/product/${product.id}`} className="product-title-link">
            {product.title}
          </Link>
        </Card.Title>

        <div className="mb-3">
          <StarRating rating={product.rating} showValue size={15} />
        </div>

        /* Add to cart button */
        <div className="mt-auto d-flex align-items-center justify-content-between pt-2 border-top">
          <span className="fs-5 fw-bold text-dark">{formatCurrency(product.price)}</span>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onAddToCart(product, 1)}
            aria-label={`Add ${product.title} to cart`}
          >
            + Add
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
