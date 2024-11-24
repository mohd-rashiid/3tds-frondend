import PropTypes from 'prop-types';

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
