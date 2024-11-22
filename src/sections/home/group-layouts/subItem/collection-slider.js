import React from 'react';
import dynamic from 'next/dynamic';
import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';

const CollectionOrSaleData = dynamic(() => import('../../collectionOrSpecialSaleList'), {
  ssr: false,
});

function CollectionSlider({ handleData, groupDetail }) {
  return (
    <Swiper
      autoplay={false}
      modules={[Navigation, Autoplay]}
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
  );
}

export default CollectionSlider;

CollectionSlider.propTypes = {
  handleData: PropTypes.any,
  groupDetail: PropTypes.any,
};
