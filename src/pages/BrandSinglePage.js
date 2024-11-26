import PropTypes from 'prop-types';

import BrandDetailsView from 'src/sections/brand/view/brand-details-view';

export default function BrandSinglePage({ params }) {
  const { id } = params;

  return <BrandDetailsView id={id} />;
}

BrandSinglePage.propTypes = {
  params: PropTypes.shape({
    id: PropTypes.string,
  }),
};
