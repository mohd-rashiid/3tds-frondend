import PropTypes from 'prop-types';
import Vimeo from '@u-wave/react-vimeo';

import { Box, Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import useLocalizedText from 'src/hooks/useLocalizedText';

import OspLink from 'src/components/link/osp-link';
// import { useScreenWidth } from 'src/hooks/useScreenWidth';

function VideoSection({ data }) {
  console.log('videoData', data);
  const getText = useLocalizedText();
//   const { isMobile } = useScreenWidth();

  return (
    <Box sx={{ margin: '2rem 3rem 5rem 3rem', width: '95%', height: '35rem' }}>
      <Typography variant="h3" sx={{ mb: '20px' }}>
        {getText('check_it_out')}
      </Typography>
      <OspLink component={RouterLink} href={data?.link || ''}>
        <Box
          sx={{
            width: '60%',
            height: '70%',
            borderRadius: '2rem',
            overflow: 'hidden',
            aspectRatio: '8 / 3',
            position: 'relative',
            cursor: 'pointer',
            margin: ' 7rem  auto',
          }}
        >
          <Vimeo
            video={data?.video_id}
            responsive
            muted
            playsInline
            autoplay
            controls
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              pointerEvents: 'none',
            }}
          />
        </Box>
      </OspLink>
    </Box>
  );
}

export default VideoSection;
VideoSection.propTypes = {
  data: PropTypes.any,
};
