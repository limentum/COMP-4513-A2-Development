/**
 * @file StarRating.jsx
 * Visual 5-star rating display using star characters.
 */

/**
 * Renders a 5-star rating bar.
 * @param {object} props
 * @param {number} props.rating - Numeric rating from 0 to 5.
 * @param {boolean} [props.showValue=false] - Displays the numeric value next to stars.
 * @param {number} [props.size=16] - Font size in pixels for each star.
 */
function StarRating({ rating, showValue = false, size = 16 }) {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
  const rounded = Math.round(safeRating);

  return (
    <span
      className="d-inline-flex align-items-center gap-1"
      aria-label={`Rated ${safeRating.toFixed(1)} out of 5 stars`}
    >
      <span
        className="d-inline-flex align-items-center"
        style={{ gap: 1, fontSize: size, lineHeight: 1 }}
        aria-hidden="true"
      >
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const isFilled = starIndex <= rounded;
          return (
            <span key={starIndex} className={isFilled ? 'text-warning' : 'text-secondary opacity-50'}>
              {isFilled ? '★' : '☆'}
            </span>
          );
        })}
      </span>
      {showValue && (
        <span className="small text-muted fw-medium ms-1">{safeRating.toFixed(1)}</span>
      )}
    </span>
  );
}

export default StarRating;
