import PropTypes from 'prop-types';
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { Box, IconButton } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';

import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useImageTransformation from 'src/hooks/useImageTransformation';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';

import { useResponsive } from '../../../hooks/useResponsive';

export const BannerCarousal = ({ groupDetail }) => {
  const { isMobile } = useResponsive();
  const swiperRef = useRef(null);
  const rtl = useLayoutStyle();

  return (
    <Box position="relative">
      <Swiper
        autoplay={false}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        modules={[Navigation, Autoplay]}
        navigation={{
          prevEl: '.custom_prev_bnr',
          nextEl: '.custom_next_bnr',
        }}
        spaceBetween={10}
        className={`custom-class ${isMobile ? 'mt-10' : 'mt-20'}`}
        breakpoints={{
          400: {
            slidesPerView: 1,
          },
          480: {
            slidesPerView: 1,
          },
          640: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 1,
          },
          1024: {
            slidesPerView: 1,
          },
          1200: {
            slidesPerView: 1,
          },
        }}
      >
        {groupDetail?.images?.map((item, key) => (
          <SwiperSlide key={key}>
            <OspLink href={groupDetail?.link || ''}>
              <ImageComponent item={item} />
            </OspLink>
          </SwiperSlide>
        ))}
      </Swiper>
      <IconButton
        sx={{
          position: 'absolute',
          top: '50%',
          right: '10px',
          zIndex: 9,
          transform: 'translateY(-50%)',
        }}
        onClick={() => swiperRef.current?.slideNext()}
      >
        {rtl ? (
          <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
        ) : (
          <ChevronRightRoundedIcon sx={{ color: 'black' }} />
        )}
      </IconButton>

      <IconButton
        onClick={() => swiperRef.current?.slidePrev()}
        sx={{
          position: 'absolute',
          top: '50%',
          left: '10px',
          zIndex: 9,
          transform: 'translateY(-50%)',
        }}
      >
        {rtl ? (
          <ChevronRightRoundedIcon sx={{ color: 'black' }} />
        ) : (
          <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
        )}
      </IconButton>
    </Box>
  );
};

BannerCarousal.displayName = 'BannerCarousal';

BannerCarousal.propTypes = {
  groupDetail: PropTypes.any,
};

const ImageComponent = ({ item }) => {
  const transformedImage = useImageTransformation(item?.url, 'w_2000', true);
  return <Image src={transformedImage} alt="" sx={{ maxWidth: '100%' }} />;
};

ImageComponent.propTypes = {
  item: PropTypes.any,
};
