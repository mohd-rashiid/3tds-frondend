import 'swiper/css';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useRef, useState, useEffect } from 'react';
import { Autoplay, Navigation } from 'swiper/modules';

import { Box, Dialog, Typography, IconButton } from '@mui/material';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';

import useCountdown from 'src/hooks/use-coundown';
// import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useImageTransformation from 'src/hooks/useImageTransformation';

import close from 'src/assets/images/Close.png';

import Image from 'src/components/image';

export default function SpecialSalePopup({ data = [], open, handleClose }) {
  // const { isMobile } = useScreenWidth();
  const navigate = useNavigate();
  const swiperRef = useRef(null);

  const [showPrevArrow, setShowPrevArrow] = useState(false);
  const [showNextArrow, setShowNextArrow] = useState(false);

  const updateArrowVisibility = (swiper) => {
    setShowPrevArrow(swiper.activeIndex > 0);
    setShowNextArrow(!swiper.isEnd);
  };

  useEffect(() => {
    if (swiperRef.current) {
      updateArrowVisibility(swiperRef.current);
    }
  }, [data]);

  const handleImageClick = () => {
    navigate('/special-sale');
  };

  return (
    <Box>
        {/* {open && (
        <Box
          position="fixed"
          top="4rem"
          left="50%"
          zIndex={1301}
          sx={{
            transform: 'translateX(-50%)',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '8px',
            display: 'flex',
            gap: 1,
          }}
        >
          <Typography variant="body2">Sale Ends In:</Typography>
          <Typography variant="body2" fontWeight="bold">
            {days}d {hours}h {minutes}m {seconds}s
          </Typography>
        </Box>
      )} */}

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth className="custom-popup-special-sale">
        <Box sx={{ position: 'relative' }}>
          <Box
            onClick={handleClose}
            sx={{ position: 'absolute', right: '0', top: '0', zIndex: 2562, cursor: 'pointer', width: '50px', height: '50px' }}
          >
            <Image alt="close" src={close} imageStyle={{ width: '50px', height: '50px' }} loading="eager" />
          </Box>

          <Swiper
            // autoplay={{ delay: 3000 }}
            autoplay={false}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateArrowVisibility(swiper);
            }}
            modules={[Navigation, Autoplay]}
            spaceBetween={15}
            navigation={{ prevEl: '.custom_prev_special_sale', nextEl: '.custom_next_special_sale' }}
            onSlideChange={(swiper) => updateArrowVisibility(swiper)}
            breakpoints={{
              400: { slidesPerView: 1 },
              768: { slidesPerView: 1 },
              1024: { slidesPerView: 1 },
            }}
          >
           {data.map((item, key) => (
              <SwiperSlide key={key}>
                <Box sx={{ mx: 1 }} onClick={handleImageClick}>
                  <SaleImage item={item} />
                  <CountdownTimer endDate={item?.end_date} />
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>

          {showPrevArrow && (
            <IconButton
              sx={{ position: 'absolute', top: '50%', left: '10px', zIndex: 9, transform: 'translateY(-50%)' }}
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <KeyboardArrowLeftRoundedIcon />
            </IconButton>
          )}
          {showNextArrow && (
            <IconButton
              sx={{ position: 'absolute', top: '50%', right: '10px', zIndex: 9, transform: 'translateY(-50%)' }}
              onClick={() => swiperRef.current?.slideNext()}
            >
              <ChevronRightRoundedIcon />
            </IconButton>
          )}
        </Box>
      </Dialog>
    
    </Box>
  );
}

SpecialSalePopup.propTypes = {
  data: PropTypes.array,
  open: PropTypes.bool.isRequired,
  handleClose: PropTypes.func.isRequired,
};

const SaleImage = ({ item }) => {
  const BannerImage = useImageTransformation(item?.banner_image?.url, 'w_500', true);
  return (
    <Image
      alt="Special Sale"
      src={BannerImage}
      imageStyle={{ objectFit: 'cover', borderRadius: '15px', height:'450px',aspectRatio: '1/1' }}
    />
  );
};

SaleImage.propTypes = {
  item: PropTypes.object.isRequired,
};
const CountdownTimer = ({ endDate }) => {
  const { days, hours, minutes, seconds } = useCountdown(endDate);

  return (
    <Box  position="fixed"
    top="-1rem"
    left="50%"
    zIndex={1301}
    sx={{
      transform: 'translateX(-50%)',
      color: 'red',
      padding: '8px 16px',
      borderRadius: '8px',
      display: 'flex',
      gap: 1,
    }}
    >
      <Typography variant="body2">Sale Ends In:</Typography>
      <Typography variant="body2" fontWeight="bold">
        {days}d {hours}h {minutes}m {seconds}s
      </Typography>
    </Box>
  );
};

CountdownTimer.propTypes = {
  endDate: PropTypes.string.isRequired,
};