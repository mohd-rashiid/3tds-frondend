import React from 'react';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { SplashScreen } from 'src/components/loading-screen';

// import HomeView from './home-view';
// import HomeViewMobile from './home-view-mobile';

const SectionViewMobile = React.lazy(() => import('./section-view-mobile'));
const SectionView = React.lazy(() => import('./section-view'));

function Section() {
  const { screenWidth } = useScreenWidth();

  return screenWidth < 700 ? (
    <React.Suspense fallback={<SplashScreen />}>
      <SectionViewMobile />
    </React.Suspense>
  ) : (
    <React.Suspense fallback={<SplashScreen />}>
      <SectionView />
    </React.Suspense>
  );
}

export default Section;
