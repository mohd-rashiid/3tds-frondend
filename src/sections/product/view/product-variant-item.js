import PropTypes from 'prop-types';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';

import { Box, Stack } from '@mui/system';
import { Button, Divider, Typography, CircularProgress } from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { getProductDetailsSate } from 'src/server/selectors/selector';

function ProductVariantItem({ item, handleSelectedVariant }) {
  const { isMobile, screenWidth } = useScreenWidth();
  const { variantLoading } = useSelector(getProductDetailsSate);

  const variantName = useTranslatedText(item?.title);

  const [selectedItemId, setSelectedItemId] = useState('');

  return (
    <div>
      <Stack direction="row" alignItems="start" width="fit-content" spacing={3}>
        <Typography variant="subtitle2" sx={{ flexGrow: 1, mt: 1 }}>
          {variantName}
        </Typography>

        <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={1.5}>
          {item?.values?.map((value, key) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const valueName = useTranslatedText(value?.title);

            return (
              <Button
                key={key}
                variant="contained"
                color="inherit"
                sx={{
                  height: isMobile && '32px',
                  backgroundColor: '#f3f3fc',
                  '&:hover': { backgroundColor: '#e4e4e4' },
                  ...(value?.is_selected ? selectedStyle : unselectedStyle),
                }}
                onClick={() => {
                  setSelectedItemId(value.uid);
                  handleSelectedVariant({
                    ...item,
                    values: value,
                  });
                }}
              >
                {variantLoading && selectedItemId === value?.uid ? (
                  <CircularProgress size="16px" color="inherit" />
                ) : (
                  valueName
                )}
              </Button>
            );
          })}
        </Stack>
      </Stack>
      {item?.values?.length > 0 && (
        <>{screenWidth > 600 ? <Divider sx={{ my: '16px' }} /> : <Box sx={{ my: '8px' }} />}</>
      )}
    </div>
  );
}

const selectedStyle = {
  color: '#1F59B8',
  border: '1px solid #1F59B8',
};

const unselectedStyle = {
  color: 'black',
};

export default ProductVariantItem;

ProductVariantItem.propTypes = {
  item: PropTypes.object,
  handleSelectedVariant: PropTypes.func,
};
