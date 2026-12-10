/**
 * @file formatters.js
 * Formatting helper functions for currency values, category slugs, and dates.
 */

/**
 * Formats a numeric price as a USD currency string (e.g., "$24.99")
 * @param {number} amount - Dollar amount to format.
 * @returns {string} Formatted currency string.
 */
export function formatCurrency(amount) {
  const safeAmount = Number.isFinite(Number(amount)) ? Number(amount) : 0;
  return `$${safeAmount.toFixed(2)}`;
}

/**
 * Converts a category slug into Title Case
 * @param {string} slug - Category slug from the products API
 * @returns {string} Human-readable category label
 */
export function formatCategoryName(slug) {
  if (!slug || typeof slug !== 'string') {
    return '';
  }

  return slug
    .split('-')
    .filter((word) => word !== '')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Formats a date string into a readable short date (e.g., "May 23, 2024").
 * @param {string} isoDate - ISO date string from product reviews or metadata.
 * @returns {string} Formatted date string, or the original input if invalid.
 */
export function formatReviewDate(isoDate) {
  if (!isoDate) {
    return '';
  }

  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) {
    return String(isoDate);
  }

  return parsed.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
