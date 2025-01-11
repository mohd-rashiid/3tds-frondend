import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { Box, Stack } from '@mui/system';
import { Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';
import TextMaxLine from 'src/components/text-max-line';

export default function ProductVariant({ data }) {
  console.log(data);
  const { screenWidth } = useScreenWidth();

  const handleWindowSizeVsSliderPreview = () => {
    if (screenWidth < 480) {
      return handlePreviewCount(1);
    }
    if (screenWidth < 640) {
      return handlePreviewCount(2);
    }
    return handlePreviewCount(data?.carousel_count);
  };

  const handlePreviewCount = (maxCount) => {
    if (data?.length < maxCount) {
      return data?.length;
    }
    return maxCount;
  };

  return (
    <OspLink
      component={RouterLink}
      href={data?.link || ''}
      // sx={styles}
    >
      <Stack py={2}>
        
      <Typography color={data?.fg_color} textAlign={data?.text_align}>
        {TranslateName(data?.title)}
      </Typography>
      </Stack>

      <Box className="sub-banner-slider" sx={{ position: 'relative' }}>
        <Swiper
          slidesPerView={handleWindowSizeVsSliderPreview()}
          autoplay={false}
          modules={[Navigation, Autoplay]}
          navigation={{
            prevEl: '.custom_prev_cat',
            nextEl: '.custom_next_cat',
          }}
          spaceBetween={20}
          className="custom-class"
          breakpoints={{
            300: {
              slidesPerView: handlePreviewCount(1),
            },

            640: {
              slidesPerView: handlePreviewCount(1),
            },
            768: {
              slidesPerView: handlePreviewCount(2),
            },
            1024: {
              slidesPerView: handlePreviewCount(data?.carousel_count),
            },
            1200: {
              slidesPerView: handlePreviewCount(data?.carousel_count),
            },
          }}
        >
          {data?.product_variants?.map((item, key) => (
            <SwiperSlide key={key}>
              <Image
                alt="carousel"
                src={item?.images?.[0]?.url}
                sx={{ height: 300, width: '100%' }}
                imageStyle={{
                  height: '100%',
                  width: '100%',
                  maxHeight: 400,
                  objectFit: 'cover',
                }}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
      
    </OspLink>
  );
}
ProductVariant.propTypes = {
  data: PropTypes.any,
};

function TranslateName(item) {
  const ProductVarianTitle = useTranslatedText(item);
  return (
    <TextMaxLine variant="h3" line={2} >
      {ProductVarianTitle}
    </TextMaxLine>
  );
}
