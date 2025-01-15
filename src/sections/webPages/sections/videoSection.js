import PropTypes from 'prop-types';
import Vimeo from '@u-wave/react-vimeo';

import { Box, Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import OspLink from 'src/components/link/osp-link';

function VideoSection({ data }) {
  const { screenWidth } = useScreenWidth();
  const isMobile = screenWidth < 700;
  const translatedTitle = useTranslatedText(data?.title);

  return (
    <Box px={isMobile ? 2 : 0}>
      <Typography py={3} variant="h3" textAlign={data?.text_align || 'left'}>
        {translatedTitle}
      </Typography>
      <OspLink component={RouterLink} href={data?.link || ''}>
        <Box display="flex" justifyContent="center" mb={5}>
          <Vimeo
            video={data?.video_id || ''}
            responsive
            muted
            playsInline
            autoplay
            controls
            className="video-section"
            style={{
              width: isMobile ? '100%' : '60%',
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
