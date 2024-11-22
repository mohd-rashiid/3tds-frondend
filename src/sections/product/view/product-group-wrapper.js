import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getProductState } from 'src/server/selectors/selector';
import { fetchProductGroups } from 'src/server/slice/productSlice';

const ProductGroup = dynamic(() => import('../productGroup/productGroup'), { ssr: false });

function ProductGroupWrapper({ product, offset }) {
  const dispatch = useDispatch();

  const { productGroups } = useSelector(getProductState);

  useEffect(() => {
    if (product?.uid && offset) {
      const credentials = { productId: product?.uid };
      dispatch(fetchProductGroups(credentials));
    }
  }, [dispatch, product?.uid, offset]);

  return <>{productGroups?.items?.length >= 1 ? <ProductGroup product={product} /> : ''}</>;
}

export default ProductGroupWrapper;

ProductGroupWrapper.propTypes = {
  product: PropTypes.any,
  offset: PropTypes.any,
};
