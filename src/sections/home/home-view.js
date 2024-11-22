'use client';

import dynamic from 'next/dynamic';
import { useScroll } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import { useRef, useState, useEffect, useCallback } from 'react';

import { Box, Stack, Container } from '@mui/system';

import { useOffSetTop } from 'src/hooks/use-off-set-top';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import { useValidateCache } from 'src/hooks/useValidateCache';

import { fetchGroups } from 'src/server/slice/groupSlice';
import { fetchBanners } from 'src/server/slice/bannerSlice';
import { getGroupState, getBannerState } from 'src/server/selectors/selector';

import { BannerSkeleton } from './banner-skeleton';
import { OverlapList } from './group-layouts/overlapList';
import { BannerCarousal } from './group-layouts/bannerCarousal';
import { ListHorizontal } from './group-layouts/listHorrizontal';
import { ProductCarousal } from './group-layouts/productCarousal';
import { SpecialSellCarousal } from './group-layouts/specialSellCarousal';

const InfiniteScroll = dynamic(() => import('react-infinite-scroll-component'), { ssr: false });

const TopSlider = dynamic(() => import('./top-slider'), { ssr: false });
const Supports = dynamic(() => import('./support-data'), { ssr: false });
const HeroSlider = dynamic(() => import('./hero-slider'), {
  ssr: false,
  loading: () => <BannerSkeleton />,
});
const ImageGrid = dynamic(() => import('./group-layouts/imageGrid'), { ssr: false });
const Highlight = dynamic(() => import('./group-layouts/highlight'), { ssr: false });
const IconCarousal = dynamic(() => import('./group-layouts/IconCarousal'), { ssr: false });

const MainLayout = dynamic(() => import('src/layouts/main'), { ssr: false });

const ScrollProgress = dynamic(() => import('src/components/scroll-progress'), { ssr: false });

export default function HomeView() {
  const { scrollYProgress } = useScroll();
  const dispatch = useDispatch();
  const { screenWidth } = useScreenWidth();

  const { groups } = useSelector(getGroupState);
  const { banners, loading } = useSelector(getBannerState);

  const DefaultModule = 'HOME';
  const cache = useSelector((state) => state.banners.cache);
  const cachedBanner = cache[DefaultModule];

  const isCacheValid = useValidateCache(cachedBanner?.cachedTime);

  const cacheDataAvailable = cachedBanner !== undefined && cachedBanner?.banners?.length > 0;

  const mainBannerData =
    cacheDataAvailable && isCacheValid
      ? cachedBanner?.banners
      : banners?.banners?.filter((item) => item.position === 'MAIN');

  const limit = 2;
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

  const handleGroupData = useCallback(() => {
    const commonData = paginatedGp?.filter((item) => item?.platform === 'COMMON') || [];
    const webData = paginatedGp?.filter((item) => item?.platform === 'WEB') || [];
    return [...commonData, ...webData];
  }, [paginatedGp]);

  useEffect(() => {
    setAllGroups((prevGroups) => [...prevGroups, ...handleGroupData()]);
  }, [pages, handleGroupData]);

  const ids = allGroups?.map((o) => o.uid);

  const filteredFinalGp = allGroups.filter(({ uid }, index) => !ids.includes(uid, index + 1));

  const orderedList = filteredFinalGp?.sort((a, b) => a.priority - b.priority);

  const ref = useRef();

  const offset = useOffSetTop(2, {
    container: ref,
  });

  useEffect(() => {
    if (offset) {
      const credentials = {
        page: pages,
        search: '',
        limit,
        state: {
          filter_data: {
            is_deleted: false,
            is_active: true,
          },
          sort_data: {
            priority: 1,
          },
        },
      };
      dispatch(fetchGroups(credentials));
    }
  }, [dispatch, offset, pages]);

  useEffect(() => {
    if (!cacheDataAvailable && !isCacheValid) {
      const credentials = {
        page: 1,
        search: '',
        limit: 10,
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
    }
  }, [dispatch, cacheDataAvailable, isCacheValid]);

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
      case 'BRANDS':
        return handleLayoutWithProduct(group);
      default:
        return handleLayoutWithProduct(group);
    }
  };

  const getMarginTop = () => {
    if (screenWidth < 1200) return 20;
    return 11;
  };

  return (
    <MainLayout>
      <ScrollProgress scrollYProgress={scrollYProgress} />

      <Box mt={getMarginTop()} mb={2}>
        <Container maxWidth="xl">
          <TopSlider />
          {loading ? <BannerSkeleton /> : <HeroSlider bannerDetails={mainBannerData} />}
          <Supports />
        </Container>

        <div ref={ref} style={{ marginTop: offset ? 0 : '100px' }}>
          <InfiniteScroll
            scrollThreshold={0.6}
            dataLength={filteredFinalGp?.length ?? 0}
            next={HandleFetchNextPage}
            hasMore={pages < allPages}
          >
            <Stack spacing={5}>
              {orderedList?.map((group, idx) => (
                <Container key={idx} maxWidth="xl" sx={{ px: 2 }}>
                  <Box>{groupTypeHandler(group)}</Box>
                </Container>
              ))}
            </Stack>
          </InfiniteScroll>
        </div>
      </Box>
    </MainLayout>
  );
}
