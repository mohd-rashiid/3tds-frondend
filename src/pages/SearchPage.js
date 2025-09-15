import React from 'react';

import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';
import Searchbar from 'src/layouts/common/searchbar';

function SearchPage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Search Products - ALMISTQA E-Commerce Platform"
        description="Find the perfect products on ALMISTQA E-Commerce Platform. Search through a wide range of categories to discover exactly what you need, quickly and easily."
        keywords="product search, search products, e-commerce search, ALMISTQA, product categories, find products"
        openGraph={{
          title: 'Search Products - ALMISTQA E-Commerce Platform',
          description:
            'Discover and search for products on ALMISTQA E-Commerce Platform. Easily find what you need with advanced filters and a wide range of categories.',
        }}
        twitter={{
          title: 'Search Products - ALMISTQA E-Commerce Platform',
          description:
            'Explore the ALMISTQA E-Commerce Platform to search for products quickly and easily. Find exactly what you need with a seamless shopping experience.',
        }}
      />
      <Searchbar isFullPage />
    </>
  );
}

export default SearchPage;
