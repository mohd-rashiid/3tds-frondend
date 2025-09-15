import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import CartView from 'src/sections/cart/view/cart';

export default function CartPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Your Shopping Cart"
        description="Review the items in your shopping cart on ALMISTQA. Make sure you’ve got everything you need before checking out. Shop top brands and quality products today!"
        keywords="shopping cart, ALMISTQA, checkout, online shopping, review cart, top brands, quality products"
        openGraph={{
          title: 'Your Shopping Cart - ALMISTQA E-Commerce Platform',
          description:
            'Check out the items in your cart on ALMISTQA. Complete your purchase of top-quality products from leading brands with fast and secure checkout options.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
        twitter={{
          title: 'Your Shopping Cart - ALMISTQA E-Commerce Platform',
          description:
            'Check out the items in your cart on ALMISTQA. Complete your purchase of top-quality products from leading brands with fast and secure checkout options.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
      />
      <CartView />
    </>
  );
}
