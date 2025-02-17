import PropTypes from 'prop-types';

import { Box, Dialog, Typography } from '@mui/material';

import useCountdown from 'src/hooks/use-coundown';
import useImageTransformation from 'src/hooks/useImageTransformation';

import close from 'src/assets/images/Close.png';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';

export default function SpecialSalePopup({ data, open, handleClose }) {
  const popUpDta = data?.[0] || {};

  const transformedImage = useImageTransformation(popUpDta?.banner_image?.url, 'w_1600', true);

  const { days, hours, minutes, seconds } = useCountdown(popUpDta?.end_date);

  const imageStyle = {
    borderRadius: '12px',
    height: '450px',
    objectFit: 'cover',
    aspectRatio: '1 / 1',
  };

  return (
    <Box>
      {open && (
        <Box
          position="absolute"
          top="16%"
          left="50%"
          zIndex={1301}
          sx={{
            transform: 'translateX(-50%)',
            color: '#fff',
            padding: '8px 16px',
            borderRadius: '8px',
            display: 'flex',
            gap: 1,
            alignItems: 'center',
            whiteSpace: 'nowrap',
          }}
        >
          <Typography component="span" variant="body2">
            Sale Ends In
          </Typography>
          <Typography component="span" variant="body2">
            {days > 0 ? `${days}d ` : ''} {hours > 0 ? `${hours}h ` : ''}
            {minutes > 0 ? `${minutes}m ` : ''}
            {seconds > 0 ? `${seconds}s ` : ''}
          </Typography>
        </Box>
      )}

      <Dialog
        open={open}
        // onClose={handleClose}
        onClose={() => handleClose()}
        maxWidth="md"
        fullWidth
        className="custom-popup-special-sale"
      >
        <Box sx={{ position: 'relative' }}>
          {/* <CloseIcon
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
          /> */}

          <Box
            onClick={handleClose}
            sx={{
              position: 'absolute',
              right: '0',
              top: '0',
              zIndex: 2562,
              cursor: 'pointer',
              width: '50px',
              height: '50px',
            }}
          >
            <Image
              alt="close"
              src={close}
              imageStyle={{
                width: '50px',
                height: '50px',
              }}
              loading="eager"
            />
          </Box>

          <OspLink href="/special-sale">
            <Box sx={{ cursor: 'pointer' }}>
              <Image alt="banner" src={transformedImage} imageStyle={imageStyle} loading="eager" />
            </Box>
          </OspLink>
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
