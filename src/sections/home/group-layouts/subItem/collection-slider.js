import PropTypes from 'prop-types';
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { Box, IconButton } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';

import { useLayoutStyle } from 'src/hooks/useLayoutStyle';

import CollectionOrSaleData from '../../collectionOrSpecialSaleList';

function CollectionSlider({ handleData, groupDetail }) {
  const swiperRef = useRef(null);
  const rtl = useLayoutStyle();

  return (
    <Box sx={{ position: 'relative' }}>
      <Swiper
        autoplay={false}
        modules={[Navigation, Autoplay]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        spaceBetween={20}
        navigation={{
          prevEl: '.custom_prev_cat',
          nextEl: '.custom_next_cat',
        }}
        className="custom-class"
        breakpoints={{
          300: {
            slidesPerView: 4.3,
          },

          640: {
            slidesPerView: 5.5,
          },
          768: {
            slidesPerView: 5.5,
          },
          1024: {
            slidesPerView: 8,
          },
          1200: {
            slidesPerView: 11,
          },
        }}
      >
        {handleData()?.map((item, key) => (
          <SwiperSlide key={key}>
            <CollectionOrSaleData data={item} type={groupDetail?.type} />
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
        onClick={() => swiperRef.current?.slidePrev()}
      >
        {rtl ? (
          <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
        ) : (
          <ChevronRightRoundedIcon sx={{ color: 'black' }} />
        )}
      </IconButton>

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
        {rtl ? (
          <ChevronRightRoundedIcon sx={{ color: 'black' }} />
        ) : (
          <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
        )}
      </IconButton>
    </Box>
  );
}

export default CollectionSlider;

CollectionSlider.propTypes = {
  handleData: PropTypes.any,
  groupDetail: PropTypes.any,
};
