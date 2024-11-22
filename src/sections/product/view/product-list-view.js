'use client';

import dynamic from 'next/dynamic';
import { useDispatch, useSelector } from 'react-redux';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Stack from '@mui/material/Stack';
import { Chip, Grid } from '@mui/material';
import Container from '@mui/material/Container';

import { paths } from 'src/routes/paths';

import { useBoolean } from 'src/hooks/use-boolean';
import { useResponsive } from 'src/hooks/use-responsive';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import usePrefetchRoutes from 'src/hooks/usePrefetchRoutes';

import { getProductState } from 'src/server/selectors/selector';
import { fetchAllProducts } from 'src/server/slice/productSlice';

import { useSettingsContext } from 'src/components/settings';

const ProductSort = dynamic(() => import('../list-filter/product-sort'), { ssr: false });
const ProductList = dynamic(() => import('../list-filter/product-list'), { ssr: false });
const ProductLimit = dynamic(() => import('../list-filter/product-limit'), { ssr: false });
const ProductFilters = dynamic(() => import('../list-filter/product-filters'), { ssr: false });
const EmptyContent = dynamic(() => import('src/components/empty-content'), { ssr: false });

export const PRODUCT_LIMIT_OPTIONS = [
  { value: '2', label: '2' },
  { value: '20', label: '20' },
  { value: '30', label: '30' },
  { value: '40', label: '40' },
  { value: '100', label: '100' },
];

export default function ProductShopView() {
  const settings = useSettingsContext();
  const dispatch = useDispatch();
  const isMdDown = useResponsive('down', 'md');
  const { isMobile, screenWidth } = useScreenWidth();
  const getText = useLocalizedText();
  const { productFilterObject, loading, products: productData } = useSelector(getProductState);
  const openFilters = useBoolean();
  usePrefetchRoutes([paths.public.productView('default-product')], 3000, 3000);

  const [showLimit, setShowLimit] = useState('30');
  const [currentPage, setCurrentPage] = useState(1);

  const handleShowLimit = useCallback((newValue) => setShowLimit(newValue), []);

  // Memoize product filter object to avoid recalculating on each render
  const modifiedFilterData = useMemo(() => {
    const modifiedObject = { ...productFilterObject?.filter_data, is_active: true };

    // Remove empty filter conditions
    if (!modifiedObject?.categories?.$in?.length) delete modifiedObject.categories;
    if (!modifiedObject?.brands?.$in?.length) delete modifiedObject.brands;
    if (modifiedObject?.average_rating?.$gte === 0) delete modifiedObject.average_rating;
    if (!modifiedObject?.is_free_delivery_product) delete modifiedObject.is_free_delivery_product;
    if (!modifiedObject?.price) delete modifiedObject.price;

    return modifiedObject;
  }, [productFilterObject]);

  // Debounce product fetch to avoid redundant calls
  useEffect(() => {
    const fetchProducts = async () => {
      const credentials = {
        page: currentPage,
        search: productFilterObject?.search,
        limit: showLimit,
        state: {
          filter_data: modifiedFilterData,
          sort_data: productFilterObject?.sort_data,
        },
      };
      dispatch(fetchAllProducts(credentials));
    };

    fetchProducts();
  }, [
    currentPage,
    dispatch,
    modifiedFilterData,
    productFilterObject?.search,
    productFilterObject?.sort_data,
    showLimit,
  ]);

  const products = productData?.products || [];
  const totalProducts = productData?.total;
  const productsEmpty = totalProducts <= 0;
  const notFound = products.length === 0;

  const renderFilters = (
    <Stack
      spacing={3}
      justifyContent="space-between"
      alignItems={{ xs: 'flex-start', sm: 'center' }}
      direction={{ xs: 'column', sm: 'row' }}
    >
      {!isMobile && (
        <Stack>
          <Chip
            label={`${getText('show')} ${totalProducts} ${getText('results')}`}
            variant="outlined"
            sx={{ borderRadius: '20px' }}
          />
        </Stack>
      )}
      <Stack direction="row" flexWrap="wrap" spacing={1} flexShrink={0}>
        {isMdDown && (
          <ProductFilters
            isStatic={false}
            open={openFilters.value}
            onOpen={openFilters.onTrue}
            onClose={openFilters.onFalse}
          />
        )}
        <ProductLimit
          sort={showLimit}
          onSort={handleShowLimit}
          sortOptions={PRODUCT_LIMIT_OPTIONS}
        />
        <ProductSort />
      </Stack>
    </Stack>
  );

  const renderNotFound = <EmptyContent filled title="No Data" sx={{ py: 10 }} />;

  const renderFilterWeb = !isMdDown && (
    <Grid
      item
      xs={8}
      md={2}
      sx={{
        border: '1px solid #EAE9E9',
        borderRadius: '6px',
      }}
    >
      <ProductFilters
        isStatic
        open={openFilters.value}
        onOpen={openFilters.onTrue}
        onClose={openFilters.onFalse}
      />
    </Grid>
  );

  const handleScreenWidth = () => {
    if (screenWidth < 600) {
      return 0;
    }
    if (screenWidth < 900) {
      return 20;
    }
    if (screenWidth < 1200) {
      return 10;
    }

    return 0;
  };

  return (
    <Container
      maxWidth={settings.themeStretch ? false : 'xl'}
      sx={{
        mb: 15,
        // mt: { xs: 0, sm: 20, md: 10 },
        mt: handleScreenWidth(),
        padding: { sm: '10px' },
      }}
    >
      <Grid
        container
        justifyContent={{
          xs: 'center',
          md: 'space-between',
        }}
        margin={0}
      >
        {renderFilterWeb}

        <Grid item xs={12} md={10} sx={{ padding: { sm: 0, md: '0 20px' } }} mt={{ xs: 2 }}>
          <Stack
            spacing={2.5}
            sx={{
              mb: { xs: 3, md: 2 },
            }}
          >
            {renderFilters}
          </Stack>

          {(notFound || productsEmpty) && renderNotFound}

          <ProductList
            products={products}
            pagination={{ currentPage, setCurrentPage, totalProducts, showLimit }}
            loading={loading}
          />
        </Grid>
      </Grid>
    </Container>
  );
}
