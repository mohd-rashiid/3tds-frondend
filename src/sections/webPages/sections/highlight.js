import PropTypes from 'prop-types';
import parse from 'html-react-parser';

import { Box } from '@mui/system';
import { Grid, Typography } from '@mui/material';

import { RouterLink } from 'src/routes/components';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';

import Image from 'src/components/image';
import OspLink from 'src/components/link/osp-link';
import TextMaxLine from 'src/components/text-max-line';

export default function Highlight({ data }) {
  console.log(data);
  // const { screenWidth } = useScreenWidth();
  const {  isMobile } = useScreenWidth();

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
  const translatedHighlightDescription = useTranslatedText(data?.description);

  return (
    <OspLink
      component={RouterLink}
      href={data?.link || ''}
      // sx={styles}
    >
      <Box
        sx={{ backgroundColor: data?.bg_color, width: '100%', display: 'flex', flexDirection: isMobile?'column':'row' }}
      >
        <Grid width="100%" height="100%" textAlign={data?.text_align} px={5}my='auto'>
          <Typography color={data?.fg_color} textAlign={data?.text_align}>{TranslateName(data?.title)}</Typography>

          {parse(translatedHighlightDescription)}
        </Grid>
        <Grid width="100%">
          <Image
            alt="highlight"
            src={data?.images?.[0]?.url}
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
  const HighlightTitle = useTranslatedText(item);
  return (
    <TextMaxLine variant="h3" line={2} >
      {HighlightTitle}
    </TextMaxLine>
  );
}
