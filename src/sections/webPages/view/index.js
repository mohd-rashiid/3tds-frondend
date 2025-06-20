import React from 'react';
import PropTypes from 'prop-types';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { SplashScreen } from 'src/components/loading-screen';

// import HomeView from './home-view';
// import HomeViewMobile from './home-view-mobile';

const SectionViewMobile = React.lazy(() => import('./section-view-mobile'));
const SectionView = React.lazy(() => import('./section-view'));

function Section({ page ,isProductView}) {
  const { screenWidth } = useScreenWidth();
  return screenWidth < 700 ? (
    <React.Suspense fallback={<SplashScreen />}>
      <SectionViewMobile page={page} isProductView={isProductView} />
    </React.Suspense>
  ) : (
    <React.Suspense fallback={<SplashScreen />}>
      <SectionView page={page}  isProductView={isProductView}/>
    </React.Suspense>
  );
}

export default Section;
Section.propTypes = {
  page: PropTypes.string,
  isProductView: PropTypes.any,
};
