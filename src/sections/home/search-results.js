'use client';

import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';

import { Box, Stack, Typography } from '@mui/material';

import useLocalizedText from 'src/hooks/useLocalizedText';
import useTranslatedText from 'src/hooks/useTranslatedText';
import { useProductPathname } from 'src/hooks/useProductPathname';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';
import useImageTransformation from 'src/hooks/useImageTransformation';
import { useProductOfferPriceCalculator } from 'src/hooks/useProductOfferPriceCalculator';

import { useCurrency } from 'src/providers/CurrencyProvider';

import Image from 'src/components/image';

const OspLink = dynamic(() => import('src/components/link/osp-link'), { ssr: false });
const TextMaxLine = dynamic(() => import('src/components/text-max-line'), { ssr: false });

const SearchResults = ({ result }) => {
  const getText = useLocalizedText();
  const { currency } = useCurrency();
  const { productRoute } = useProductPathname(result);
  const translatedText = useTranslatedText(result?.images[0]?.alt_text);

  const transformedImage = useImageTransformation(result?.images[0]?.url);

  const { discountPercentage, offerPrice } = useProductOfferPriceCalculator(result);

  const currencyConversionOfferPrice = useCurrencyConversion(offerPrice);
  const currencyConversionPrice = useCurrencyConversion(result?.price);

  return (
    <OspLink sx={{ '&:hover': { textDecoration: 'none' } }} key={productRoute} href={productRoute}>
      <Stack
        direction="row"
        alignItems="center"
        p={3}
        justifyContent="space-between"
        sx={{ borderBottom: '1px solid #eaeaea' }}
      >
        <Stack direction="row" alignItems="center" spacing={3}>
          <Image
            src={transformedImage}
            alt={translatedText}
            style={{ objectFit: 'cover', maxHeight: 70, maxWidth: 70, flexShrink: 0 }}
          />
          <Box>
            <TextMaxLine line={2} variant="body2" color="black">
              {useTranslatedText(result?.name)}
            </TextMaxLine>
            <Stack direction="row" alignItems="center" spacing={1} mt={1}>
              <Typography color="black">{currency?.symbol}</Typography>
              <Typography variant="h6" color="black">
                {offerPrice ? currencyConversionOfferPrice : currencyConversionPrice}
              </Typography>
              {offerPrice && offerPrice < result?.price ? (
                <Typography color="text.disabled" sx={{ textDecoration: 'line-through' }}>
                  {currencyConversionPrice}
                </Typography>
              ) : (
                ''
              )}
              {discountPercentage && (
                <Typography variant="h6" pl={1} color="#30AE4A">
                  {discountPercentage}% {getText('off')}
                </Typography>
              )}
            </Stack>
          </Box>
        </Stack>
      </Stack>
    </OspLink>
  );
};

export default SearchResults;

SearchResults.propTypes = {
  result: PropTypes.any,
};
