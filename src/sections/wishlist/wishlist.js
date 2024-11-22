'use client';

import dynamic from 'next/dynamic';
import React, { useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useDispatch, useSelector } from 'react-redux';

import { Stack, Container } from '@mui/system';
import { Box, Grid, Divider, IconButton, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useResponsive } from 'src/hooks/useResponsive';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useLocalizedText from 'src/hooks/useLocalizedText';

import { colors } from 'src/utils/colors';

import { getProductState } from 'src/server/selectors/selector';
import { fetchAllProducts } from 'src/server/slice/productSlice';

import { useSettingsContext } from 'src/components/settings';

import { WishlistItemSkeleton } from './wishlist-skeleton';

const Iconify = dynamic(() => import('src/components/iconify'), { ssr: false });
const OspLink = dynamic(() => import('src/components/link/osp-link'), { ssr: false });

const ProductCardThree = dynamic(() => import('src/sections/product/cards/product-card-3'), {
  ssr: false,
});
const ProductCardThreeMobile = dynamic(
  () => import('src/sections/product/cards/product-card-3-mobile'),
  { ssr: false }
);

const ProductCardOne = dynamic(() => import('../product/cards/product-card-one'), { ssr: false });

export const Wishlist = () => {
  const { isTab, isSmallTab } = useResponsive();
  const { isMobile } = useScreenWidth();
  const dispatch = useDispatch();
  const rtl = useLayoutStyle();
  const getText = useLocalizedText();
  const settings = useSettingsContext();

  const { loading, products } = useSelector(getProductState);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 5,
      state: {
        filter_data: {
          is_deleted: false,
          is_active: true,
        },
      },
    };
    dispatch(fetchAllProducts(credentials));
  }, [dispatch]);

  const renderSkeleton = (
    <Grid container spacing={2} sx={{ p: 2 }}>
      {[...Array(4)].map((_, index) => (
        <Grid item key={index} xs={12} sm={3} md={3} lg={3}>
          <WishlistItemSkeleton />
        </Grid>
      ))}
    </Grid>
  );
  const renderList = (
    <Container
      maxWidth={settings.themeStretch ? false : 'xl'}
      sx={{
        mb: 15,
        my: isMobile ? 2 : 4,
      }}
    >
      <Typography variant="h6" mb={2} color="grey">
        {getText('wishlist')} ( {products?.products?.length} {getText('item')} )
      </Typography>
      <Grid item container spacing={1} className="mt-3">
        {products?.products?.map((item, key) => (
          <Grid item key={key} md={6} sm={12} xs={12} xl={6} pb={isMobile ? 2 : 2}>
            {isMobile || isTab || isSmallTab ? (
              <ProductCardThreeMobile product={item} />
            ) : (
              <ProductCardThree product={item} />
            )}
          </Grid>
        ))}
      </Grid>
      <OspLink
        href={paths.public.products}
        sx={{ '&:hover': { textDecoration: 'none' }, position: 'relative' }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
          <Typography variant="h6" color="black">
            {getText('products')}
          </Typography>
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
        </Stack>
        <Divider sx={{ mb: 2, mt: 1 }} />
        <Box
          sx={{
            backgroundColor: colors.themeSecondary,
            height: 2,
            width: 150,
            position: 'absolute',
            bottom: '1px',
          }}
        />
      </OspLink>
      <Box mt={2}>
        <Swiper
          autoplay={false}
          navigation={{
            prevEl: '.custom_prev_i1',
            nextEl: '.custom_next_i1',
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
          {products?.products?.map((item, key) => (
            <SwiperSlide key={key}>
              <ProductCardOne key={key} product={item} noCart="no-cart" />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Container>
  );
  return <>{loading ? renderSkeleton : renderList}</>;
};

Wishlist.propTypes = {};
