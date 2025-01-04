import React from 'react';
import PropTypes from 'prop-types';

import { Box, Stack } from '@mui/system';
import { Button, Divider, Typography } from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

function ProductVariantItem({ item, handleSelectedVariant, selectedVariant }) {
  const { isMobile, screenWidth } = useScreenWidth();
  const variantName = useTranslatedText(item?.product_variation?.title);

  return (
    <div>
      <Stack direction="row" alignItems="start" width="fit-content" spacing={3}>
        <Typography variant="subtitle2" sx={{ flexGrow: 1, mt: 1 }}>
          {variantName}
        </Typography>

        <Stack direction="row" flexWrap="wrap" alignItems="center" spacing={1.5}>
          {item?.product_variation_values?.map((value, key) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            const valueName = useTranslatedText(value?.value);
            const isSelected = selectedVariant.some((i) => i.variantId === value?.uid);

            return (
              <Button
                key={key}
                variant="contained"
                color="inherit"
                sx={{
                  height: isMobile && '32px',
                  backgroundColor: '#f3f3fc',
                  '&:hover': { backgroundColor: '#e4e4e4' },
                  ...(isSelected ? selectedStyle : unselectedStyle),
                }}
                onClick={() =>
                  handleSelectedVariant({ ...value, product_variation: item.product_variation })
                }
              >
                {valueName}
              </Button>
            );
          })}
        </Stack>
      </Stack>
      {item?.product_variation_values?.length > 0 && (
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
  selectedVariant: PropTypes.array,
};
