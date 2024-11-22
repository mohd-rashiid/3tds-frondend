import dynamic from 'next/dynamic';
import PropTypes from 'prop-types';

const ProductReviewItem = dynamic(() => import('./product-review-item'), { ssr: false });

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
