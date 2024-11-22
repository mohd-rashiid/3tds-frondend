'use client';

import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';

import { Stack } from '@mui/system';
import { Typography } from '@mui/material';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';
import useImageTransformation from 'src/hooks/useImageTransformation';

import { useCurrency } from 'src/providers/CurrencyProvider';

import Image from 'src/components/image';

const TextMaxLine = dynamic(() => import('src/components/text-max-line'), { ssr: false });

// ----------------------------------------------------------------------

export default function MyAccountOrder({ product }) {
  const getText = useLocalizedText();
  const { isMobile } = useScreenWidth();
  const { currency } = useCurrency();

  const translateCurrencyText = useTranslatedText(currency?.title);

  const translatedText = useTranslatedText();
  const transformedImage = useImageTransformation(product?.images?.url);

  const translatedProductName = useTranslatedText(product?.name);
  const currencyConvertedPrice = useCurrencyConversion(product?.product_price);
  const currencyConvertedProductPriceDiscount = useCurrencyConversion(
    product?.product_price_discount
  );

  return (
    <Stack
      direction="row"
      alignItems={isMobile ? 'center' : 'start'}
      justifyContent="space-between"
    >
      <Stack
        mb={isMobile ? 2 : ''}
        direction="row"
        alignItems="start"
        justifyContent="start"
        gap={3}
      >
        <Stack
          sx={{
            my: 'auto',
            p: 0.5,
            height: isMobile ? '100px' : '150px',
            width: isMobile ? '100px' : '150px',
            minWidth: isMobile ? '100px' : '150px',
            border: '1px solid #e9e9e9',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '10px',

            overflow: 'hidden',
          }}
        >
          {product?.images?.length > 0 ? (
            <Image
              alt={translatedText}
              src={transformedImage}
              sx={{
                borderRadius: '10px',
                maxWidth: '100%',
                maxHeight: '100%',
                objectFit: 'cover',
                aspectRatio: 1 / 1,
              }}
              className={`product-image ${product?.images[0]?.url && 'hover-image-available'}`}
            />
          ) : (
            <Image
              alt="alt"
              src="/assets/images/default/product.png"
              sx={{
                borderRadius: '10px',
                aspectRatio: 1 / 1,
              }}
            />
          )}
        </Stack>
        <Stack py={1} spacing={isMobile ? 2 : 3} justifyContent="space-between">
          <Stack spacing={1}>
            <TextMaxLine variant="subtitle2" line={2} sx={{ fontWeight: 'fontWeightSemiBold' }}>
              {translatedProductName}
            </TextMaxLine>

            <Stack>
              <Typography variant="body2" sx={{ fontWeight: 300 }}>
                {getText('color')} : White
              </Typography>
              <Typography variant="body2" sx={{ fontWeight: 300 }}>
                {getText('size')} : {`5"W x 7"H x 5"D`}
              </Typography>
              <Typography
                display="flex"
                alignItems="center"
                variant="body2"
                sx={{ fontWeight: 300 }}
              >
                {getText('qty')} : {product?.quantity}
              </Typography>
            </Stack>
          </Stack>

          <Stack direction="row" alignItems="center" width="fit-content" spacing={3}>
            <Typography
              variant="caption"
              sx={{
                fontWeight: '400',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              {translateCurrencyText}&nbsp;
              <Typography component="span" variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                {currencyConvertedPrice}
              </Typography>
              &nbsp; &nbsp;
              <Typography
                component="span"
                variant="caption"
                color="primary"
                sx={{ fontWeight: '400' }}
              >
                {/* 2 {getText('offers_applied')} */}
                {`${currencyConvertedProductPriceDiscount} Discount`}
              </Typography>
            </Typography>
          </Stack>
        </Stack>
      </Stack>

      {/* {isMobile ? (
          <Stack>
            <ChevronRightIcon />
          </Stack>
        ) : (
         
        )} */}
    </Stack>
  );
}

MyAccountOrder.propTypes = {
  product: PropTypes.object,
};
