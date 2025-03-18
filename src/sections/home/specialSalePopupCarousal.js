import 'swiper/css';
import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { useRef, useState, Fragment, useEffect } from 'react';

import { Box, Dialog, Typography, IconButton } from '@mui/material';
import ArrowForwardIosSharpIcon from '@mui/icons-material/ArrowForwardIosSharp';
import ArrowBackIosNewSharpIcon from '@mui/icons-material/ArrowBackIosNewSharp';

import useCountdown from 'src/hooks/use-coundown';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useTranslatedText from 'src/hooks/useTranslatedText';
// import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useImageTransformation from 'src/hooks/useImageTransformation';

import close from 'src/assets/images/Close.png';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';

export default function SpecialSalePopup({ data = [], open, handleClose }) {
  const { isMobile } = useScreenWidth();
  const swiperRef = useRef(null);
  const rtl = useLayoutStyle();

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
              width: '40px',
              height: '40px',
            }}
          >
            <Image
              alt="close"
              src={close}
              imageStyle={{ width: '40px', height: '40px', borderRadius: '5px' }}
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
                  <OspLink href="/deals">
                    <Box sx={{ mx: 1 }}>
                      <SaleImage item={item} />
                    </Box>
                  </OspLink>
                </SwiperSlide>
              </Fragment>
            ))}
          </Swiper>

          {showPrevArrow && (
            <IconButton
              sx={{
                position: 'absolute',
                top: '50%',
                left: isMobile ? '-40px' : '-60px',
                borderRadius: '2px',
                backgroundColor: '#ffffff33',
                opacity: '80%',
                zIndex: 9,
                transform: 'translateY(-50%)',
              }}
              onClick={() => swiperRef.current?.slidePrev()}
            >
              {rtl ? (
                <ArrowForwardIosSharpIcon
                  sx={{
                    color: '#fff',
                    height: isMobile ? '20px' : '35px',
                    width: isMobile ? '20px' : '35px',
                  }}
                />
              ) : (
                <ArrowBackIosNewSharpIcon
                  sx={{
                    color: '#fff',
                    height: isMobile ? '20px' : '35px',
                    width: isMobile ? '20px' : '35px',
                  }}
                />
              )}
            </IconButton>
          )}
          {showNextArrow && (
            <IconButton
              sx={{
                position: 'absolute',
                top: '50%',
                right: isMobile ? '-40px' : '-60px',
                borderRadius: '2px',
                backgroundColor: '#ffffff33',
                opacity: '80%',
                zIndex: 9,
                transform: 'translateY(-50%)',
              }}
              onClick={() => swiperRef.current?.slideNext()}
            >
              {/* <ArrowForwardIosSharpIcon
                sx={{
                  color: '#fff',
                  height: isMobile ? '20px' : '35px',
                  width: isMobile ? '20px' : '35px',
                }}
              /> */}
              {rtl ? (
                <ArrowBackIosNewSharpIcon
                  sx={{
                    color: '#fff',
                    height: isMobile ? '20px' : '35px',
                    width: isMobile ? '20px' : '35px',
                  }}
                />
              ) : (
                <ArrowForwardIosSharpIcon
                  sx={{
                    color: '#fff',
                    height: isMobile ? '20px' : '35px',
                    width: isMobile ? '20px' : '35px',
                  }}
                />
              )}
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
  const BannerImage = useImageTransformation(item?.popup_image?.url, 'w_500', false);
  const translatedTitle = useTranslatedText(item?.title);
  const { isMobile } = useScreenWidth();

  return BannerImage ? (
    <Image
      alt="Special Sale"
      src={BannerImage}
      imageStyle={{
        objectFit: 'cover',
        borderRadius: '15px',
        height: isMobile ? '225px' : '450px',
        aspectRatio: '1/1',
      }}
    />
  ) : (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'white',
        borderRadius: '15px',
        height: isMobile ? '300px' : '450px',
        aspectRatio: '1/1',
        width: '100%',
      }}
    >
      <Typography variant="h6" fontWeight="bold" color="gray">
        {translatedTitle}
      </Typography>
    </Box>
  );
};

SaleImage.propTypes = {
  item: PropTypes.object.isRequired,
};
const CountdownTimer = ({ endDate }) => {
  const { days, hours, minutes, seconds } = useCountdown(endDate);
  const { isMobile } = useScreenWidth();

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
      <Typography component="span" variant={isMobile ? 'caption' : 'subtitle2'}>
        Sale Ends In&nbsp;
      </Typography>

      <Typography component="span" variant={isMobile ? 'caption' : 'subtitle2'}>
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
