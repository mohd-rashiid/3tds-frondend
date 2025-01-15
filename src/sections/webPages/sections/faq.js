/* eslint-disable import/no-extraneous-dependencies */
import { map } from 'lodash';
import { useState } from 'react';
import PropTypes from 'prop-types';

import { Box } from '@mui/system';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Stack, Collapse, IconButton, Typography } from '@mui/material';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';

export default function FAQ({ data }) {
  console.log(data);
  const getText = useLocalizedText();
  const { isMobile } = useScreenWidth();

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
  const [tab, setTab] = useState('');

  return (
    <Stack alignItems='center'>

    <Box px={isMobile ? 2 : 0} py={isMobile?1:2} width={isMobile?'100%':'50%'} >
      <Typography variant="h4" component="h2" mb={3} sx={{ fontSize: isMobile && '16px' }}>
        {getText('frequently_asked_question')}
      </Typography>

      {/* <Typography variant="h4">Frequently Asked Questions</Typography> */}
      {map(data?.faq_data, (faq, key) => (
        <Box
          key={key}
          sx={{
            marginTop: 3,
            padding: 1,
            border: '1px solid',
            borderColor: 'grey.300',
            borderRadius: 2,
            boxShadow: 1,
            backgroundColor: 'background.paper',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              cursor: 'pointer',
              padding: 1.5,
              textTransform: 'none',
              fontWeight: 'bold',
              fontSize: '1rem',
              border: 'none',
              '&:hover': {
                border: 'none',
              },
            }}
            onClick={() => setTab(key)}
          >
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
              {faq.question?.english}
            </Typography>
            <IconButton size="small">
              {tab === key ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton>
          </Box>
          <Collapse in={tab === key}>
            <Typography
              sx={{
                marginTop: 2,
                padding: 1,
                fontSize: '0.95rem',
                color: 'text.secondary',
              }}
            >
              {faq.answer?.english}
            </Typography>
          </Collapse>
        </Box>
      ))}
    </Box>
    </Stack>
  );
}
FAQ.propTypes = {
  data: PropTypes.any,
};
