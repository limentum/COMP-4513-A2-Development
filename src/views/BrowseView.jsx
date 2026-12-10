/**
 * @file BrowseView.jsx
 * Core catalog view supporting additive AND filtering, sorting without resetting filters,
 * URL category pre-selection, and client-side pagination.
 */

import { useState } from 'react';
import { Alert, Button, Col, Container, Form, Row } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import FilterSidebar from '../components/FilterSidebar';
import LoadingSpinner from '../components/LoadingSpinner';
import PaginationBar from '../components/PaginationBar';
import ProductCard from '../components/ProductCard';

const ITEMS_PER_PAGE = 12;

const DEFAULT_FILTERS = {
  nameQuery: '',
  selectedCategories: [],
  selectedRatings: [],
  priceUnderEnabled: false,
  priceUnderValue: '',
  priceOverEnabled: false,
  priceOverValue: '',
};

/**
 * Browse products view.
 * @param {object} props
 * @param {Array<object>} props.products - Full fetched product list.
 * @param {boolean} props.loading - Whether products are currently loading.
 * @param {string|null} props.error - Error message if fetch failed.
 * @param {() => void} props.onRetry - Retries the product fetch.
 * @param {(product: object, quantity: number) => void} props.onAddToCart - Adds an item to cart.
 */
function BrowseView({ products, loading, error, onRetry, onAddToCart }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');

  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    selectedCategories: initialCategory ? [initialCategory] : [],
  }));
  const [sortBy, setSortBy] = useState('title');
  const [currentPage, setCurrentPage] = useState(1);

  // Build unique categories using Set as specified in the assignment requirements.
  const categorySet = new Set(products.map((product) => product.category));
  const categories = Array.from(categorySet).sort((a, b) => a.localeCompare(b));

  const handleFilterChange = (patch) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setFilters(DEFAULT_FILTERS);
    setCurrentPage(1);
    if (searchParams.has('category')) {
      setSearchParams({});
    }
  };

  let activeFilterCount = 0;
  if (filters.nameQuery.trim()) activeFilterCount += 1;
  activeFilterCount += filters.selectedCategories.length;
  activeFilterCount += filters.selectedRatings.length;
  if (filters.priceUnderEnabled && filters.priceUnderValue !== '') activeFilterCount += 1;
  if (filters.priceOverEnabled && filters.priceOverValue !== '') activeFilterCount += 1;

  const query = filters.nameQuery.trim().toLowerCase();
  const hasUnder =
    filters.priceUnderEnabled &&
    filters.priceUnderValue !== '' &&
    !Number.isNaN(Number(filters.priceUnderValue));
  const maxPrice = hasUnder ? Number(filters.priceUnderValue) : null;

  const hasOver =
    filters.priceOverEnabled &&
    filters.priceOverValue !== '' &&
    !Number.isNaN(Number(filters.priceOverValue));
  const minPrice = hasOver ? Number(filters.priceOverValue) : null;

  const filteredProducts = products.filter((product) => {
    if (query && !product.title.toLowerCase().includes(query)) {
      return false;
    }
    if (
      filters.selectedCategories.length > 0 &&
      !filters.selectedCategories.includes(product.category)
    ) {
      return false;
    }
    if (
      filters.selectedRatings.length > 0 &&
      !filters.selectedRatings.includes(Math.round(product.rating))
    ) {
      return false;
    }
    if (maxPrice !== null && product.price > maxPrice) {
      return false;
    }
    if (minPrice !== null && product.price < minPrice) {
      return false;
    }
    return true;
  });

  const sortedProducts = [...filteredProducts];
  if (sortBy === 'price-asc') {
    sortedProducts.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price-desc') {
    sortedProducts.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'category') {
    sortedProducts.sort(
      (a, b) => a.category.localeCompare(b.category) || a.title.localeCompare(b.title),
    );
  } else {
    sortedProducts.sort((a, b) => a.title.localeCompare(b.title));
  }

  const totalPages = Math.max(1, Math.ceil(sortedProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const pagedProducts = sortedProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (nextPage) => {
    setCurrentPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return (
      <Container className="py-5">
        <LoadingSpinner message="Loading products..." />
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

  const startItem = sortedProducts.length === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endItem = Math.min(safePage * ITEMS_PER_PAGE, sortedProducts.length);

  return (
    <Container className="py-4">
      <div className="mb-4">
        <h1 className="h2 fw-bold mb-1">Browse Products</h1>
        <p className="text-muted small mb-0">
          Combine filters to narrow down our catalog of {products.length} items.
        </p>
      </div>

      <Row className="g-4">
        <Col lg={3}>
          <FilterSidebar
            categories={categories}
            filters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            activeFilterCount={activeFilterCount}
          />
        </Col>

        <Col lg={9}>
          <div className="bg-white border rounded-3 p-3 mb-4 shadow-sm d-flex flex-wrap align-items-center justify-content-between gap-3">
            <div className="d-flex flex-wrap align-items-center gap-3">
              <span className="small text-muted fw-medium">
                {sortedProducts.length === 0
                  ? '0 results'
                  : `Showing ${startItem}–${endItem} of ${sortedProducts.length} results`}
              </span>
              <Button
                variant="outline-secondary"
                size="sm"
                onClick={handleClearFilters}
                disabled={activeFilterCount === 0}
              >
                × Clear All
              </Button>
            </div>

            <div className="d-flex align-items-center gap-2">
              <Form.Label htmlFor="browse-sort-select" className="small text-muted mb-0">
                Sort
              </Form.Label>
              <Form.Select
                id="browse-sort-select"
                size="sm"
                style={{ width: 'auto', minWidth: 190 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="title">Product Name (A–Z)</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
                <option value="category">Category (A–Z)</option>
              </Form.Select>
            </div>
          </div>

          {sortedProducts.length === 0 ? (
            <Alert variant="light" className="border text-center py-5 shadow-sm">
              <h2 className="h5 fw-bold mb-2">No matching products found</h2>
              <p className="text-muted mb-3">
                None of the products match your current combination of filters.
              </p>
              <Button variant="primary" size="sm" onClick={handleClearFilters}>
                Clear All Filters
              </Button>
            </Alert>
          ) : (
            <>
              <Row xs={1} sm={2} xl={3} className="g-4">
                {pagedProducts.map((product) => (
                  <Col key={product.id}>
                    <ProductCard product={product} onAddToCart={onAddToCart} />
                  </Col>
                ))}
              </Row>

              <PaginationBar
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default BrowseView;
