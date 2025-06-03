import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import React, { useRef, useState, useEffect } from 'react';

import { Box, IconButton } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';

import { useLayoutStyle } from 'src/hooks/useLayoutStyle';

import CategoryList from '../../categoryList';

function CategorySlider({ handleData }) {
  const swiperRef = useRef(null);
  const rtl = useLayoutStyle();
  const [currentSlidesPerView, setCurrentSlidesPerView] = useState(0);
  useEffect(() => {
    const updateSlidesPerView = () => {
      if (swiperRef.current) {
        setCurrentSlidesPerView(swiperRef?.current?.params?.slidesPerView);
      }
    };

    updateSlidesPerView(); // Initial update
    window.addEventListener('resize', updateSlidesPerView); // Update on resize

    return () => {
      window.removeEventListener('resize', updateSlidesPerView);
    };
  }, []);
  return (
    <Box sx={{ position: 'relative' }}>
      <Swiper
        autoplay={false}
        modules={[Navigation, Autoplay]}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          setCurrentSlidesPerView(swiper.params.slidesPerView); // initial set
        }}
        onResize={() => {
          if (swiperRef.current) {
            setCurrentSlidesPerView(swiperRef.current.params.slidesPerView);
          }
        }}
        navigation={{
          prevEl: '.custom_prev_cat',
          nextEl: '.custom_next_cat',
        }}
        className="custom-class"
        breakpoints={{
          300: {
            slidesPerView: 2.5,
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
            slidesPerView: 8,
          },
        }}
      >
        {handleData()?.map((item, key) => (
          <SwiperSlide key={key}>
            <CategoryList categoryData={item} />
          </SwiperSlide>
        ))}
      </Swiper>
      {handleData()?.length > currentSlidesPerView && (
        <>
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
        </>
      )}
    </Box>
  );
}

export default CategorySlider;

CategorySlider.propTypes = {
  handleData: PropTypes.any,
};
