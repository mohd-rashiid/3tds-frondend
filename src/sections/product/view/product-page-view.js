import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import { Grid } from '@mui/material';

import { getWebPageState } from 'src/server/selectors/selector';
import { fetchAllPageSingleView, fetchAllSectionForPage } from 'src/server/slice/webPagesSlice';

import Section from 'src/sections/webPages/view';

function ProductPageView({ product }) {
  const dispatch = useDispatch();
  const params = useParams();

  const { singlePage, sections } = useSelector(getWebPageState);
  const pageName = product?.page?.title?.english.replace(/ /g, '-');
  const pageUrl = product?.page?.url;

  useEffect(() => {
    dispatch(fetchAllPageSingleView({ pageTitle: pageName || pageUrl || params?.id }));
  }, [dispatch, pageName, pageUrl, params?.id]);
  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      pageId: singlePage?.uid,
      state: {
        filter_data: {
          is_active: true,
          is_deleted: false,
          platform: { $in: ['COMMON', 'MOBILE'] },
        },
        sort_data: {
          priority: 1,
        },
      },
    };

    if (singlePage?.uid) {
      dispatch(fetchAllSectionForPage(credentials));
    }
  }, [dispatch, params.id, singlePage?.uid]);

  return (
    <>
      {sections?.sections?.length > 0 ? (
        <Grid item xs={12} md={12} lg={12} mt={0}>
          <Section page={product?.page} isProductView />
        </Grid>
      ) : (
        ''
      )}
    </>
  );
}

export default ProductPageView;

ProductPageView.propTypes = {
  product: PropTypes.any,
};
