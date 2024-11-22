import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';

import Box from '@mui/material/Box';
import { Grid } from '@mui/material';
import Pagination, { paginationClasses } from '@mui/material/Pagination';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { ProductItemSkeleton } from '../common/product-skeleton';

const ProductCardOne = dynamic(() => import('../cards/product-card-one'), { ssr: false });

// ----------------------------------------------------------------------

export default function ProductList({ products, pagination, loading, ...other }) {
  const { screenWidth } = useScreenWidth();
  const { currentPage, setCurrentPage, totalProducts, showLimit } = pagination;

  const totalPages = Math.ceil(totalProducts / showLimit);

  const renderSkeleton = (
    <>
      {[...Array(16)].map((_, index) => (
        <ProductItemSkeleton key={index} />
      ))}
    </>
  );

  const renderList = (
    <>
      {products?.map((product, key) => (
        <ProductCardOne key={key} product={product} />
      ))}
    </>
  );

  const renderListMobile = (
    <Grid container item spacing={1}>
      {products?.map((product, key) => (
        <Grid item xs={6} key={key}>
          <ProductCardOne product={product} />
        </Grid>
      ))}
    </Grid>
  );

  const renderPagination = (
    <>
      {totalProducts > showLimit && (
        <Pagination
          onChange={(e, newPage) => setCurrentPage(newPage)}
          count={totalPages || 8}
          page={currentPage}
          sx={{
            mt: 8,
            [`& .${paginationClasses.ul}`]: {
              justifyContent: 'center',
            },
          }}
        />
      )}
    </>
  );

  return (
    <>
      {screenWidth > 400 ? (
        <Box
          gap={{ xs: 1.5, md: 3 }}
          display="grid"
          gridTemplateColumns={{
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(4, 1fr)',
            lg: 'repeat(5, 1fr)',
            xl: 'repeat(6, 1fr)',
          }}
          width="100%"
          {...other}
        >
          {loading ? renderSkeleton : renderList}
        </Box>
      ) : (
        <>{loading ? renderSkeleton : renderListMobile}</>
      )}
      {renderPagination}
    </>
  );
}

ProductList.propTypes = {
  loading: PropTypes.bool,
  products: PropTypes.array,
  pagination: PropTypes.object,
};
