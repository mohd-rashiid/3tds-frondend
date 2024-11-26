import PropTypes from 'prop-types';

import CategorySingleView from 'src/sections/category/view/category-detail-view';

export default function CategorySinglePage({ params }) {
  const { id } = params;

  return <CategorySingleView params={id} />;
}

CategorySinglePage.propTypes = {
  params: PropTypes.shape({
    id: PropTypes.string,
  }),
};
