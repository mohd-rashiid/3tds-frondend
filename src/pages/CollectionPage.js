import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import CollectionListView from 'src/sections/collection/collectionList/collection-list';

export default function CollectionPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Explore Our Collection"
        description="Discover a wide range of products in our collection. Find the best deals and enjoy seamless shopping experience with ALMISTQA."
        keywords="collection, products, shopping, e-commerce, ALMISTQA, featured products, best deals"
        openGraph={{
          title: 'Explore Our Collection - ALMISTQA E-Commerce Platform',
          description:
            'Discover a wide range of products in our collection. Find the best deals and enjoy seamless shopping experience with ALMISTQA.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
        twitter={{
          title: 'Explore Our Collection - ALMISTQA E-Commerce Platform',
          description:
            'Discover a wide range of products in our collection. Find the best deals and enjoy seamless shopping experience with ALMISTQA.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
      />
      <CollectionListView />
    </>
  );
}
