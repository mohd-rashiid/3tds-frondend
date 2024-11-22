'use client';

import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Grid } from '@mui/material';
import Container from '@mui/material/Container';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { fetchBrands } from 'src/server/slice/brandSlice';
import { getBrandSate } from 'src/server/selectors/selector';

import { useSettingsContext } from 'src/components/settings';

import { BrandItemSkeleton } from './brand-skeleton';

export default function OrderListView() {
  const settings = useSettingsContext();
  const dispatch = useDispatch();

  const { isMobile } = useScreenWidth();

  const { loading } = useSelector(getBrandSate);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 20,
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
  }, [dispatch]);

  const renderSkeleton = (
    <Grid container spacing={2} sx={{ p: 2 }}>
      {[...Array(16)].map((_, index) => (
        <Grid item key={index} xs={4} sm={3} md={3} lg={1.5}>
          <BrandItemSkeleton />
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
      Order List
    </Container>
  );

  return <>{loading ? renderSkeleton : renderList}</>;
}
