/* eslint-disable no-nested-ternary */
import PropTypes from 'prop-types';
import parse from 'html-react-parser';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';

import { Box, Stack } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import { Typography } from '@mui/material';

import { useRouter } from 'src/routes/hooks';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import useTranslatedText from 'src/hooks/useTranslatedText';
import { useProductPathname } from 'src/hooks/useProductPathname';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';
import useImageTransformation from 'src/hooks/useImageTransformation';
import { useProductOfferPriceCalculator } from 'src/hooks/useProductOfferPriceCalculator';

import { colors } from 'src/utils/colors';

import { useCurrency } from 'src/providers/CurrencyProvider';
import { getWebPageState } from 'src/server/selectors/selector';

import Image from 'src/components/image';
import TextMaxLine from 'src/components/text-max-line';

import useHandleCart from 'src/sections/cart/hooks/useHandleCart';

export default function Highlight({ data }) {
  const route = useRouter();
  const { singlePage } = useSelector(getWebPageState);
  const product = singlePage?.product;
  const getText = useLocalizedText();
  const { currency } = useCurrency();
  const { isMobile, screenWidth } = useScreenWidth();

  const currencyConversionPrice = useCurrencyConversion(product?.price);
  const { discountPercentage, offerPrice } = useProductOfferPriceCalculator(product);
  const currencyConversionOfferPrice = useCurrencyConversion(offerPrice);
  const translateCurrencyText = useTranslatedText(currency?.title);

  const { productRoute } = useProductPathname(product);
  const translatedCTA = useTranslatedText(data?.call_to_action?.text);
  const transformedImage = useImageTransformation(data?.images[0]?.url, 'w_500');
  const translatedText = useTranslatedText(
    data?.images[0]?.alt_text ? data?.images[0]?.alt_text : {}
  );

  const [buyLoading, setBuyLoading] = useState(false);

  useEffect(() => {
    let timeoutId;
    if (buyLoading) {
      timeoutId = setTimeout(() => {
        setBuyLoading(false);
      }, 5000);
    }
    return () => {
      clearTimeout(timeoutId);
    };
  }, [buyLoading]);

  const { handleAddCart } = useHandleCart({ product });

  const isOutOfStock = product?.stock <= 0;

  const handleAddToCart = (action) => {
    handleAddCart(1, action);
    if (action === 'buy' && !isOutOfStock) {
      setBuyLoading(true);
    }
  };
  const handleProductView = () => {
    route.push(productRoute);
  };
  const handleCTAButton = (action) => {
    switch (action) {
      case 'CHECKOUT':
        return handleAddToCart('buy');
      case 'CART':
        return handleAddToCart();
      case 'PRODUCT':
        return handleProductView();
      default:
        return handleProductView();
    }
  };
  const handleTextAlign = (textAlign) => {
    switch (textAlign) {
      case 'LEFT':
        return 'left';
      case 'RIGHT':
        return 'right';
      case 'CENTER':
        return 'Center';
      default:
        return 'LEFT';
    }
  };
  const handleAlignItem = (textAlign) => {
    switch (textAlign) {
      case 'LEFT':
        return 'start';
      case 'RIGHT':
        return 'end';
      case 'CENTER':
        return 'Center';
      default:
        return 'LEFT';
    }
  };
  const translatedDescription = useTranslatedText(data?.description);
  return (
    // <OspLink
    //   component={RouterLink}
    //   href={data?.link || ''}
    //   // sx={styles}
    // >
    <Stack
      height={data?.height ? `${data?.height}vh` : 'unset'}
      alignItems="center"
      gap={2}
      sx={{
        backgroundColor: data?.bg_color,
        // width: '100%',
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        color: data?.fg_color,
        overflow: 'hidden',
      }}
    >
      <Stack
        // px={isMobile ? 3 : !data?.images?.length ? 47 : 15}
        // py={isMobile ? 3 : 15}
        alignItems={handleAlignItem(data?.text_align)}
        width={isMobile ? '90%' : '50%'}
        margin={isMobile ? '2rem' : '8rem auto'}
      >
        <Typography
          variant="h3"
          textAlign={handleTextAlign(data?.text_align)}
          sx={{ mb: !data?.description?.english ? '50px' : '0px' }}
        >
          {TranslateName(data?.title)}
        </Typography>

        {data?.description?.english && (
          <Stack textAlign={handleTextAlign(data?.text_align)}>
            {' '}
            {parse(translatedDescription)}
          </Stack>
        )}

        <Stack
          sx={{ flexDirection: 'row', alignItems: 'end' }}
          spacing={screenWidth < 600 ? 0.5 : 1}
        >
          <Typography
            variant="subtitle2"
            sx={{
              fontWeight: 400,
              color: 'black',
              fontSize: isMobile ? '16px' : '16px',
              lineHeight: '22px',
            }}
          >
            {translateCurrencyText}
          </Typography>

          <Typography
            variant="h4"
            sx={{
              color: 'black',
              fontSize: isMobile && '22px',
              lineHeight: isMobile ? '25px' : '28px',
            }}
          >
            {offerPrice ? currencyConversionOfferPrice : currencyConversionPrice}
          </Typography>

          {offerPrice && offerPrice < product?.price && (
            <Box
              sx={{
                color: 'text.black',
                textDecoration: 'line-through',
                mr: 0.5,
                lineHeight: 'normal',
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontSize: isMobile && '14px',
                }}
              >
                {currencyConversionPrice}
              </Typography>
            </Box>
          )}

          {discountPercentage && offerPrice !== 0 && (
            <Typography
              mx={1}
              variant="subtitle1"
              sx={{ color: colors.themeGreen, fontWeight: 700 }}
            >
              {discountPercentage}% {getText('off')}
            </Typography>
          )}
        </Stack>

        {/* <Stack direction="row" alignItems="center" spacing={0.5}>
            <Typography variant="caption" color="black" sx={{ fontSize: '14px' }}>
              {translateCurrencyText}
            </Typography>
            <Typography
              variant="subtitle2"
              color="black"
              sx={{ fontSize: '16px', fontWeight: 700 }}
            >
              {offerPrice ? currencyConversionOfferPrice : currencyConversionPrice}
            </Typography>

            {offerPrice && offerPrice < product?.price ? (
              <Box
                component="span"
                sx={{
                  color: 'text.disabled',
                  textDecoration: 'line-through',
                  fontSize: '14px',
                  fontWeight: 400,
                }}
              >
                {currencyConversionPrice}
              </Box>
            ) : (
              ''
            )}
          </Stack>
          <Stack
            mt={1}
            direction="row"
            alignItems="center"
            justifyContent="space-between"
            spacing={0.5}
          >
            {discountPercentage && (
              <Typography
                variant="subtitle2"
                color="#30ae4a"
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                <ArrowDownwardRoundedIcon
                  fontSize="small"
                  sx={{ mr: 0.6, height: '15px', width: '15px' }}
                />
                {discountPercentage}% {getText('off')}
              </Typography>
            )}
          </Stack> */}
        {data?.call_to_action?.is_required && data?.call_to_action?.text?.english && (
          <LoadingButton
            loading={buyLoading}
            disabled={isOutOfStock}
            onClick={() => handleCTAButton(data?.call_to_action?.action)}
            sx={{
              backgroundColor: colors.themePrimary,
              color: 'white',
              '&:hover': { backgroundColor: colors.themePrimary },
              px: 6,
              py: 1,
              mt: isMobile ? 3 : 4.5,
            }}
          >
            {translatedCTA}
          </LoadingButton>
        )}
      </Stack>
      {data?.images?.length > 0 && (
        <Stack width="auto" height="auto" maxHeight="600px">
          <Image
            alt={translatedText}
            src={transformedImage}
            sx={{ width: 'auto', height: 'auto' }}
            // sx={{ width: isMobile ? '100%' : '50%', height: '100%' }}
            imageStyle={{
              height: '100%',
              width: '100%',
              // maxHeight: 400,
              // aspectRatio: 1 / 1,
              maxHeight: '600px',
              objectFit: 'cover',
            }}
          />
        </Stack>
      )}
    </Stack>
    // </OspLink>
  );
}
Highlight.propTypes = {
  data: PropTypes.any,
};
function TranslateName(item) {
  const HighlightTitle = useTranslatedText(item);
  return (
    <TextMaxLine variant="h3" line={2}>
      {HighlightTitle}
    </TextMaxLine>
  );
}
