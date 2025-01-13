import PropTypes from 'prop-types';

import { Box } from '@mui/system';
import { Grid, Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import useTranslatedText from 'src/hooks/useTranslatedText';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';
import TextMaxLine from 'src/components/text-max-line';

export default function Highlight({ data }) {
  console.log(data);
  // const { screenWidth } = useScreenWidth();

  // const styles = {
  //   typography: 'body2',
  //   alignItems: 'center',
  //   // color: 'text.primary',
  //   display: 'inline-flex',
  //   ...(disabled &&
  //     !activeLast && {
  //       cursor: 'default',
  //       pointerEvents: 'none',
  //       color: 'text.disabled',
  //     }),
  // };
  // const handleWindowSizeVsSliderPreview = () => {
  //   if (screenWidth < 480) {
  //     return handlePreviewCount(1);
  //   }
  //   if (screenWidth < 640) {
  //     return handlePreviewCount(2);
  //   }
  //   return handlePreviewCount(data?.carousel_count);
  // };

  // const handlePreviewCount = (maxCount) => {
  //   if (data?.length < maxCount) {
  //     return data?.length;
  //   }
  //   return maxCount;
  // };

  return (
    <OspLink
      component={RouterLink}
      href={data?.link || ''}
      // sx={styles}
    >
      <Box sx={{ backgroundColor: data?.bg_color, height: '80px', width: '100%' }}>
        <Grid>
          <Typography>{TranslateName(data?.title)}</Typography>
        </Grid>
        <Grid>
          <Image
            alt="highlight"
            src={data?.url}
            sx={{ height: 300, width: '100%' }}
            imageStyle={{
              height: '100%',
              width: '100%',
              maxHeight: 400,
              objectFit: 'cover',
            }}
          />
        </Grid>
      </Box>
    </OspLink>
  );
}
Highlight.propTypes = {
  data: PropTypes.any,
};
function TranslateName(item) {
  const brandName = useTranslatedText(item);
  return (
    <TextMaxLine variant="caption" color="black" line={2} sx={{ textAlign: 'center' }}>
      {brandName}
    </TextMaxLine>
  );
}
