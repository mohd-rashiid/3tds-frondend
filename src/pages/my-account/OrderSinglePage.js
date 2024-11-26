import { useParams } from 'src/routes/hooks';

import MyAccountOrderSinglePage from 'src/sections/myAccount/order/my-account-order-single-page';

// ----------------------------------------------------------------------

export default function OrderSinglePage() {
  const params = useParams();
  const { id } = params;

  return <MyAccountOrderSinglePage id={id} />;
}
