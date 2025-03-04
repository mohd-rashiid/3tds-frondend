import React from 'react';
import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Box, Stack } from '@mui/system';
import { Avatar, Typography } from '@mui/material';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { colors } from 'src/utils/colors';

import MyRating from 'src/components/ratings/MyRating';
import TextMaxLine from 'src/components/text-max-line';

function Testimonial({ data }) {
  const getText = useLocalizedText();
  const { screenWidth } = useScreenWidth();

  const isMobile = screenWidth < 700;

  return (
    <Stack py="5rem" mx={3}>
      <Typography
        fontSize={isMobile ? '25px' : '38px'}
        mb={isMobile ? '3rem' : '5rem'}
        px={isMobile ? 3 : 18}
        color={colors.themePrimary}
        fontWeight={600}
      >
        {' '}
        {getText('happy_customers')}
      </Typography>
      <Box className="customerReview">
        <Swiper
          spaceBetween={20}
          centeredSlides
          loop
          slidesPerView={2.5}
          breakpoints={{
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 2.5 },
          }}
          onSlideChange={(swiper) => {
            const slides = document.querySelectorAll('.swiper-slide');
            slides?.forEach((slide, index) => {
              if (index === swiper?.activeIndex) {
                slide?.classList?.add('active-slide');
              } else {
                slide?.classList?.remove('active-slide');
              }
            });
          }}
        >
          {data?.testimonials?.map((item, key) => (
            <SwiperSlide key={key} className="testimonial-slide">
              <Box
                className="review-slide"
                p={3}
                borderRadius={4}
                textAlign="center"
                // boxShadow={1}
                sx={{
                  backgroundColor: 'background.paper',
                  transition: 'all 0.3s ease',
                  '&.active-slide': {
                    backgroundColor: 'primary.main',
                    color: 'white',
                    transform: 'scale(1.1)',
                    boxShadow: 4,
                  },
                }}
              >
                <Box
                  display="flex"
                  flexDirection="column"
                  alignItems="center"
                  mb={2}
                  justifyContent="center"
                >
                  {/* {item?.image?.url && ( */}
                  <Avatar
                    src={item?.image?.url || '/assets/images/default/male.jpg'}
                    alt="testimonial-image"
                    sx={{
                      width: 80,
                      height: 80,
                      marginBottom: 2,
                      border: '2px solid',
                      borderColor: 'white',
                    }}
                  />
                  {/* )} */}
                  <MyRating
                    value={item?.rating}
                    quiet
                    readonly
                    sx={{
                      color: 'warning.main',
                    }}
                  />
                </Box>
                <TextMaxLine line={3} fontStyle="italic" mb={2} fontSize="1rem">
                  “
                  {
                    // eslint-disable-next-line react-hooks/rules-of-hooks
                    useTranslatedText(item?.message)
                  }
                  ”
                </TextMaxLine>
                <Typography variant="h6" fontWeight="bold" fontSize="1.1rem">
                  {
                    // eslint-disable-next-line react-hooks/rules-of-hooks
                    useTranslatedText(item?.name)
                  }
                </Typography>
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Stack>
  );
}

export default Testimonial;

Testimonial.propTypes = {
  data: PropTypes.any,
};
