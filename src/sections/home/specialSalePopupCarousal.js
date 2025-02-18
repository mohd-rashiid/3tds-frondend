import 'swiper/css';
import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { useRef, useState, Fragment, useEffect } from 'react';

import { Box, Dialog, Typography, IconButton } from '@mui/material';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import ArrowBackIosNewSharpIcon from '@mui/icons-material/ArrowBackIosNewSharp';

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

  const [currentEndDate, setCurrentEndDate] = useState(data?.[0]?.end_date || null);

  const handleSlideChange = (swiper) => {
    setCurrentEndDate(data?.[swiper.activeIndex]?.end_date || null);
    updateArrowVisibility(swiper);
  };

  return (
    <Box sx={{ position: 'relative' }}>
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        className="custom-popup-special-sale"
        PaperProps={{
          sx: { position: 'relative', overflow: 'visible' },
        }}
      >
        <Box>
          <Box
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: '-1px',
              top: '-1px',
              zIndex: 2562,
              cursor: 'pointer',
              width: '50px',
              height: '50px',
            }}
          >
            <Image
              alt="close"
              src={close}
              imageStyle={{ width: '50px', height: '50px', borderRadius: '5px' }}
              loading="eager"
            />
          </Box>

          <CountdownTimer endDate={currentEndDate} />

          <Swiper
            autoplay={false}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
              updateArrowVisibility(swiper);
            }}
            modules={[Navigation, Autoplay]}
            spaceBetween={15}
            navigation={{
              prevEl: '.custom_prev_special_sale',
              nextEl: '.custom_next_special_sale',
            }}
            // onSlideChange={(swiper) => updateArrowVisibility(swiper)}
            onSlideChange={handleSlideChange}
            breakpoints={{
              400: { slidesPerView: 1 },
              768: { slidesPerView: 1 },
              1024: { slidesPerView: 1 },
            }}
          >
            {data?.map((item, key) => (
              <Fragment key={key}>
                <SwiperSlide key={key}>
                  <Box sx={{ mx: 1 }} onClick={handleImageClick}>
                    <SaleImage item={item} />
                  </Box>
                </SwiperSlide>
              </Fragment>
            ))}
          </Swiper>

          {showPrevArrow && (
            <IconButton
              sx={{
                position: 'absolute',
                top: '50%',
                left: '-60px',
                borderRadius: '2px',
                backgroundColor: '#ffffff33',
                opacity: '80%',
                zIndex: 9,
                transform: 'translateY(-50%)',
              }}
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <ArrowBackIosNewSharpIcon sx={{ color: '#fff', height: '35px', width: '35px' }} />
            </IconButton>
          )}
          {showNextArrow && (
            <IconButton
              sx={{
                position: 'absolute',
                top: '50%',
                right: '-60px',
                borderRadius: '2px',
                backgroundColor: '#ffffff33',
                opacity: '80%',
                zIndex: 9,
                transform: 'translateY(-50%)',
              }}
              onClick={() => swiperRef.current?.slideNext()}
            >
              <ArrowForwardIosSharpIcon sx={{ color: '#fff', height: '35px', width: '35px' }} />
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
      imageStyle={{ objectFit: 'cover', borderRadius: '15px', height: '450px', aspectRatio: '1/1' }}
    />
  );
};

SaleImage.propTypes = {
  item: PropTypes.object.isRequired,
};
const CountdownTimer = ({ endDate }) => {
  const { days, hours, minutes, seconds } = useCountdown(endDate);

  return (
    <Box
      sx={{
        position: 'absolute',
        top: '-40px',
        left: '50%',
        transform: 'translateX(-50%)',
        padding: '8px 16px',
        whiteSpace: 'nowrap',
        zIndex: 1500,
        borderRadius: '4px',
        color: '#fff',
      }}
    >
      <Typography component="span" variant="subtitle2">
        Sale Ends In&nbsp;
      </Typography>
      <Typography component="span" variant="subtitle2">
        {days > 0 ? `${days}d ` : ''} {hours > 0 ? `${hours}h ` : ''}
        {minutes > 0 ? `${minutes}m ` : ''}
        {seconds > 0 ? `${seconds}s ` : ''}
      </Typography>
    </Box>
  );
};

CountdownTimer.propTypes = {
  endDate: PropTypes.string.isRequired,
};
