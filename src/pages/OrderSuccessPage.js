// ----------------------------------------------------------------------

import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import { OrderSuccess } from 'src/sections/checkout/order-success/success';

export default function OrderSuccessPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;

  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Order Successful"
        description="Thank you for shopping with ALMISTQA! Your order was successful. Check your email for order details and tracking information."
        keywords="ALMISTQA, order successful, order confirmation, order tracking, thank you for shopping"
        openGraph={{
          title: 'Order Successful - ALMISTQA E-Commerce Platform',
          description:
            'Your order has been placed successfully! Check your email for confirmation and tracking details. Thank you for choosing ALMISTQA.',
        }}
        twitter={{
          title: 'Order Successful - ALMISTQA E-Commerce Platform',
          description:
            'Thank you for your order! View details and track your shipment easily with ALMISTQA.',
        }}
      />
      <OrderSuccess />
    </>
  );
}
