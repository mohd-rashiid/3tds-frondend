import PropTypes from 'prop-types';
import React, { Fragment, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack, Divider, Typography, IconButton } from '@mui/material';

// import { useResponsive } from 'src/hooks/useResponsive';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { colors } from 'src/utils/colors';

import { getProductState } from 'src/server/selectors/selector';
import { fetchAllProducts } from 'src/server/slice/productSlice';

import Iconify from 'src/components/iconify';
import OspLink from 'src/components/link/osp-link';

import ProductCardThree from 'src/sections/product/cards/product-card-3';
import ProductCardThreeMobile from 'src/sections/product/cards/product-card-3-mobile';

export const SpecialSellCarousal = ({ groupDetail }) => {
  const getText = useLocalizedText();
  const { isMobile } = useScreenWidth();
  const rtl = useLayoutStyle();
  const { screenWidth } = useScreenWidth();
  const dispatch = useDispatch();

  const { products } = useSelector(getProductState);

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

  return (
    <Box position="relative">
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
              <Typography fontSize={14} display="flex" alignItems="center" gap={1} color="gray">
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
      <Box
        columnGap={2}
        rowGap={1.5}
        display="grid"
        gridTemplateColumns={{
          xs: `repeat(1, 1fr)`,
          sm: `repeat(2, 1fr)`,
          md: 'repeat(2, 1fr)',
          lg: `repeat(2, 1fr)`,
        }}
      >
        {finalGroupWithActiveProducts?.map((item, key) => (
          <Fragment key={key}>
            {screenWidth < 1250 ? (
              <ProductCardThreeMobile product={item} />
            ) : (
              <ProductCardThree product={item} />
            )}
          </Fragment>
        ))}
      </Box>
    </Box>
  );
};

SpecialSellCarousal.propTypes = {
  groupDetail: PropTypes.any,
};
