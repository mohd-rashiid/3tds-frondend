import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import InfiniteScroll from 'react-infinite-scroll-component';

import { Box, Stack, Container } from '@mui/system';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { fetchGroups } from 'src/server/slice/groupSlice';
import { fetchBanners } from 'src/server/slice/bannerSlice';
import { fetchSpecialSales } from 'src/server/slice/specialSaleSlice';
import { getGroupState, getBannerState, getSpecialSaleState } from 'src/server/selectors/selector';

import SpecialSalePopup from './specialSalePopup';
import { BannerSkeleton } from './banner-skeleton';
import { OverlapList } from './group-layouts/overlapList';
import { BannerCarousal } from './group-layouts/bannerCarousal';
import { ListHorizontal } from './group-layouts/listHorrizontal';
import { ProductCarousal } from './group-layouts/productCarousal';
// import SpecialSalePopupCarousal from './specialSalePopupCarousal';
import { SpecialSellCarousal } from './group-layouts/specialSellCarousal';
import BrandListCarousel from '../brand/brandListCarousel/brand-list-carousel';

// import TopSlider from './top-slider';
// import Supports from './support-data';
// import HeroSlider from './hero-slider';
// import Highlight from './group-layouts/highlight';
// import ImageGrid from './group-layouts/imageGrid';
// import IconCarousal from './group-layouts/IconCarousal';

const TopSlider = React.lazy(() => import('./top-slider'));
const Supports = React.lazy(() => import('./support-data'));
const HeroSlider = React.lazy(() => import('./hero-slider'));
const Highlight = React.lazy(() => import('./group-layouts/highlight'));
const ImageGrid = React.lazy(() => import('./group-layouts/imageGrid'));
const IconCarousal = React.lazy(() => import('./group-layouts/IconCarousal'));

export default function HomeView() {
  // const { scrollYProgress } = useScroll();
  const dispatch = useDispatch();
  const { screenWidth } = useScreenWidth();

  const { groups } = useSelector(getGroupState);
  const { banners, loading } = useSelector(getBannerState);

  const DefaultModule = 'HOME';
  const mainBannerData = banners?.banners?.filter((item) => item.position === 'MAIN');

  const limit = 5;
  const total = groups?.total;
  const allPages = Math.ceil(total / limit);

  const [allGroups, setAllGroups] = useState([]);
  const [pages, setPages] = useState(1);

  const HandleFetchNextPage = () => {
    if (pages < allPages) {
      setPages((prevPages) => prevPages + 1);
    }
  };

  const paginatedGp = groups?.groups;
  const { specialSales } = useSelector(getSpecialSaleState);
  console.log('specialSales', specialSales);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: specialSales?.total || 20,
      state: {
        filter_data: {
          // is_deleted: false,
          // is_active: true,
        },
        // sort_data: {
        //   priority: 1,
        // },
      },
    };
    dispatch(fetchSpecialSales(credentials));
  }, [specialSales?.total, dispatch]);

  const [open, setOpen] = useState(false);

  
  const handleClose = () => {
    setOpen(false);


  };
  useEffect(() => {
    const SaleModalOped=sessionStorage.getItem('SaleModalOped')

    if(!SaleModalOped){

      setOpen(true);
      sessionStorage.setItem('SaleModalOped' ,true)
      const currentTime = new Date().getTime();
      sessionStorage.setItem('SaleModalOpendTime' ,currentTime)

    }
  }, []);
  // useEffect(() => {
  //   const SaleModalOpendTime=sessionStorage.getItem('SaleModalOpendTime')
  //   const currentTime = new Date().getTime();
  //   const oneDayInMs = 24 * 60 * 60 * 1000;

  //   if (currentTime - Number(SaleModalOpendTime) > oneDayInMs) {
  //     sessionStorage.setItem('SaleModalOped', false);
  //   }
  // }, []);
  useEffect(() => {
    if (paginatedGp?.length) {
      setAllGroups((prevGroups) => {
        const combinedGroups = [...prevGroups, ...paginatedGp];
        const uniqueGroups = combinedGroups.filter(
          (group, index, self) => index === self.findIndex((g) => g.uid === group.uid)
        );
        return uniqueGroups;
      });
    }
  }, [pages, paginatedGp]);

  useEffect(() => {
    const credentials = {
      page: pages,
      limit,
      state: {
        filter_data: {
          is_deleted: false,
          is_active: true,
          platform: { $in: ['COMMON', 'WEB'] },
        },
        sort_data: {
          priority: 1,
        },
      },
    };
    dispatch(fetchGroups(credentials));
  }, [dispatch, pages]);

  useEffect(() => {
    const credentials = {
      state: {
        module: DefaultModule,
        filter_data: {
          is_deleted: false,
        },
        sort_data: {
          priority: 1,
        },
      },
    };
    dispatch(fetchBanners(credentials));
  }, [dispatch]);

  const handleLayoutWithProduct = (group) => {
    switch (group.layout) {
      case 'IMAGE_GRID':
        return <ImageGrid groupDetail={group} />;
      case 'HIGHLIGHT':
        return <Highlight groupDetail={group} />;
      case 'ICON_CAROUSEL':
        return <IconCarousal groupDetail={group} />;
      case 'CAROUSEL':
        return <ProductCarousal groupDetail={group} />;
      case 'BANNER':
        return <BannerCarousal groupDetail={group} />;
      case 'LIST_HORIZONTAL':
        return <ListHorizontal groupDetail={group} />;
      case 'OVERLAP_LIST':
        return <OverlapList groupDetail={group} />;
      case 'SPECIAL_SELL_CAROUSEL':
        return <SpecialSellCarousal groupDetail={group} />;
      default:
        return '';
    }
  };

  const groupTypeHandler = (group) => {
    switch (group.type) {
      case 'BANNERS':
      case 'PRODUCTS':
      case 'CATEGORIES':
        // case 'BRANDS':
        return handleLayoutWithProduct(group);
      default:
        return handleLayoutWithProduct(group);
    }
  };

  const getMarginTop = () => {
    if (screenWidth < 1200) return 20;
    return 11;
  };
  const SpecialSaleData = specialSales?.specialSales;
  // {/* <ScrollProgress scrollYProgress={scrollYProgress} /> */}

  return (
    <>
      <SpecialSalePopup data={SpecialSaleData} open={open} handleClose={handleClose} />
      <Box mt={getMarginTop()} mb={2}>
        <Container maxWidth="xl">
          <TopSlider />
          {loading ? <BannerSkeleton /> : <HeroSlider bannerDetails={mainBannerData} />}
          <Supports />
        </Container>
        <div style={{ marginTop: '30px', marginBottom: '50px' }}>
          <InfiniteScroll
            scrollThreshold={0}
            dataLength={allGroups?.length || 0}
            next={HandleFetchNextPage}
            hasMore={pages < allPages}
            // loader={
            //   <Stack alignItems="center" spacing={1} justifyContent="center" sx={{ my: 10 }}>
            //     <Typography variant="body2">Hang on, loading inventory</Typography>
            //     <CircularProgress color="success" size={20} />
            //   </Stack>
            // }
          >
            <Stack spacing={5}>
              {allGroups?.map((group, idx) => (
                <Container key={idx} maxWidth="xl" sx={{ px: 2 }}>
                  <Box>{groupTypeHandler(group)}</Box>
                </Container>
              ))}
            </Stack>
          </InfiniteScroll>
        </div>
        <Container maxWidth="xl">
          <BrandListCarousel />
        </Container>
      </Box>
    </>
  );
}
