import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import InfiniteScroll from 'react-infinite-scroll-component';

import { Box, Stack } from '@mui/material';
import Container from '@mui/material/Container';

import { getWebPageState } from 'src/server/selectors/selector';
import { fetchAllPageSingleView, fetchAllSectionForPage } from 'src/server/slice/webPagesSlice';

import { useSettingsContext } from 'src/components/settings';

import FAQ from '../sections/faq';
import Carousel from '../sections/carousel';
import Highlight from '../sections/highlight';
import { BrandItemSkeleton } from '../webPages-skeleton';
import ProductVariant from '../sections/product-variant';

export default function PagesDetailsView({ id }) {
  const settings = useSettingsContext();
  const dispatch = useDispatch();
  const params = useParams();

  const { singlePage, loading, sections } = useSelector(getWebPageState);
  console.log(sections);
  const [allSections, setAllSections] = useState([]);
  const [pages, setPages] = useState(1);
  const total = sections?.total;
  const limit = 5;
  const allPages = Math.ceil(total / limit);

  useEffect(() => {
    dispatch(fetchAllPageSingleView({ pageTitle: params?.id }));
  }, [dispatch, params?.id]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      pageId: singlePage?.uid,
      state: {
        filter_data: {
          is_deleted: false,
        },
        sort_data: {
          priority: 1,
        },
      },
    };

    dispatch(fetchAllSectionForPage(credentials));
  }, [dispatch, params.id, singlePage?.uid]);

  const HandleFetchNextPage = () => {
    if (pages < allPages) {
      setPages((prevPages) => prevPages + 1);
    }
  };

  const paginatedSection = sections?.sections;

  useEffect(() => {
    if (paginatedSection?.length) {
      setAllSections((prevSections) => {
        const combinedSections = [...prevSections, ...paginatedSection];
        const uniqueGroups = combinedSections.filter(
          (section, index, self) => index === self.findIndex((s) => s.uid === section.uid)
        );
        return uniqueGroups;
      });
    }
  }, [pages, paginatedSection]);

  const renderSkeleton = <BrandItemSkeleton />;

  const handleSections = (section) => {
    switch (section?.layout) {
      case 'CAROUSEL':
        return <Carousel data={section} />;
      case 'HIGHLIGHT':
        return <Highlight data={section} />;
      case 'FAQ_DATA':
        return <FAQ data={section} />;
      case 'PRODUCT_VARIANT':
        return <ProductVariant data={section} />;

      // case 'ICON_CAROUSEL':
      //   return <IconCarousal groupDetail={group} />;
      // case 'CAROUSEL':
      //   return <ProductCarousal groupDetail={group} />;
      // case 'BANNER':
      //   return <BannerCarousal groupDetail={group} />;
      // case 'LIST_HORIZONTAL':
      //   return <ListHorizontal groupDetail={group} />;
      // case 'OVERLAP_LIST':
      //   return <OverlapList groupDetail={group} />;
      // case 'SPECIAL_SELL_CAROUSEL':
      //   return <SpecialSellCarousal groupDetail={group} />;
      default:
        return '';
    }
  };

  return (
    <Box>
      <Container
        className="padding-zero"
        maxWidth={settings.themeStretch ? false : 'xl'}
        sx={{
          mb: 15,
          minHeight: '500px',
        }}
      >
        {loading && renderSkeleton}
        <Stack>
          <InfiniteScroll
            scrollThreshold={0}
            dataLength={allSections?.length || 0}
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
              {allSections?.map((section, idx) => (
                <Container key={idx} maxWidth="xl" sx={{ px: 2 }}>
                  <Box>{handleSections(section)}</Box>
                </Container>
              ))}
            </Stack>
          </InfiniteScroll>
        </Stack>
      </Container>
    </Box>
  );
}
PagesDetailsView.displayName = 'BrandDetailsView';

PagesDetailsView.propTypes = {
  id: PropTypes.string,
};
