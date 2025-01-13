// ----------------------------------------------------------------------

import MetaHead from 'src/utils/metaHead';

import PaymentRedirect from 'src/sections/checkout/payment/payment-redirect';

export default function OnlineOrderRedirectPage() {
  return (
    <>
      <MetaHead
        title="Order Redirect"
        description="Thank you for shopping with Buildex!"
        keywords="Buildex, order tracking, thank you for shopping"
        openGraph={{
          title: 'Order Redirect - Buildex E-Commerce Platform',
          description: 'Thank you for shopping with Buildex!',
        }}
        twitter={{
          title: 'Order Redirect - Buildex E-Commerce Platform',
          description: 'Thank you for shopping with Buildex!',
        }}
      />
      <PaymentRedirect />
    </>
  );
}
