import PropTypes from 'prop-types';

import CollectionDetailsView from 'src/sections/collection/view/collection-details-view';

export default function CollectionSinglePage({ params }) {
  const { id } = params;

  return <CollectionDetailsView id={id} />;
}

CollectionSinglePage.propTypes = {
  params: PropTypes.shape({
    id: PropTypes.string,
  }),
};
