import PropTypes from 'prop-types';
import React, { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

// import { Grid } from '@mui/material';

import { Stack } from '@mui/system';

import { getWebPageState } from 'src/server/selectors/selector';
import { fetchAllPageSingleView, fetchAllSectionForPage } from 'src/server/slice/webPagesSlice';

import Section from 'src/sections/webPages/view';


function ProductPageView({ product }) {
  const dispatch = useDispatch();
  const params = useParams();

  const { singlePage, sections } = useSelector(getWebPageState);
  const pageName = product?.page?.title?.english.replace(/ /g, '-');
  const pageUrl = product?.page?.url;
// console.log(singlePage);
// console.log(pageName);
// console.log(pageUrl);
// console.log( params?.id );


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

    if (singlePage?.uid && singlePage?.is_active) {
      dispatch(fetchAllSectionForPage(credentials));
    }
  }, [dispatch, params.id, singlePage?.uid, singlePage?.is_active]);

  return (
    <>
      {sections?.sections?.length > 0 ? (
        // <Grid item xs={12} md={12} lg={12} xl={12} mt={0}>
        <Stack sx={{ width: '100%' }}>
          <Section page={product?.page} isProductView />
        </Stack>
      ) : (
        // </Grid>
        ''
      )}
    </>
  );
}

export default ProductPageView;

ProductPageView.propTypes = {
  product: PropTypes.any,
};
