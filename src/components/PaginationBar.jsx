/**
 * @file PaginationBar.jsx
 */

import { Pagination } from 'react-bootstrap';

/**
 * Pagination bar component.
 * @param {object} props
 * @param {number} props.currentPage - Active 1-based page number.
 * @param {number} props.totalPages - Total number of pages.
 * @param {(page: number) => void} props.onPageChange - Handler when user selects a page.
 */
function PaginationBar({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="d-flex justify-content-center mt-4">
      <Pagination className="mb-0 flex-wrap justify-content-center">
        <Pagination.Prev
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
        />

        {pages.map((page) => (
          <Pagination.Item
            key={page}
            active={page === currentPage}
            onClick={() => onPageChange(page)}
          >
            {page}
          </Pagination.Item>
        ))}

        <Pagination.Next
          disabled={currentPage === totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
        />
      </Pagination>
    </div>
  );
}

export default PaginationBar;
