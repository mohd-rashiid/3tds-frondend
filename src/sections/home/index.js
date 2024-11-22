'use client';

import React from 'react';
import dynamic from 'next/dynamic';

import { paths } from 'src/routes/paths';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import usePrefetchRoutes from 'src/hooks/usePrefetchRoutes';

const HomeView = dynamic(() => import('./home-view'), { ssr: false });
const HomeViewMobile = dynamic(() => import('./home-view-mobile'), { ssr: false });

function Home() {
  usePrefetchRoutes(
    [
      paths.public.home,
      paths.public.products,
      paths.public.productView('default-product'),
      paths.public.cart,
      paths.public.login,
    ],
    3000,
    3000
  );

  // Second set of routes
  usePrefetchRoutes(
    [
      paths.public.categoryView('default-category'),
      paths.public.brands,
      paths.public.collections,
      paths.private.my_account.root,
    ],
    3000,
    15000
  );

  const { screenWidth } = useScreenWidth();

  return screenWidth < 700 ? <HomeViewMobile /> : <HomeView />;
}

export default Home;
