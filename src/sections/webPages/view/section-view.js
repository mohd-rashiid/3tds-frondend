import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
// import InfiniteScroll from 'react-infinite-scroll-component';

import Container from '@mui/material/Container';
import { Box, Stack, Typography } from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { getWebPageState } from 'src/server/selectors/selector';
import { fetchAllPageSingleView, fetchAllSectionForPage } from 'src/server/slice/webPagesSlice';

import { useSettingsContext } from 'src/components/settings';

import FAQ from '../sections/faq';
import Carousel from '../sections/carousel';
import ImageGrid from '../sections/imageGrid';
import Highlight from '../sections/highlight';
import WideContent from '../sections/wideContent';
import Testimonial from '../sections/testimonial';
import ShortContent from '../sections/shortContent';
import VideoSection from '../sections/videoSection';
import { BrandItemSkeleton } from '../webPages-skeleton';
import ProductVariant from '../sections/product-variant';

export default function SectionView({ page, isProductView }) {
  const settings = useSettingsContext();
  const dispatch = useDispatch();
  const params = useParams();
  const { screenWidth } = useScreenWidth();
  // console.log(isProductView);

  const { singlePage, loading, sections } = useSelector(getWebPageState);
  const [allSections, setAllSections] = useState([]);
  // const [pages, setPages] = useState(1);
  // const total = sections?.total;
  console.log(page);
  // console.log(singlePage);

  const limit = 20;
  // const allPages = Math.ceil(total / limit);
  const pageName = page?.title?.english.replace(/ /g, '-');
  const pageUrl = page?.url;
  // console.log(pageName)
  useEffect(() => {
    dispatch(fetchAllPageSingleView({ pageTitle: pageName || pageUrl || params?.id }));
  }, [dispatch, pageName, pageUrl, params?.id]);

  useEffect(() => {
    if (singlePage?.uid) {
      const credentials = {
        page: 1,
        search: '',
        limit,
        pageId: singlePage?.uid,
        state: {
          filter_data: {
            is_active: true,
            is_deleted: false,
            platform: { $in: ['COMMON', 'WEB'] },
          },
          sort_data: {
            priority: 1,
          },
        },
      };
      if (!isProductView && singlePage?.uid) {
        dispatch(fetchAllSectionForPage(credentials));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dispatch, params.id, singlePage?.uid]);

  // const HandleFetchNextPage = () => {
  //   if (pages < allPages) {
  //     setPages((prevPages) => prevPages + 1);
  //   }
  // };

  const paginatedSection = sections?.sections;

  useEffect(() => {
    if (paginatedSection?.length) {
      setAllSections((prevSections) => {
        const combinedSections = [...prevSections, ...paginatedSection];
        const uniqueSections = combinedSections?.filter(
          (section, index, self) => index === self.findIndex((s) => s.uid === section.uid)
        );
        return uniqueSections;
      });
    }
  }, [paginatedSection]);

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
      case 'IMAGE_GRID':
        return <ImageGrid data={section} />;
      case 'WIDE_CONTENT':
        return <WideContent data={section} />;
      case 'SHORT_CONTENT':
        return <ShortContent data={section} />;
      case 'VIDEO':
        return <VideoSection data={section} />;
      case 'TESTIMONIAL':
        return <Testimonial data={section} />;
      default:
        return '';
    }
  };

  const getMarginTop = () => {
    if (screenWidth < 1200) return 10;
    return 0;
  };
  const translatedProductName = useTranslatedText(singlePage?.title ? singlePage?.title : '');

  // console.log(paginatedSection);
  return (
    <>
      {paginatedSection?.length > 0 ? (
        <Box mt={getMarginTop()}>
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
              {/* <InfiniteScroll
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
            <Stack spacing={0}>
              {allSections?.map((section, idx) => (
                <Container key={idx} maxWidth="xl" sx={{ px: 2 }}>
                  <Box>{handleSections(section)}</Box>
                </Container>
              ))}
            </Stack>
          </InfiniteScroll> */}
              {allSections?.map((section, idx) => (
                <Box>{handleSections(section)}</Box>
              ))}
            </Stack>
          </Container>
        </Box>
      ) : (
        <Stack height="100vh" alignItems="center" justifyContent="center">
          <Typography variant="h4" textAlign="center" px={4}>
            {translatedProductName}
          </Typography>
          <Typography variant="body2" color="grey">
            No Sections added yet
          </Typography>
        </Stack>
      )}
    </>
  );
}
SectionView.displayName = 'BrandDetailsView';

SectionView.propTypes = {
  page: PropTypes.string,
  isProductView: PropTypes.string,
};
