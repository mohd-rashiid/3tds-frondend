// ----------------------------------------------------------------------

import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import PaymentRedirect from 'src/sections/checkout/payment/payment-redirect';

export default function OnlineOrderRedirectPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Order Redirect"
        description="Thank you for shopping with ALMISTQA!"
        keywords="ALMISTQA, order tracking, thank you for shopping"
        openGraph={{
          title: 'Order Redirect - ALMISTQA E-Commerce Platform',
          description: 'Thank you for shopping with ALMISTQA!',
        }}
        twitter={{
          title: 'Order Redirect - ALMISTQA E-Commerce Platform',
          description: 'Thank you for shopping with ALMISTQA!',
        }}
      />
      <PaymentRedirect />
    </>
  );
}
