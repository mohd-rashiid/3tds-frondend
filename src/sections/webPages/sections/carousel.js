import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { Box } from '@mui/system';
import { Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { colors } from 'src/utils/colors';

import noImage from 'src/assets/images/product.png';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';

export default function Carousel({ data }) {
  const translatedTitle = useTranslatedText(data?.title);
  const { screenWidth } = useScreenWidth();
  const isMobile = screenWidth < 700;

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
  return (
    <OspLink
      component={RouterLink}
      href={data?.link || '#'}
      // sx={styles}
    >
      <>
        {translatedTitle && (
          <Typography
            fontSize={isMobile ? '25px' : '38px'}
            pt={3}
            py={4}
            color={colors.themePrimary}
            fontWeight={600}
            px={isMobile ? 3 : 8}
            textAlign={handleTextAlign(data?.text_align)}
          >
            {translatedTitle}
          </Typography>
        )}
        <Box
          className="sub-banner-slider"
          height={`${data?.height}vh` || 'unset'}
          sx={{ position: 'relative' }}
        >
          <Swiper
            slidesPerView={handleWindowSizeVsSliderPreview()}
            autoplay={false}
            modules={[Navigation, Autoplay]}
            navigation={{
              prevEl: '.custom_prev_cat',
              nextEl: '.custom_next_cat',
            }}
            spaceBetween={0}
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
            {data?.images?.map((item, key) => (
              <SwiperSlide key={key}>
                <Image
                  alt="carousel"
                  src={item?.url || noImage}
                  sx={{ height: 280, width: '100%' }}
                  imageStyle={{
                    height: '100%',
                    width: '100%',
                    maxHeight: 400,
                    objectFit: 'cover',
                    borderRadius: 0,
                  }}
                />
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </>
    </OspLink>
  );
}
Carousel.propTypes = {
  data: PropTypes.any,
};
