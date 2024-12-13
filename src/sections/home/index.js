import React from 'react';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

// import HomeView from './home-view';
// import HomeViewMobile from './home-view-mobile';

const HomeViewMobile = React.lazy(() => import('./home-view-mobile'));
const HomeView = React.lazy(() => import('./home-view'));

function Home() {
  const { screenWidth } = useScreenWidth();

  return screenWidth < 700 ? (
    <React.Suspense fallback={<div>loading...</div>}>
      <HomeViewMobile />
    </React.Suspense>
  ) : (
    <React.Suspense fallback={<div>loading...</div>}>
      <HomeView />
    </React.Suspense>
  );
}

export default Home;
