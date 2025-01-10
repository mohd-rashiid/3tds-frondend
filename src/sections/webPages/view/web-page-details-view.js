import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack } from '@mui/material';
import Container from '@mui/material/Container';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { getWebPageState } from 'src/server/selectors/selector';
import { fetchAllPageSingleView, fetchAllSectionForPage } from 'src/server/slice/webPagesSlice';

import { useSettingsContext } from 'src/components/settings';

import Carousel from '../sections/carousel';
import Highlight from '../sections/highlight';
// import SubBannerCarousel from '../';
import { BrandItemSkeleton } from '../webPages-skeleton';

export default function PagesDetailsView({ id }) {
  const settings = useSettingsContext();
  const dispatch = useDispatch();
  // const width = useScreenWidth();
  const { isMobile, screenWidth } = useScreenWidth();
  // const isBellowTab = width < 768;
  // const removeArrow = id?.replaceAll('-', ' ');
  const params = useParams();

  console.log(params);

  const { singlePage, loading,sections } = useSelector(getWebPageState);

  console.log(sections);

  useEffect(() => {
    dispatch(fetchAllPageSingleView({ pageTitle: params?.id }));
  }, [dispatch, params?.id]);

  // const brandSingleViewData = brandSingleView;

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      pageId: singlePage?.uid,
      state: {
        filter_data: {
          is_deleted: false,
          // page: params?.id,
        },
        sort_data: {
          priority: 1,
        },
      },
    };

    dispatch(fetchAllSectionForPage(credentials));
  }, [dispatch, params.id, singlePage?.uid]);

  // const productData = brandProduct?.products || [];

  const renderSkeleton = <BrandItemSkeleton />;

  // const renderError = (
  //   <EmptyContent
  //     filled
  //     title="Brand not found"
  //     action={
  //       <Button
  //         component={RouterLink}
  //         href={paths.public.products}
  //         startIcon={<Iconify icon="eva:arrow-ios-back-fill" width={16} />}
  //         sx={{ mt: 3 }}
  //       >
  //         Back to List
  //       </Button>
  //     }
  //     sx={{ py: 10 }}
  //   />
  // );

  // const renderProductSkeleton = (
  //   <>
  //     {[...Array(16)].map((_, index) => (
  //       <ProductItemSkeleton key={index} />
  //     ))}
  //   </>
  // );

  // const renderBrand = brandSingleViewData?.uid && (
  //   <Grid container spacing={2} className="null-margin-calculate">
  //     {/* <Grid xs={12} md={12} lg={12} mt={{ xs: 0.5, md: 0 }} px={{ xs: 1, md: 2 }}>
  //       <SubBannerCarousel bannerData={subBanner} />
  //     </Grid> */}

  //     <Box
  //       px={3}
  //       gap={3}
  //       display="grid"
  //       width="100%"
  //       gridTemplateColumns={{
  //         xs: 'repeat(2, 1fr)',
  //         sm: 'repeat(3, 1fr)',
  //         md: 'repeat(4, 1fr)',
  //         lg: 'repeat(6, 1fr)',
  //       }}
  //     >
  //       {brandProductLoading ? (
  //         renderProductSkeleton
  //       ) : (
  //         <>
  //           {productData?.map((product, key) => (
  //             <ProductCardOne key={key} product={product} />
  //           ))}
  //         </>
  //       )}
  //     </Box>
  //   </Grid>
  // );
  // const renderPagesSection = <Stack><Carousel data={sections}/></Stack>;

  const getMarginTop = () => {
    if (isMobile) return 0;
    if (screenWidth < 900) return 17;
    if (screenWidth < 1200) return 8;
    return 0;
  };

  const handleSections = (section) => {
    switch (section?.layout) {
      case 'CAROUSEL':
        return <Carousel data={section} />
        case 'HIGHLIGHT':
          return <Highlight data={section} />
      default:
       return ''
    }
  }

  // const handleBannerHeader = () => {
  //   if (subBrands?.brands?.length <= 0 && mainBanner?.length >= 1) {
  //     return 'banner';
  //   }

  //   return '';
  // };

  return (
    <Box mt={getMarginTop()}>
      {/* {handleBannerHeader() !== 'banner' && (
        <Container maxWidth="xl" className="custom-padding-brand">
          <Stack
            className="sub-Brand "
            direction={{ xs: 'column', md: 'row' }}
            alignItems="center"
            justifyContent="space-between"
            spacing={{ xs: 3, md: 15 }}
            sx={{
              backgroundColor: '#F3F3FC',
              padding: { xs: '0px 15px 16px 15px', lg: '0px 15px 16px 30px' },
            }}
          >
            <Stack flex={3}>
              <Box
                sx={{
                  backgroundColor: '#fff',
                  height: isBellowTab ? '110px' : '140px',
                  width: isBellowTab ? '110px' : '140px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'rgba(0, 0, 0, 0.04) 0px 3px 5px',
                }}
              >
                {brandSingleViewData?.logo?.url ? (
                  <Image
                    alt={brandSingleViewData?.logo?.public_id}
                    src={brandLogo}
                    sx={{ padding: '12px' }}
                    imageStyle={{
                      aspectRatio: 1 / 1,
                    }}
                  />
                ) : (
                  <Stack sx={{ p: isMobile ? 1 : 2 }}>
                    <Box component="div">
                      <TextMaxLine variant="subtitle1" line={2}>
                        {translatedBrandName}
                      </TextMaxLine>
                    </Box>
                  </Stack>
                )}
              </Box>
            </Stack>

            <Stack
              sx={{
                alignItems: 'center',
                justifyContent: 'start',
                flexDirection: 'row',
                gap: 2,
                overflowX: 'scroll',
                '&::-webkit-scrollbar': {
                  display: 'none',
                },
                maxWidth: '100%',
              }}
            >
              {subBrands?.brands?.map((item, key) => (
                <OspLink
                  sx={{ '&:hover': { textDecoration: 'none' } }}
                  key={paths.public.brandView(item?.name?.english?.replace(/ /g, '-'))}
                  href={`${paths.public.brandView(item?.name?.english?.replace(/ /g, '-'))}`}
                >
                  <Stack
                    sx={{ padding: '5px' }}
                    alignItems="center"
                    justifyContent="center"
                    spacing={0.5}
                  >
                    <SubBrandLogoImage item={item} />
                    {TranslateSubBrandName(item?.name)}
                  </Stack>
                </OspLink>
              ))}
            </Stack>
          </Stack>
        </Container>
      )} */}

      <Container
        className="padding-zero"
        maxWidth={settings.themeStretch ? false : 'xl'}
        sx={{
          mt: { xs: 0, md: 1, sm: 3 },
          mb: 15,
          minHeight: '500px',
        }}
      >
        {loading && renderSkeleton}

        {/* {!brandLoading && !brandSingleViewData?.uid && renderError} */}

        {/* {handleBannerHeader() === 'banner' && (
          <Box px={{ xs: 0, md: 2 }} mt={{ xs: 0, md: 4 }}>
            <Banners bannerData={mainBanner} />
          </Box>
        )} */}

        {/* {productData?.length <= 0 && (
          <Box sx={{ width: '100%', margin: 'auto' }}>{renderNotFound}</Box>
        )} */}

        {!loading && singlePage?.uid && sections?.sections?.map((item, key)=>(
          <Stack key={key}>
            {handleSections(item)}
          </Stack>
        ))}
      </Container>
    </Box>
  );
}
PagesDetailsView.displayName = 'BrandDetailsView';

PagesDetailsView.propTypes = {
  id: PropTypes.string,
};
