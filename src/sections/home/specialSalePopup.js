import PropTypes from 'prop-types';
import { useNavigate } from 'react-router-dom'; 
import { useMemo, useState, useEffect, useCallback } from 'react';

import CloseIcon from '@mui/icons-material/Close';
import { Box, Dialog, Typography } from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useImageTransformation from 'src/hooks/useImageTransformation';

import Image from 'src/components/image';

export default function SpecialSalePopup({ data, open, handleClose }) {
  const { isMobile } = useScreenWidth();
  const popUpDta = data?.[1] || {};
  const navigate = useNavigate();

  const transformedImage = useImageTransformation(popUpDta?.banner_image?.url, 'w_1600', true);

  const endDate = useMemo(() => new Date(popUpDta.end_date), [popUpDta.end_date]);

  const calculateTimeLeft = useCallback(() => {
    const now = new Date();
    const difference = endDate - now;

    return difference > 0
      ? {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / (1000 * 60)) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        }
      : { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }, [endDate]);

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [calculateTimeLeft]);

  const imageStyle = {
    borderRadius: '12px',
    height: '450px',
    objectFit: 'cover',
    aspectRatio: isMobile ? 'unset' : '16/9',
  };

  const handleImageClick = () => {
    navigate('/special-sale');
  };

  return (
    <Box>
      {open && (
        <Box
          position="fixed"
          top="8rem"
          left="50%"
          zIndex={1301}
          sx={{
            transform: 'translateX(-50%)',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '8px',
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: '400', fontSize: '20px' }}>
            Sale Ends In {timeLeft.days}d:{timeLeft.hours}h:{timeLeft.minutes}m:{timeLeft.seconds}s
          </Typography>
        </Box>
      )}

      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
        sx={{ borderTopRightRadius: '0' }}
      >
        <Box sx={{ position: 'relative' }}>
          <CloseIcon
            onClick={handleClose}
            sx={{
              width: '50px',
              height: '50px',
              position: 'absolute',
              right: '0',
              top: '0',
              zIndex: 1302,
              color: '#ffffff',
              backgroundColor: '#f63939',
              cursor: 'pointer',
            }}
          />
            <Box onClick={handleImageClick} sx={{ cursor: 'pointer' }}>
              <Image
                alt="banner"
                src={transformedImage}
                imageStyle={imageStyle}
                loading="eager"
              />
            </Box>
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