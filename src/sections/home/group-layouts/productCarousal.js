import Slider from 'react-slick';
import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useRef, useState, useEffect } from 'react';
import { Autoplay, Navigation } from 'swiper/modules';
import { useDispatch, useSelector } from 'react-redux';

import { Box } from '@mui/system';
import { Stack, Divider, Typography, IconButton } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { colors } from 'src/utils/colors';

import { getProductState } from 'src/server/selectors/selector';
import { fetchAllProducts } from 'src/server/slice/productSlice';

import Iconify from 'src/components/iconify';
import OspLink from 'src/components/link/osp-link';

import ProductCardOne from 'src/sections/product/cards/product-card-one';

import { MainBannerCarousel } from '../MainBannerCarousel';
// SwiperCore.use([Navigation, Autoplay]);

export const ProductCarousal = ({ groupDetail }) => {
  const getText = useLocalizedText();
  const { isMobile } = useScreenWidth();
  const rtl = useLayoutStyle();
  const dispatch = useDispatch();
  const swiperRef = useRef(null);
  // const swiperRefMain = useRef(null);
  const { products } = useSelector(getProductState);
  const sliderRef = useRef();
  const [currentSlidesPerView, setCurrentSlidesPerView] = useState(0);

  const categories = groupDetail?.type === 'SINGLE_CATEGORY' && groupDetail?.categories[0]?.uid;
  const brands = groupDetail?.type === 'SINGLE_BRAND' && groupDetail?.brands[0]?.uid;
  const collections = groupDetail?.type === 'SINGLE_COLLECTION' && groupDetail?.collections[0]?.uid;
  const specialSales =
    groupDetail?.type === 'SINGLE_SPECIAL_SALE' && groupDetail?.special_sales[0]?.uid;

  const handleProductData = () => {
    if (
      groupDetail?.is_live &&
      (groupDetail?.type === 'SINGLE_CATEGORY' ||
        groupDetail?.type === 'SINGLE_COLLECTION' ||
        groupDetail?.type === 'SINGLE_BRAND' ||
        groupDetail?.type === 'SINGLE_SPECIAL_SALE' ||
        groupDetail?.type === 'PRODUCTS')
    ) {
      return products?.products;
    }
    return groupDetail?.products;
  };

  const finalGroupWithActiveProducts = handleProductData()?.filter(
    (item) => item?.is_active === true && item?.is_deleted === false
  );

  useEffect(() => {
    if (groupDetail?.is_live) {
      const credentials = {
        page: 1,
        search: '',
        limit: 10,
        state: {
          filter_data: {
            is_active: true,
            is_deleted: false,
            is_variant: false,
            ...(categories && {
              categories: {
                $in: [categories],
              },
            }),
            ...(brands && {
              brands: {
                $in: [brands],
              },
            }),
            ...(collections && {
              collections: {
                $in: [collections],
              },
            }),
            ...(specialSales && {
              special_sales: {
                $in: [specialSales],
              },
            }),
          },
          sort_data: {
            createdAt: -1,
          },
        },
      };
      dispatch(fetchAllProducts(credentials));
    }
  }, [dispatch, groupDetail, categories, brands, collections, specialSales]);

  const translatedTitle = useTranslatedText(groupDetail?.title);

  // const Settings = {
  //   dots: false,
  //   infinite: false,
  //   speed: 500,
  //   slidesToShow: 1,
  //   slidesToScroll: 1,
  //   centerPadding: 20,
  //   draggable: true,
  //   initialSlide: 1,
  // };
  useEffect(() => {
    const updateSlidesPerView = () => {
      if (swiperRef.current) {
        setCurrentSlidesPerView(swiperRef?.current?.params?.slidesPerView);
      }
    };

    updateSlidesPerView(); // Initial update
    window.addEventListener('resize', updateSlidesPerView); // Update on resize

    return () => {
      window.removeEventListener('resize', updateSlidesPerView);
    };
  }, []);
  return (
    <Stack>
      {translatedTitle && (
        <OspLink href={groupDetail?.link} sx={{ '&:hover': { textDecoration: 'none' } }}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
            <Box position="relative">
              <Typography variant="body1" fontSize={isMobile ? 18 : 20} color="black">
                {translatedTitle}
              </Typography>
              <Box
                sx={{
                  backgroundColor: colors.themeSecondary,
                  height: 2,
                  width: 150,
                  position: 'absolute',
                  bottom: -9,
                }}
              />
            </Box>

            {groupDetail?.link && (
              <Typography
                variant="body2"
                display="flex"
                alignItems="center"
                gap={2}
                color="text.disabled"
              >
                {getText('view_all')}
                {rtl ? (
                  <IconButton
                    sx={{
                      backgroundColor: colors.themePrimary,
                      borderRadius: '50%',
                      p: isMobile ? '5px' : 0.5,
                      '&:hover': {
                        backgroundColor: colors.themePrimary,
                      },
                    }}
                  >
                    <Iconify
                      icon="solar:alt-arrow-left-outline"
                      width={isMobile ? 12 : 20}
                      color="white"
                    />
                  </IconButton>
                ) : (
                  <IconButton
                    sx={{
                      backgroundColor: colors.themePrimary,
                      borderRadius: '50%',
                      p: isMobile ? '5px' : 0.5,
                      '&:hover': {
                        backgroundColor: colors.themePrimary,
                      },
                    }}
                  >
                    <Iconify
                      icon="solar:alt-arrow-right-outline"
                      width={isMobile ? 12 : 20}
                      color="white"
                    />
                  </IconButton>
                )}
              </Typography>
            )}
          </Stack>
          <Divider sx={{ mb: 2, mt: 1 }} />
        </OspLink>
      )}
      <Box sx={{ position: 'relative' }}>
        <Slider
          ref={sliderRef}
          modules={[Navigation, Autoplay]}
          slidesPerView={1}
          spaceBetween={20}
          loop={false}
          speed={500}
          // onSwiper={(swiper) => {
          //   swiperRefMain.current = swiper;
          // }}
        >
          {groupDetail?.images?.map((item, key) => (
            <OspLink href={groupDetail?.link || ''} key={key}>
              <MainBannerCarousel bannerDetail={item} />
            </OspLink>
          ))}
        </Slider>
        {groupDetail?.images?.length > 1 && (
          <>
            <IconButton
              sx={{
                position: 'absolute',
                top: '50%',
                right: '10px',
                zIndex: 9,
                transform: 'translateY(-50%)',
              }}
              onClick={() => sliderRef.current?.slickNext()}
            >
              {rtl ? (
                <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
              ) : (
                <ChevronRightRoundedIcon sx={{ color: 'black' }} />
              )}
            </IconButton>

            <IconButton
              onClick={() => sliderRef.current?.slickPrev()}
              sx={{
                position: 'absolute',
                top: '50%',
                left: '10px',
                zIndex: 9,
                transform: 'translateY(-50%)',
              }}
            >
              {rtl ? (
                <ChevronRightRoundedIcon sx={{ color: 'black' }} />
              ) : (
                <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
              )}
            </IconButton>
          </>
        )}
      </Box>
      <Box mt={2} sx={{ position: 'relative' }}>
        <Swiper
          autoplay={false}
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: '.custom_prev_i1',
            nextEl: '.custom_next_i1',
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            setCurrentSlidesPerView(swiper.params.slidesPerView); // initial set
          }}
          onResize={() => {
            if (swiperRef.current) {
              setCurrentSlidesPerView(swiperRef.current.params.slidesPerView);
            }
          }}
          spaceBetween={10}
          className="custom-class position-relative"
          breakpoints={{
            300: {
              slidesPerView: 2,
            },
            480: {
              slidesPerView: 2,
            },
            600: {
              slidesPerView: 3,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 4,
            },
            1200: {
              slidesPerView: 6.5,
            },
          }}
        >
          {finalGroupWithActiveProducts?.map((item, key) => (
            <SwiperSlide key={key}>
              <ProductCardOne key={key} product={item} />
            </SwiperSlide>
          ))}
        </Swiper>
        {finalGroupWithActiveProducts?.length > currentSlidesPerView && (
          <>
            <IconButton
              sx={{
                position: 'absolute',
                top: '50%',
                right: '10px',
                zIndex: 9,
                transform: 'translateY(-50%)',
              }}
              onClick={() => swiperRef.current?.slideNext()}
            >
              {rtl ? (
                <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
              ) : (
                <ChevronRightRoundedIcon sx={{ color: 'black' }} />
              )}
            </IconButton>

            <IconButton
              onClick={() => swiperRef.current?.slidePrev()}
              sx={{
                position: 'absolute',
                top: '50%',
                left: '10px',
                zIndex: 9,
                transform: 'translateY(-50%)',
              }}
            >
              {rtl ? (
                <ChevronRightRoundedIcon sx={{ color: 'black' }} />
              ) : (
                <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
              )}
            </IconButton>
          </>
        )}
      </Box>
    </Stack>
  );
};

ProductCarousal.displayName = 'ProductCarousal';

ProductCarousal.propTypes = {
  groupDetail: PropTypes.any,
};
