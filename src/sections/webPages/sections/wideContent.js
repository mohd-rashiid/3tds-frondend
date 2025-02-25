import PropTypes from 'prop-types';
import parse from 'html-react-parser';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';

import { Box, Stack } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import { Typography } from '@mui/material';

// import { RouterLink } from 'src/routes/components';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';
import useImageTransformation from 'src/hooks/useImageTransformation';

import { colors } from 'src/utils/colors';

import { getWebPageState } from 'src/server/selectors/selector';

import Image from 'src/components/image';
// import OspLink from 'src/components/link/osp-link';

import { useRouter } from 'src/routes/hooks';

import { useProductPathname } from 'src/hooks/useProductPathname';

import useHandleCart from 'src/sections/cart/hooks/useHandleCart';

export default function WideContent({ data }) {
  const { screenWidth } = useScreenWidth();
  const route = useRouter();
  const { singlePage } = useSelector(getWebPageState);
  const product = singlePage?.product;
  const { productRoute } = useProductPathname(product);

  const translatedTitle = useTranslatedText(data?.title);
  const translatedCTA = useTranslatedText(data?.call_to_action?.text);
  const translatedDescription = useTranslatedText(data?.description);
  const transformedImage = useImageTransformation(data?.images[0]?.url, 'w_500');
  const translatedText = useTranslatedText(
    data?.images[0]?.alt_text ? data?.images[0]?.alt_text : {}
  );
  // console.log(data)

  const isMobile = screenWidth < 700;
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

  const handleImagePosition = (imagePosition) => {
    switch (imagePosition) {
      case 'LEFT':
        return {
          position: isMobile ? 'column-reverse' : 'row-reverse',
          px: 3,
          py: isMobile ? 2 : 0,
        };
      case 'RIGHT':
        return {
          position: isMobile ? 'column' : 'row',
          px: 3,
          py: isMobile ? 2 : 0,
        };
      case 'TOP':
        return {
          position: 'column-reverse',
          px: isMobile ? 3 : 0,
          py: 3,
        };
      case 'BOTTOM':
        return {
          position: 'column',
          px: isMobile ? 3 : 0,
          py: 3,
        };
      default:
        return 'RIGHT';
    }
  };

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

  return (
    // <OspLink component={RouterLink} href={data?.link || ''}>
    <Stack
      direction={handleImagePosition(data?.image_position)?.position}
      alignItems="center"
      gap={2}
      height={`${data?.height}vh` || 'unset'}
      sx={{ backgroundColor: data?.bg_color, color: data?.fg_color }}
    >
      <Box
        width={isMobile ? '100%' : '50%'}
        px={handleImagePosition(data?.image_position)?.px}
        py={handleImagePosition(data?.image_position)?.py}
      >
        <Typography variant="h3" textAlign={handleTextAlign(data?.text_align)}>
          {translatedTitle}
        </Typography>
        {data?.description?.english && <Box>{parse(translatedDescription)}</Box>}
        {data?.call_to_action?.is_required && data?.call_to_action?.text?.english && (
          <LoadingButton
            loading={buyLoading}
            disabled={isOutOfStock}
            onClick={() => handleCTAButton(data?.call_to_action?.action)}
            sx={{
              backgroundColor: colors.themePrimary,
              color: 'white',
              '&:hover': { backgroundColor: colors.themePrimary },
              px: 3,
              py: 1,
            }}
          >
            {translatedCTA}
          </LoadingButton>
        )}
      </Box>
      {data?.images?.length > 0 && (
        <Image
          alt={translatedText}
          src={transformedImage}
          sx={{ width: '50%', height: '100%' }}
          imageStyle={{
            aspectRatio: 1 / 1,

            width: '100%',
            height: '100%',
          }}
        />
      )}
    </Stack>
    // {/* </OspLink> */}
  );
}
WideContent.propTypes = {
  data: PropTypes.any,
};
