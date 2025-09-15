import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import { OrderFail } from 'src/sections/checkout/order-fail/fail';

export default function OrderFailPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Order Failed "
        description="Oops! Your order could not be processed. Learn more about what went wrong and how you can complete your purchase successfully."
        keywords="ALMISTQA, order failed, payment issue, transaction error, shopping support"
        openGraph={{
          title: 'Order Failed  - ALMISTQA E-Commerce Platform',
          description:
            'We encountered an issue processing your order. Find out how to resolve payment or transaction errors and retry your purchase.',
        }}
        twitter={{
          title: 'Order Failed  - ALMISTQA E-Commerce Platform',
          description:
            'An error occurred with your order. Learn how to retry your purchase or get support from ALMISTQA.',
        }}
      />
      <OrderFail />
    </>
  );
}
