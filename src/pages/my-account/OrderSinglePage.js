import PropTypes from 'prop-types';

import MyAccountOrderSinglePage from 'src/sections/myAccount/order/my-account-order-single-page';

// ----------------------------------------------------------------------

export default function OrderSinglePage({ params }) {
  const { id } = params;

  return <MyAccountOrderSinglePage id={id} />;
}

OrderSinglePage.propTypes = {
  params: PropTypes.shape({
    id: PropTypes.string,
  }),
};
