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

import { colors } from 'src/utils/colors';

export default function FAQ({ data }) {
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
    <Stack alignItems="center" py={2} px={isMobile && 2}>
      <Box width={isMobile ? '100%' : '78%'} mb={4}>
        <Typography
          fontSize={isMobile ? 26 : 38}
          py={4}
          fontWeight={600}
          px={isMobile && 5}
          color={colors.themePrimary}
          textAlign={isMobile ? 'center' : 'start'}
        >
          {getText('frequently_asked_question')}
        </Typography>
        {map(data?.faq_data, (faq, key) => (
          <Box
            key={key}
            sx={{
              marginBottom: 2,
              // borderRadius: 1,
              overflow: 'hidden',
              // boxShadow: tab === key ? '0px 4px 10px rgba(0, 0, 0, 0.2)' : 'none',
            }}
          >
            <Box
              sx={{
                backgroundColor: tab === key ? colors.themePrimary : 'grey.100',
                color: tab === key ? 'common.white' : 'text.primary',
                px: 2,
                py: tab === key ? 1 : 1.5,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                cursor: 'pointer',
              }}
              onClick={() => setTab((prevTab) => (prevTab === key ? '' : key))}
            >
              <Typography fontSize={isMobile ? 13 : 16}>{faq.question?.english}</Typography>
              <IconButton size="small">
                {tab === key ? (
                  <ExpandLessIcon sx={{ color: 'common.white', fontSize: '30px' }} />
                ) : (
                  <ExpandMoreIcon sx={{ fontSize: '30px' }} />
                )}
              </IconButton>
            </Box>
            <Collapse in={tab === key} timeout="auto" unmountOnExit>
              <Box sx={{ padding: 2, backgroundColor: 'grey.100' }}>
                <Typography fontSize={isMobile ? 13 : 16} color="black" fontWeight="400">
                  {faq.answer?.english}
                </Typography>
              </Box>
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
