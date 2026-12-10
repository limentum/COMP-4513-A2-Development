/**
 * @file FilterSidebar.jsx
 * Collapsible accordion sidebar for additive (AND) filtering by name, category, rating, and price.
 */

import { Accordion, Button, Form, InputGroup } from 'react-bootstrap';
import { formatCategoryName } from '../utils/formatters';
import StarRating from './StarRating';

/**
 * Filter sidebar component for Browse view.
 * @param {object} props
 * @param {string[]} props.categories - Sorted list of unique category slugs.
 * @param {object} props.filters - Current filter state values.
 * @param {(patch: object) => void} props.onFilterChange - Updates one or more filter fields.
 * @param {() => void} props.onClearFilters - Resets all filters to defaults.
 * @param {number} props.activeFilterCount - Number of active filter criteria.
 */
function FilterSidebar({
  categories,
  filters,
  onFilterChange,
  onClearFilters,
  activeFilterCount,
}) {
  /* Toggle category filter */
  const handleToggleCategory = (slug) => {
    const exists = filters.selectedCategories.includes(slug);
    const nextCategories = exists
      ? filters.selectedCategories.filter((item) => item !== slug)
      : [...filters.selectedCategories, slug];
    onFilterChange({ selectedCategories: nextCategories });
  };

  /* Toggle rating filter */
  const handleToggleRating = (stars) => {
    const exists = filters.selectedRatings.includes(stars);
    const nextRatings = exists
      ? filters.selectedRatings.filter((item) => item !== stars)
      : [...filters.selectedRatings, stars];
    onFilterChange({ selectedRatings: nextRatings });
  };

  /* Handle price filter */
  const handlePriceValueChange = (enabledKey, valueKey, nextVal) => {
    onFilterChange({
      [valueKey]: nextVal,
      [enabledKey]: nextVal !== '',
    });
  };

  return (
    <aside className="filter-sidebar-sticky bg-white border rounded-3 p-3 shadow-sm">
      <div className="d-flex align-items-center justify-content-between mb-3 pb-2 border-bottom">
        <h2 className="h5 fw-bold mb-0">Filter</h2>
        {activeFilterCount > 0 && (
          <Button variant="link" size="sm" className="p-0 text-decoration-none" onClick={onClearFilters}>
            Clear ({activeFilterCount})
          </Button>
        )}
      </div>

      <Accordion alwaysOpen defaultActiveKey={['name', 'category', 'rating', 'price']} flush>
        <Accordion.Item eventKey="name">
          <Accordion.Header>
            <span className={filters.nameQuery.trim() ? 'fw-bold text-primary' : 'fw-semibold'}>
              Name
            </span>
          </Accordion.Header>
          <Accordion.Body className="px-1 py-2">
            <InputGroup size="sm">
              <Form.Control
                type="search"
                placeholder="Search by title..."
                aria-label="Filter by product name"
                value={filters.nameQuery}
                onChange={(e) => onFilterChange({ nameQuery: e.target.value })}
              />
              {filters.nameQuery && (
                <Button
                  variant="outline-secondary"
                  aria-label="Clear name filter"
                  onClick={() => onFilterChange({ nameQuery: '' })}
                >
                  ×
                </Button>
              )}
            </InputGroup>
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="category">
          <Accordion.Header>
            <span
              className={
                filters.selectedCategories.length > 0 ? 'fw-bold text-primary' : 'fw-semibold'
              }
            >
              Category
              {filters.selectedCategories.length > 0 && ` (${filters.selectedCategories.length})`}
            </span>
          </Accordion.Header>
          <Accordion.Body className="px-1 py-2" style={{ maxHeight: 250, overflowY: 'auto' }}>
            {categories.map((slug) => {
              const checked = filters.selectedCategories.includes(slug);
              return (
                <Form.Check
                  key={slug}
                  id={`filter-cat-${slug}`}
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleToggleCategory(slug)}
                  className="mb-1"
                  label={
                    <span
                      className={`filter-checkbox-label small ${checked ? 'fw-bold text-primary' : 'text-body'
                        }`}
                    >
                      {formatCategoryName(slug)}
                    </span>
                  }
                />
              );
            })}
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="rating">
          <Accordion.Header>
            <span
              className={
                filters.selectedRatings.length > 0 ? 'fw-bold text-primary' : 'fw-semibold'
              }
            >
              Rating
              {filters.selectedRatings.length > 0 && ` (${filters.selectedRatings.length})`}
            </span>
          </Accordion.Header>
          <Accordion.Body className="px-1 py-2">
            {[1, 2, 3, 4, 5].map((stars) => {
              const checked = filters.selectedRatings.includes(stars);
              return (
                <Form.Check
                  key={stars}
                  id={`filter-rating-${stars}`}
                  type="checkbox"
                  checked={checked}
                  onChange={() => handleToggleRating(stars)}
                  className="mb-2 d-flex align-items-center gap-2"
                  label={
                    <span
                      className={`filter-checkbox-label d-inline-flex align-items-center gap-2 ${checked ? 'fw-bold text-primary' : ''
                        }`}
                    >
                      <StarRating rating={stars} size={15} />
                      <span className="small">({stars})</span>
                    </span>
                  }
                />
              );
            })}
          </Accordion.Body>
        </Accordion.Item>

        <Accordion.Item eventKey="price">
          <Accordion.Header>
            <span
              className={
                (filters.priceUnderEnabled && filters.priceUnderValue !== '') ||
                  (filters.priceOverEnabled && filters.priceOverValue !== '')
                  ? 'fw-bold text-primary'
                  : 'fw-semibold'
              }
            >
              Price
            </span>
          </Accordion.Header>
          <Accordion.Body className="px-1 py-2">
            <div className="d-flex align-items-center gap-2 mb-2">
              <Form.Check
                id="filter-price-under"
                type="checkbox"
                checked={filters.priceUnderEnabled}
                onChange={(e) => onFilterChange({ priceUnderEnabled: e.target.checked })}
                label={
                  <span
                    className={`filter-checkbox-label small ${filters.priceUnderEnabled ? 'fw-bold text-primary' : ''
                      }`}
                  >
                    Under
                  </span>
                }
              />
              <Form.Control
                type="number"
                size="sm"
                min="0"
                step="1"
                placeholder="Max $"
                aria-label="Maximum price"
                value={filters.priceUnderValue}
                onChange={(e) =>
                  handlePriceValueChange('priceUnderEnabled', 'priceUnderValue', e.target.value)
                }
              />
            </div>

            <div className="d-flex align-items-center gap-2">
              <Form.Check
                id="filter-price-over"
                type="checkbox"
                checked={filters.priceOverEnabled}
                onChange={(e) => onFilterChange({ priceOverEnabled: e.target.checked })}
                label={
                  <span
                    className={`filter-checkbox-label small ${filters.priceOverEnabled ? 'fw-bold text-primary' : ''
                      }`}
                  >
                    Over
                  </span>
                }
              />
              <Form.Control
                type="number"
                size="sm"
                min="0"
                step="1"
                placeholder="Min $"
                aria-label="Minimum price"
                value={filters.priceOverValue}
                onChange={(e) =>
                  handlePriceValueChange('priceOverEnabled', 'priceOverValue', e.target.value)
                }
              />
            </div>
          </Accordion.Body>
        </Accordion.Item>
      </Accordion>
    </aside>
  );
}

export default FilterSidebar;
