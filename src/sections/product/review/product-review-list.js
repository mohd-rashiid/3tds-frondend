import PropTypes from 'prop-types';

import ProductReviewItem from './product-review-item';

// ----------------------------------------------------------------------

export default function ProductReviewList({ reviews }) {
  return (
    <>
      {reviews.map((review, index) => (
        <ProductReviewItem key={index} review={review} />
      ))}
    </>
  );
}

ProductReviewList.propTypes = {
  reviews: PropTypes.array,
};
