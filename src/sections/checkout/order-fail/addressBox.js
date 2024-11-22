import React from 'react';

import { Box, Stack } from '@mui/system';
import { Grid, Typography } from '@mui/material';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';

function AddressBox() {
  const getText = useLocalizedText();
  const { isMobile } = useScreenWidth();

  return (
    <Box>
      <Grid container spacing={2} p={isMobile ? 0 : 2}>
        <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
          <Typography variant="subtitle1" mb={1.5}>
            {getText('order_details')}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <Stack direction="row">
              <Typography variant="subtitle2">{getText('order_id')} :</Typography>
              <Typography ml={1} variant="body2" display="inline">
                OD431542037983154100
              </Typography>
            </Stack>
            <Stack direction="row">
              <Typography variant="subtitle2"> {getText('order_status')} :</Typography>
              <Typography ml={1} variant="body2" display="inline">
                Successful
              </Typography>
            </Stack>
            <Stack direction="row">
              <Typography variant="subtitle2"> {getText('order_date')} :</Typography>
              <Typography ml={1} variant="body2" display="inline">
                17-06-2024{' '}
              </Typography>
            </Stack>
            <Stack direction="row">
              <Typography variant="subtitle2"> {getText('invoice_date')} :</Typography>
              <Typography ml={1} variant="body2" display="inline">
                17-06-2024{' '}
              </Typography>
            </Stack>
            <Stack direction="row">
              <Typography variant="subtitle2"> {getText('payment_type')}:</Typography>
              <Typography ml={1} variant="body2" display="inline">
                Online{' '}
              </Typography>
            </Stack>
            <Stack direction="row">
              <Typography variant="subtitle2"> {getText('transaction_id')}:</Typography>
              <Typography ml={1} variant="body2" display="inline">
                ITRBD738738HJBJ{' '}
              </Typography>
            </Stack>
          </Box>
        </Grid>
        <Grid item xs={12} sm={12} md={6} lg={6} xl={6}>
          <Typography variant="subtitle1" mb={isMobile ? 3 : 1}>
            {getText('shipping_details')}
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
            <Stack direction="row" mb={isMobile && 2}>
              <Typography variant="subtitle2"> {getText('shipping_method')} : </Typography>
              <Typography ml={1} variant="body2" display="inline">
                Home Delivery{' '}
              </Typography>
            </Stack>
            <Stack direction="row">
              <Typography variant="subtitle2"> {getText('shipping_address')} : </Typography>
              <Typography
                ml={1}
                variant="body2"
                display="inline"
                sx={{
                  width: '50%',
                }}
              >
                Villa No 1, Opp Toyoto Service Centre, Honda Road, Al Wadi Al Kabir, Ruwi Contact No
                : +968 7879 8999
              </Typography>
            </Stack>
            <Stack direction="row">
              <Typography variant="subtitle2"> {getText('billing_address')} : </Typography>
              <Typography
                ml={1}
                variant="body2"
                display="inline"
                sx={{
                  width: '50%',
                }}
              >
                Villa No 1, Opp Toyoto Service Centre, Honda Road, Al Wadi Al Kabir, Ruwi Contact No
                : +968 7879 8999
              </Typography>
            </Stack>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}

export default AddressBox;
