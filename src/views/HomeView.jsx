/**
 * @file HomeView.jsx
 * Landing view featuring a hero banner, top-rated featured products,
 * and category shortcuts into the Browse catalog.
 */

import { Button, Card, Col, Container, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { formatCategoryName } from '../utils/formatters';

/**
 * Home landing page view.
 * @param {object} props
 * @param {Array<object>} props.products - Full fetched product list.
 * @param {(product: object, quantity: number) => void} props.onAddToCart - Adds an item to cart.
 */
function HomeView({ products, onAddToCart }) {
  const featuredProducts = [...products].sort((a, b) => b.rating - a.rating).slice(0, 4);

  const categoriesBySlug = {};
  products.forEach((product) => {
    if (!categoriesBySlug[product.category]) {
      categoriesBySlug[product.category] = {
        slug: product.category,
        thumbnail: product.thumbnail,
        count: 1,
      };
    } else {
      categoriesBySlug[product.category].count += 1;
    }
  });
  const categoryHighlights = Object.values(categoriesBySlug).slice(0, 6);

  return (
    <Container className="py-4 py-md-5">
      <section className="bg-light border rounded-3 p-4 p-md-5 mb-5">
        <h1 className="display-6 fw-bold mb-2">
          Great products delivered right to your door.
        </h1>
        <p className="lead text-muted mb-4">
          Explore hand-picked items with transparent pricing and instant cart management.
        </p>
        <div className="d-flex flex-wrap gap-2">
          <Button as={Link} to="/browse" variant="primary">
            Browse Products
          </Button>
          <Button as={Link} to="/cart" variant="outline-secondary">
            View Cart
          </Button>
        </div>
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

        <Row xs={1} sm={2} lg={4} className="g-3">
          {featuredProducts.map((product) => (
            <Col key={product.id}>
              <ProductCard product={product} onAddToCart={onAddToCart} />
            </Col>
          ))}
        </Row>
      </section>

      <section>
        <div className="mb-3">
          <h2 className="h3 fw-bold mb-1">Shop by Category</h2>
          <p className="text-muted small mb-0">Jump into a department</p>
        </div>

        <Row xs={2} md={3} lg={6} className="g-3">
          {categoryHighlights.map((cat) => (
            <Col key={cat.slug}>
              <Link
                to={`/browse?category=${encodeURIComponent(cat.slug)}`}
                className="text-decoration-none text-dark"
              >
                <Card className="h-100 text-center">
                  <Card.Body className="p-3">
                    <img
                      src={cat.thumbnail}
                      alt={formatCategoryName(cat.slug)}
                      className="category-thumb mb-2"
                      loading="lazy"
                    />
                    <div className="fw-semibold small">{formatCategoryName(cat.slug)}</div>
                    <div className="small text-muted">
                      {cat.count} {cat.count === 1 ? 'item' : 'items'}
                    </div>
                  </Card.Body>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      </section>
    </Container>
  );
}

export default HomeView;
