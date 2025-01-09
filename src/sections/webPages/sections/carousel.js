import { useEffect } from 'react';
import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { useDispatch, useSelector } from 'react-redux';

import { Box } from '@mui/system';

import { RouterLink } from 'src/routes/components';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';

import { fetchBrands } from 'src/server/slice/brandSlice';
import { getBrandState } from 'src/server/selectors/selector';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';

import BrandList from 'src/sections/home/brandList';
import BrandSlider from 'src/sections/home/group-layouts/subItem/brand-slider';

export default function Carousel({ data }) {
  const dispatch = useDispatch();
  const getText = useLocalizedText();
  const rtl = useLayoutStyle();

  const { isMobile } = useScreenWidth();

  console.log(data);
  const { screenWidth } = useScreenWidth();


  // const styles = {
  //   typography: 'body2',
  //   alignItems: 'center',
  //   // color: 'text.primary',
  //   display: 'inline-flex',
  //   ...(disabled &&
  //     !activeLast && {
  //       cursor: 'default',
  //       pointerEvents: 'none',
  //       color: 'text.disabled',
  //     }),
  // };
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
              slidesPerView:handlePreviewCount(1),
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
                src={item?.url}
                sx={{ height: 300, width: '100%' }}
                imageStyle={{
                  // height: isUpdate?.url && 300,
                  // width: isUpdate?.url && 400,
                  // maxHeight: isUpdate?.url && '400px',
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
Carousel.propTypes = {
  data: PropTypes.any,
};
