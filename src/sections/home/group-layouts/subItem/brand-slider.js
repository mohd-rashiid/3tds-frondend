import PropTypes from 'prop-types';
import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

import { Box, IconButton } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';

import { useLayoutStyle } from 'src/hooks/useLayoutStyle';

import BrandList from '../../brandList';

function BrandSlider({ handleData, setPage }) {
  const swiperRef = useRef(null);
  const rtl = useLayoutStyle();

  const handleReachEnd = () => {
    setPage((prevPage) => prevPage + 1);
  };
  return (
    <Box sx={{ position: 'relative' }}>
      <Swiper
        loop
        autoplay={false}
        modules={[Navigation, Autoplay]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
        }}
        navigation={{
          prevEl: '.custom_prev_cat',
          nextEl: '.custom_next_cat',
        }}
        className="custom-class"
        breakpoints={{
          300: {
            slidesPerView: 5.3,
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
            slidesPerView: 10.5,
          },
        }}
        onReachEnd={() => handleReachEnd()}
      >
        {handleData?.map((item, key) => (
          <SwiperSlide key={key}>
            <BrandList brandData={item} key={key} />
          </SwiperSlide>
        ))}
      </Swiper>
      <IconButton
        sx={{
          position: 'absolute',
          top: '50%',
          right: '10px',
          zIndex: 9,
          // backgroundColor: 'grey',
          transform: 'translateY(-50%)',
          // '&:hover': {
          //   backgroundColor: 'grey',
          // },
        }}
        onClick={() => swiperRef.current?.slidePrev()}
      >
        {rtl ? (
          <KeyboardArrowLeftRoundedIcon sx={{ color: 'black' }} />
        ) : (
          <ChevronRightRoundedIcon sx={{ color: 'black' }} />
        )}{' '}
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
        )}{' '}
      </IconButton>
    </Box>
  );
}

export default BrandSlider;

BrandSlider.propTypes = {
  handleData: PropTypes.any,
  setPage: PropTypes.any,
};
