/* eslint-disable no-nested-ternary */
import PropTypes from 'prop-types';
import parse from 'html-react-parser';
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';

import { Stack } from '@mui/system';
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
          position: isMobile ? 'column-reverse' : 'row',
          px: 15,
          py: isMobile ? 2 : 0,
        };
      case 'TOP':
        return {
          position: 'column-reverse',
          px: isMobile ? 3 : 0,
          py: 3,
          width: '100%',
          maxHeight: '500px',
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
      <Stack
        alignItems={handleAlignItem(data?.text_align)}
        // width={isMobile ? '100%' : '50%'}
        px={isMobile ? 3 : !data?.images?.length ? 47 : 15}
        py={isMobile ? 3 : 15}
        width={
          isMobile
            ? '100%'
            : data?.image_position === 'TOP' || data?.image_position === 'BOTTOM'
              ? '50%'
              : '100%'
        }
        // px={handleImagePosition(data?.image_position)?.px}
        // py={handleImagePosition(data?.image_position)?.py}
      >
        <Typography variant="h3" fontWeight="600" textAlign={handleTextAlign(data?.text_align)}>
          {translatedTitle}
        </Typography>
        {data?.description?.english && (
          <Stack textAlign={handleTextAlign(data?.text_align)}>
            {parse(translatedDescription)}
          </Stack>
        )}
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
              mt: !data?.description?.english ? '50px' : '0px',
            }}
          >
            {translatedCTA}
          </LoadingButton>
        )}
      </Stack>
      {data?.images?.length > 0 && (
        <Stack width="100%">
          <Image
            alt={translatedText}
            src={transformedImage}
            sx={{ width: 'auto', height: 'auto' }}
            imageStyle={{
              aspectRatio: 1 / 1,
              width: '100%',
              objectFit:
                data?.image_position === 'TOP' || data?.image_position === 'BOTTOM'
                  ? 'cover'
                  : 'contain',
              // width: handleImagePosition(data?.image_position)?.width || 'auto',
              // maxHeight: handleImagePosition(data?.image_position)?.maxHeight || '',
              height: '100%',
              // objectFit:
              //   data?.image_position === 'TOP' || (data?.image_position === 'BOTTOM' && 'cover'),
              maxHeight:
                data?.image_position === 'TOP' || data?.image_position === 'BOTTOM'
                  ? '550px'
                  : '100%',
            }}
          />
        </Stack>
      )}
    </Stack>
    // {/* </OspLink> */}
  );
}
WideContent.propTypes = {
  data: PropTypes.any,
};
