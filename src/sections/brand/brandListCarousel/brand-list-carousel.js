import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box } from '@mui/system';
import { Stack, Divider, IconButton, Typography } from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';

import { colors } from 'src/utils/colors';

import { fetchBrands } from 'src/server/slice/brandSlice';
import { getBrandState } from 'src/server/selectors/selector';

import Iconify from 'src/components/iconify';
import OspLink from 'src/components/link/osp-link';

import BrandSlider from 'src/sections/home/group-layouts/subItem/brand-slider';

export default function BrandListCarousel() {
  const dispatch = useDispatch();
  const getText = useLocalizedText();
  const rtl = useLayoutStyle();

  const { isMobile } = useScreenWidth();

  const { brands } = useSelector(getBrandState);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: brands?.total || 20,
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
    dispatch(fetchBrands(credentials));
  }, [brands?.total, dispatch]);

  const handleData = () => {
    const brandData = brands?.brands;
    return brandData;
  };

  return (
    <>
      <OspLink href="/brands" sx={{ '&:hover': { textDecoration: 'none' } }}>
        <Stack direction="row" justifyContent="space-between" alignItems="flex-end">
          <Box position="relative">
            <Typography variant="body1" fontSize={isMobile ? 18 : 20} color="black">
              {getText('top_brands')}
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

          <Typography
            variant="body2"
            display="flex"
            alignItems="center"
            gap={2}
            color="text.disabled"
          >
            {getText('view_all')}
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
                icon={`solar:alt-arrow-${rtl ? 'left' : 'right'}-outline`}
                width={isMobile ? 12 : 20}
                color="white"
              />
            </IconButton>
          </Typography>
        </Stack>
        <Divider sx={{ mb: 2, mt: 1 }} />
      </OspLink>
      <BrandSlider handleData={handleData} />
    </>
  );
}
