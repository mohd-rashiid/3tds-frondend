import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import { CheckoutView } from 'src/sections/checkout/view';

export default function CheckoutPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Secure Checkout"
        description="Complete your purchase securely with ALMISTQA. Enjoy a seamless checkout experience with various payment options."
        keywords="checkout, secure payment, e-commerce, ALMISTQA, online shopping, order confirmation"
        openGraph={{
          title: 'Secure Checkout - ALMISTQA E-Commerce Platform',
          description:
            'Complete your purchase securely with ALMISTQA. Enjoy a seamless checkout experience with various payment options.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
        twitter={{
          title: 'Secure Checkout - ALMISTQA E-Commerce Platform',
          description:
            'Complete your purchase securely with ALMISTQA. Enjoy a seamless checkout experience with various payment options.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
      />

      <CheckoutView />
    </>
  );
}
