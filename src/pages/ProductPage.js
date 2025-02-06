import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import { ProductShopView } from 'src/sections/product/view';

export default function ProductPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Product - online shop"
        description="Browse through our extensive collection of products. Find the best deals and enjoy a seamless shopping experience at Buildex."
        keywords="products, online shop, e-commerce, Buildex, buy products, best deals, featured items"
        openGraph={{
          title: 'Product - online shop',
          description:
            'Browse through our extensive collection of products. Find the best deals and enjoy a seamless shopping experience at Buildex.',
        }}
        twitter={{
          title: 'Product - online shop',
          description:
            'Browse through our extensive collection of products. Find the best deals and enjoy a seamless shopping experience at Buildex.',
        }}
      />
      <ProductShopView />
    </>
  );
}
