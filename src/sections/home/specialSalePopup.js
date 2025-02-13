import PropTypes from 'prop-types';

// import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  Grid,
  Dialog,
  Button,
  Typography,
  CardContent,
  DialogActions,
} from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useImageTransformation from 'src/hooks/useImageTransformation';

import Image from 'src/components/image';

export default function SpecialSalePopup({ data, open, handleClose }) {
  const { isMobile } = useScreenWidth();
  const popUpDta = data?.[0] || {};
  console.log('popUpDta', popUpDta);
  const transformedImage = useImageTransformation(popUpDta?.banner_image?.url, 'w_1600', true);
  console.log('transformedImage',transformedImage)
  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <Typography variant="h5" fontWeight="bold" color="primary" sx={{ p: 3, textAlign: 'center' }}>
        🎉 Special Offers Just for You! 🎉
      </Typography>

      <Box sx={{ maxHeight: '60vh', overflowY: 'auto', p: 2 }}>
        <Grid container spacing={3} justifyContent="center">
          {/* {data?.[0]?.map((item, key) => ( */}
          <Grid item xs={12} sm={6} md={4}>
            <Card
              sx={{
                borderRadius: '12px',
                boxShadow: '0px 4px 10px rgba(0,0,0,0.2)',
                transition: 'transform 0.3s ease',
                '&:hover': { transform: 'scale(1.05)' },
              }}
            >
              <Image
                alt="banner"
                src={transformedImage}
                sx={{}}
                loading="eager"
                imageStyle={{
                  height: isMobile ? 'unset' : '550px',
                  objectFit: 'cover',
                  borderRadius: !isMobile && '15px',
                  aspectRatio: isMobile ? 'unset' : '16/9',
                }}
                // priority
              />
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="h6" fontWeight="bold" color="black">
                  {popUpDta?.title?.en || 'Exciting Offer'}
                </Typography>
                {/* <Typography variant="body2" color="text.secondary"> */}
                {/* {item?.items?.[0]?.name?.en || "Limited-time deal available now!"} */}
                {/* </Typography> */}
              </CardContent>
            </Card>
          </Grid>
          {/* ))} */}
        </Grid>
      </Box>

      <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
        <Button
          onClick={handleClose}
          variant="contained"
          color="primary"
          sx={{ borderRadius: '20px', px: 4 }}
        >
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}

SpecialSalePopup.propTypes = {
  data: PropTypes.any,
  open: PropTypes.bool,
  handleClose: PropTypes.any,
};
