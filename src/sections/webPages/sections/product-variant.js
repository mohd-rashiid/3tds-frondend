/* eslint-disable import/no-extraneous-dependencies */
import PropTypes from 'prop-types';
import { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { Box, Stack } from '@mui/system';
import { IconButton, Typography } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { colors } from 'src/utils/colors';

import ProductCardOne from 'src/sections/product/cards/product-card-one';

export default function ProductVariant({ data }) {
  // console.log(data);
  const { screenWidth } = useScreenWidth();

  const isMobile = screenWidth < 700;

  const [showPrevArrow, setShowPrevArrow] = useState(false);
  const [showNextArrow, setShowNextArrow] = useState(false);
  const swiperRef = useRef(null);
  const translatedTitle = useTranslatedText(data?.title);

  const updateArrowVisibility = (swiper) => {
    setShowPrevArrow(swiper.activeIndex > 0);
    setShowNextArrow(!swiper.isEnd);
  };

  return (
    // <OspLink
    //   component={RouterLink}
    //   href={data?.link || ''}
    //   // sx={styles}
    // >
    <Stack px={2} py={1}>
      <Typography
        fontSize={isMobile ? '25px' : '38px'}
        mb={isMobile ? '3rem' : '5rem'}
        px={isMobile ? 3 : 18}
        color={colors.themePrimary}
        textAlign="center"
        fontWeight={600}
      >
        {translatedTitle}
      </Typography>

      <Box sx={{ position: 'relative' }}>
        <Swiper
          autoplay={false}
          modules={[Navigation, Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            updateArrowVisibility(swiper);
          }}
          spaceBetween={15}
          navigation={{
            prevEl: '.custom_prev_sub_banner',
            nextEl: '.custom_next_sub_banner',
          }}
          className="custom-class mt-2"
          onSlideChange={(swiper) => updateArrowVisibility(swiper)}
          breakpoints={{
            300: {
              slidesPerView: 2,
            },
            400: {
              slidesPerView: 2,
            },
            480: {
              slidesPerView: 4,
            },
            640: {
              slidesPerView: 4,
            },
            768: {
              slidesPerView: 6,
            },
            1024: {
              slidesPerView: 6,
            },
            1200: {
              slidesPerView: 6,
            },
          }}
        >
          {data?.product_variants?.map((item, key) => (
            <SwiperSlide key={key}>
              <ProductCardOne product={item} />
            </SwiperSlide>
          ))}
        </Swiper>

        {showPrevArrow && (
          <IconButton
            sx={{
              position: 'absolute',
              top: '50%',
              right: '10px',
              zIndex: 9,
              transform: 'translateY(-50%)',
            }}
            onClick={() => swiperRef.current?.slidePrev()}
          >
            <ChevronRightRoundedIcon />
          </IconButton>
        )}
        {showNextArrow && (
          <IconButton
            onClick={() => swiperRef.current?.slideNext()}
            sx={{
              position: 'absolute',
              top: '50%',
              left: '10px',
              zIndex: 9,
              transform: 'translateY(-50%)',
            }}
          >
            <KeyboardArrowLeftRoundedIcon />
          </IconButton>
        )}
      </Box>
    </Stack>

    // </OspLink>
  );
}
ProductVariant.propTypes = {
  data: PropTypes.any,
};
