import PropTypes from 'prop-types';

import { ProductShopDetailsView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export default function ProductSinglePage({ params }) {
  const { id } = params;

  return <ProductShopDetailsView id={id} />;
}

ProductSinglePage.propTypes = {
  params: PropTypes.shape({
    id: PropTypes.string,
  }),
};
