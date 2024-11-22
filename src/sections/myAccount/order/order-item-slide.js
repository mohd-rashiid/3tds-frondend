import React from 'react';
import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';
import { SwiperSlide } from 'swiper/react';

import { Stack } from '@mui/system';
import { Typography } from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import useTranslatedText from 'src/hooks/useTranslatedText';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';
import useImageTransformation from 'src/hooks/useImageTransformation';

import { useCurrency } from 'src/providers/CurrencyProvider';

import Image from 'src/components/image';

const TextMaxLine = dynamic(() => import('src/components/text-max-line'), { ssr: false });

// ----------------------------------------------------------------------

export default function OrderItemSlide({ item }) {
  const transformedImage = useImageTransformation(item?.images?.url);
  const { currency } = useCurrency();
  const translateCurrencyText = useTranslatedText(currency?.title);
  const translatedProductName = useTranslatedText(item?.name);

  const { isMobile } = useScreenWidth();
  const getText = useLocalizedText();
  const currencyConvertedPrice = useCurrencyConversion(item?.product_price);

  return (
    <SwiperSlide className="dddd">
      <Stack
        direction="row"
        alignItems={isMobile ? 'center' : 'start'}
        justifyContent="space-between"
      >
        <Stack
          mb={isMobile ? 2 : ''}
          direction="column"
          alignItems="start"
          justifyContent="start"
          gap={2}
          backgroundColor="#f2f2f2"
          borderRadius="5px"
          p={1}
        >
          <Stack direction="row" gap={2}>
            <Stack
              sx={{
                my: 'auto',
                p: 0.5,
                height: isMobile ? '100px' : '90px',
                width: isMobile ? '100px' : '90px',
                minWidth: isMobile ? '100px' : '90px',
                border: '1px solid #e9e9e9',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '10px',
                overflow: 'hidden',
              }}
            >
              {item?.images?.length > 0 ? (
                <Image
                  alt=""
                  src={transformedImage}
                  sx={{
                    borderRadius: '10px',
                    maxWidth: '100%',
                    maxHeight: '100%',
                    aspectRatio: 1 / 1,
                    objectFit: 'cover',
                  }}
                  className={`product-image ${item?.images[0]?.url && 'hover-image-available'}`}
                />
              ) : (
                <Image
                  alt="alt"
                  src="/assets/images/default/product.png"
                  sx={{
                    aspectRatio: 1 / 1,
                    borderRadius: '10px',
                  }}
                />
              )}
            </Stack>
            <Stack spacing={1}>
              <TextMaxLine variant="subtitle2" line={2} sx={{ fontWeight: 'fontWeightSemiBold' }}>
                {translatedProductName}
              </TextMaxLine>

              <Typography
                variant="subtitle2"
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
                {/* &nbsp; &nbsp;
          <Typography
            component="span"
            variant="caption"
            color="primary"
            sx={{ fontWeight: '400' }}
          >
            {`${item?.product_price_discount} Discount`}
          </Typography> */}
              </Typography>
            </Stack>
          </Stack>

          <Stack py={1} spacing={isMobile ? 2 : 3} justifyContent="space-between">
            <Stack direction="row" alignItems="center" width="fit-content" spacing={3}>
              <Stack>
                <Typography variant="body2" sx={{ fontWeight: 300, color: '#9f9f9f' }}>
                  {getText('color')} : White
                </Typography>
                <Typography variant="body2" sx={{ fontWeight: 300, color: '#9f9f9f' }}>
                  {getText('size')} : {`5"W x 7"H x 5"D`}
                </Typography>
                <Typography
                  display="flex"
                  alignItems="center"
                  variant="body2"
                  sx={{ fontWeight: 300, color: '#9f9f9f' }}
                >
                  {getText('qty')} : {item?.quantity}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
    </SwiperSlide>
  );
}

OrderItemSlide.propTypes = {
  item: PropTypes.any,
};
