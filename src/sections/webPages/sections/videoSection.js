import PropTypes from 'prop-types';
import ReactPlayer from 'react-player';
// import Vimeo from '@u-wave/react-vimeo';

import { Box, Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import { colors } from 'src/utils/colors';

import OspLink from 'src/components/link/osp-link';

function VideoSection({ data }) {
  const { screenWidth } = useScreenWidth();
  const isMobile = screenWidth < 700;
  const translatedTitle = useTranslatedText(data?.title);
  let height;
  if (isMobile) {
    height = '40vh';
  } else if (data?.height && !Number.isNaN(data.height)) {
    height = `${data.height}vh`;
  } else {
    height = '70vh';
  }
  const handleTextAlign = (textAlign) => {
    switch (textAlign) {
      case 'LEFT':
        return 'left';
      case 'RIGHT':
        return 'right';
      case 'CENTER':
        return 'Center';
      default:
        return 'LEFT';
    }
  };

  return (
    <Box px={isMobile ? 0 : 2} mt="4rem">
      <Typography
        fontSize={isMobile ? '25px' : '38px'}
        mb={isMobile ? '3rem' : '7rem'}
        px={isMobile ? 3 : 8}
        color={colors.themePrimary}
        fontWeight={600}
        textAlign={handleTextAlign(data?.text_align)}
      >
        {translatedTitle}
      </Typography>
      <OspLink component={RouterLink} href={data?.link || '#'}>
        <Box display="flex" justifyContent="center" mb={5} height={height}>
          <ReactPlayer
            url={`https://www.youtube.com/watch?v=${data?.video_id}`}
            playing
            loop
            muted
            controls
            width={isMobile ? '100%' : '70%'}
            height="100%"
            className="video-section"
            style={{
              pointerEvents: 'auto',
            }}
          />
          {/* <Vimeo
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
          /> */}
        </Box>
      </OspLink>
    </Box>
  );
}

export default VideoSection;
VideoSection.propTypes = {
  data: PropTypes.any,
};
