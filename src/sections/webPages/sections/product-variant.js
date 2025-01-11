/* eslint-disable import/no-extraneous-dependencies */
import { map } from 'lodash';
import PropTypes from 'prop-types';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Box, Stack } from '@mui/system';
import { Card, CardMedia, Typography, CardContent } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import useTranslatedText from 'src/hooks/useTranslatedText';

import defaultImg from 'src/assets/images/product.png';

import OspLink from 'src/components/link/osp-link';
import TextMaxLine from 'src/components/text-max-line';

export default function ProductVariant({ data }) {
  console.log(data);

  return (
    <OspLink
      component={RouterLink}
      href={data?.link || ''}
      // sx={styles}
    >
      <Stack py={2}>
        <Typography color={data?.fg_color} textAlign={data?.text_align}>
          {TranslateName(data?.title)}
        </Typography>
      </Stack>

      <Box
        sx={{
          width: '100%',
          padding: { xs: 2, sm: 3, md: 4 }, // Adjust padding for different screen sizes
        }}
      >
        <Typography
          variant="h4"
          sx={{
            textAlign: data?.textAlign || 'center',
            marginBottom: 3, // Reduced margin for better spacing
            fontWeight: 'bold',
          }}
        >
          {data?.title?.name}
        </Typography>
        <Box className="productVariant sub-banner-slider">
          <Swiper
            spaceBetween={15}
            centeredSlides={false}
            freeMode
            navigation={{
              prevEl: '.custom_prev_cat',
              nextEl: '.custom_next_cat',
            }}
            pagination={false}
            slidesPerView={2.5}
            // initialSlide={1}
            className="custom-class"

            breakpoints={{
              0: { slidesPerView: 1 },
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1200: { slidesPerView: 3 },
              1400: { slidesPerView: 2 },
            }}
          >
            {map(data?.product_variants, (product, key) => (
              <SwiperSlide key={key}>
                <Card
                  sx={{
                    minWidth: 300,
                    maxWidth: 400,
                    minHeight: 320,
                    margin: 'auto',
                    borderRadius: 1,
                    boxShadow: 3,
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'scale(1.05)',
                    },
                    height: 'auto', 
                  }}
                >
                  <CardMedia
                    component="img"
                    height="200"
                    image={product?.images[0]?.url ? product?.images[0]?.url : defaultImg}
                    alt={product?.name?.english || 'Product Image'}
                    sx={{
                      borderTopLeftRadius: 12,
                      borderTopRightRadius: 12,
                      objectFit: 'contain',
                      height: '200px',
                    }}
                  />
                  <CardContent
                    sx={{
                      padding: 2,
                      textAlign: 'start',
                    }}
                  >
                    <TextMaxLine
                      sx={{
                        textAlign: 'start',
                      }}
                      line={2}
                    >
                      {product?.name?.english}
                    </TextMaxLine>
                    <Typography variant="caption" sx={{ marginBottom: 1, mr: 1 }}>
                      USDT {product?.offer_price}
                      &nbsp; &nbsp;
                      {product?.price !== 0 && (
                        <del style={{ color: 'text.secondary' }}>USDT {product?.price}</del>
                      )}
                      &nbsp; &nbsp; &nbsp;
                      <span
                        style={{
                          color: 'green',
                          fontWeight: 'bold',
                        }}
                      >
                        {discountPercentage(product) || 0}% OFF
                      </span>
                    </Typography>
                  </CardContent>
                </Card>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Box>
    </OspLink>
  );
}
ProductVariant.propTypes = {
  data: PropTypes.any,
};

function TranslateName(item) {
  const ProductVarianTitle = useTranslatedText(item);
  return (
    <TextMaxLine variant="h3" line={2}>
      {ProductVarianTitle}
    </TextMaxLine>
  );
}
const discountPercentage = (prod) => {
  if (prod?.price && prod?.offer_price && prod.price > prod.offer_price) {
    return Math.floor(((prod.price - prod.offer_price) / prod.price) * 100);
  }
  return null;
};
