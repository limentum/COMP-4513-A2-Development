/**
 * @file HomeView.jsx
 * Landing view featuring a hero banner, store highlights, top-rated featured products,
 * and category shortcuts into the Browse catalog.
 */

import { Alert, Badge, Button, Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import ProductCard from '../components/ProductCard';
import StarRating from '../components/StarRating';
import { formatCategoryName, formatCurrency } from '../utils/formatters';

/**
 * Home landing page view.
 * @param {object} props
 * @param {Array<object>} props.products - Full fetched product list.
 * @param {boolean} props.loading - Whether products are currently loading.
 * @param {string|null} props.error - Error message if product fetch failed.
 * @param {() => void} props.onRetry - Retries the product fetch on error.
 * @param {(product: object, quantity: number) => void} props.onAddToCart - Adds an item to cart.
 */
function HomeView({ products, loading, error, onRetry, onAddToCart }) {
  const featuredProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  const categoryMap = new Map();
  products.forEach((product) => {
    if (!categoryMap.has(product.category)) {
      categoryMap.set(product.category, {
        slug: product.category,
        thumbnail: product.thumbnail,
        count: 1,
      });
    } else {
      categoryMap.get(product.category).count += 1;
    }
  });
  const categoryHighlights = Array.from(categoryMap.values()).slice(0, 6);

  const heroSpotlight = featuredProducts[0] || null;

  if (loading) {
    return (
      <Container className="py-5">
        <LoadingSpinner message="Loading storefront catalog..." />
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="d-flex align-items-center justify-content-between">
          <span>Unable to load products: {error}</span>
          <Button variant="outline-danger" size="sm" onClick={onRetry}>
            Retry
          </Button>
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4 py-md-5">
      <section className="hero-banner p-4 p-md-5 mb-5">
        <Row className="align-items-center gy-4">
          <Col lg={7}>
            <Badge bg="primary" className="mb-3 px-3 py-2 fw-semibold">
              Curated Everyday Essentials
            </Badge>
            <h1 className="display-5 fw-bold mb-3">
              Thoughtful products, delivered right to your door.
            </h1>
            <p className="lead text-light opacity-75 mb-4">
              Explore 100 hand-picked items across electronics, home decor, beauty, fragrances,
              and daily staples with transparent pricing and instant cart management.
            </p>
            <div className="d-flex flex-wrap gap-3">
              <Button as={Link} to="/browse" variant="primary" size="lg" className="px-4 fw-semibold">
                Browse Products
              </Button>
              <Button as={Link} to="/cart" variant="outline-light" size="lg" className="px-4">
                View Cart
              </Button>
            </div>
          </Col>

          {heroSpotlight && (
            <Col lg={5}>
              <div className="bg-white text-dark rounded-4 shadow p-3 p-md-4">
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <Badge bg="warning" text="dark">
                    Top Rated Spotlight
                  </Badge>
                  <StarRating rating={heroSpotlight.rating} showValue size={15} />
                </div>
                <Link
                  to={`/product/${heroSpotlight.id}`}
                  className="d-flex justify-content-center bg-light rounded p-3 mb-3"
                  style={{ height: 190 }}
                >
                  <img
                    src={heroSpotlight.thumbnail}
                    alt={heroSpotlight.title}
                    className="product-thumb-img"
                  />
                </Link>
                <h2 className="h5 fw-bold mb-1">
                  <Link to={`/product/${heroSpotlight.id}`} className="product-title-link">
                    {heroSpotlight.title}
                  </Link>
                </h2>
                <p className="small text-muted mb-3">
                  {formatCategoryName(heroSpotlight.category)}
                </p>
                <div className="d-flex align-items-center justify-content-between">
                  <span className="fs-4 fw-bold text-dark">
                    {formatCurrency(heroSpotlight.price)}
                  </span>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => onAddToCart(heroSpotlight, 1)}
                  >
                    + Add to Cart
                  </Button>
                </div>
              </div>
            </Col>
          )}
        </Row>
      </section>

      <section className="mb-5">
        <Row className="g-3">
          <Col md={4}>
            <Card className="h-100 border shadow-sm">
              <Card.Body className="p-3">
                <div className="fw-bold mb-1">Free Shipping Over $500</div>
                <div className="small text-muted">
                  Orders exceeding $500 qualify automatically for complimentary delivery.
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 border shadow-sm">
              <Card.Body className="p-3">
                <div className="fw-bold mb-1">{products.length} Verified Products</div>
                <div className="small text-muted">
                  Filter by name, category, star rating, and price range in real time.
                </div>
              </Card.Body>
            </Card>
          </Col>
          <Col md={4}>
            <Card className="h-100 border shadow-sm">
              <Card.Body className="p-3">
                <div className="fw-bold mb-1">Persistent Shopping Cart</div>
                <div className="small text-muted">
                  Your cart stays saved locally in your browser even if you close the tab.
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </section>

      <section className="mb-5">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <div>
            <h2 className="h3 fw-bold mb-1">Featured Products</h2>
            <p className="text-muted small mb-0">Highest-rated items in our catalog</p>
          </div>
          <Button as={Link} to="/browse" variant="outline-primary" size="sm">
            View All →
          </Button>
        </div>

        <Row xs={1} sm={2} lg={4} className="g-4">
          {featuredProducts.map((product) => (
            <Col key={product.id}>
              <ProductCard product={product} onAddToCart={onAddToCart} featured />
            </Col>
          ))}
        </Row>
      </section>

      <section>
        <div className="mb-3">
          <h2 className="h3 fw-bold mb-1">Shop by Category</h2>
          <p className="text-muted small mb-0">Jump straight into a department</p>
        </div>

        <Row xs={2} md={3} lg={6} className="g-3">
          {categoryHighlights.map((cat) => (
            <Col key={cat.slug}>
              <Link
                to={`/browse?category=${encodeURIComponent(cat.slug)}`}
                className="category-card d-flex flex-column align-items-center text-center p-3 h-100"
              >
                <div
                  className="bg-light rounded d-flex align-items-center justify-content-center mb-2 w-100"
                  style={{ height: 84 }}
                >
                  <img
                    src={cat.thumbnail}
                    alt={formatCategoryName(cat.slug)}
                    style={{ maxHeight: 68, maxWidth: '80%', objectFit: 'contain' }}
                    loading="lazy"
                  />
                </div>
                <div className="fw-semibold small">{formatCategoryName(cat.slug)}</div>
                <div className="text-muted" style={{ fontSize: '0.75rem' }}>
                  {cat.count} {cat.count === 1 ? 'item' : 'items'}
                </div>
              </Link>
            </Col>
          ))}
        </Row>
      </section>
    </Container>
  );
}

export default HomeView;
