import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { getSpecialSaleState } from 'src/server/selectors/selector';
import { fetchSpecialSales } from 'src/server/slice/specialSaleSlice';

import { SplashScreen } from 'src/components/loading-screen';

import SpecialSalePopup from './specialSalePopupCarousal';

// import SpecialSalePopup from './specialSalePopup';

// import HomeView from './home-view';
// import HomeViewMobile from './home-view-mobile';

const HomeViewMobile = React.lazy(() => import('./home-view-mobile'));
const HomeView = React.lazy(() => import('./home-view'));

function Home() {
  const dispatch = useDispatch();
  const { screenWidth } = useScreenWidth();

  const { specialSales } = useSelector(getSpecialSaleState);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: specialSales?.total || 20,
      state: {
        filter_data: {
          is_deleted: false,
          is_active: true,
        },
        // sort_data: {
        //   priority: 1,
        // },
      },
    };
    dispatch(fetchSpecialSales(credentials));
  }, [specialSales?.total, dispatch]);

  const SpecialSaleData = specialSales?.specialSales;

  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  useEffect(() => {
    const SaleModalOped = sessionStorage.getItem('SaleModalOped');

    if (!SaleModalOped) {
      setOpen(true);
      sessionStorage.setItem('SaleModalOped', true);
    }
  }, []);

  return screenWidth < 700 ? (
    <React.Suspense fallback={<SplashScreen />}>
      {SpecialSaleData?.length > 0 && (
        <SpecialSalePopup data={SpecialSaleData} open={open} handleClose={handleClose} />
      )}
      <HomeViewMobile />
    </React.Suspense>
  ) : (
    <React.Suspense fallback={<SplashScreen />}>
      {SpecialSaleData?.length > 0 && (
        <SpecialSalePopup data={SpecialSaleData} open={open} handleClose={handleClose} />
      )}
      <HomeView />
    </React.Suspense>
  );
}

export default Home;
