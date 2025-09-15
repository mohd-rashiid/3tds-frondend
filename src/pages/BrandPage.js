import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import BrandListView from 'src/sections/brand/brandList/brand-list';

export default function BrandPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;

  return (
    <>
      <MetaHead
        canonical={canonicalUrl}
        title="Shop Top Brands in Oman – Electronics, Cleaning Equipment, Grills & Camping Items"
        description="Discover the best brands for electronics, cleaning equipment, grills, and camping items in Oman. Buy original, high-quality products with fast delivery across Oman!"
        keywords=""
        openGraph={{
          title: 'Shop Top Brands',
          description: 'Browse top brands and find the best deals on quality products at ALMISTQA.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
        twitter={{
          title: 'Shop Top Brands',
          description: 'Browse top brands and find the best deals on quality products at ALMISTQA.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
      />
      <BrandListView />
    </>
  );
}
