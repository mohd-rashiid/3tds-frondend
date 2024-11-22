'use client';

import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';

import { Stack } from '@mui/system';
import { Card, Typography } from '@mui/material';
import FmdGoodIcon from '@mui/icons-material/FmdGood';

import useLocalizedText from 'src/hooks/useLocalizedText';

import { colors } from 'src/utils/colors';

const AddressCard = dynamic(() => import('./address-card'), { ssr: false });

// ----------------------------------------------------------------------

export default function MyAccountAddress({
  address,
  handleRemoveAddressPopup,
  handleEditAddress,
  setDefaultAddress,
  handleMakeDefaultAddressClick,
  AddressDefault,
}) {
  const getText = useLocalizedText();
  const uid = address?.uid;

  return (
    <Card
      sx={{
        p: 2,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        gap: 3,
      }}
    >
      <Stack>
        {AddressDefault && (
          <Stack spacing={1.5} direction="row">
            <FmdGoodIcon sx={{ color: colors.themeSecondary }} />
            <Typography variant="body2" color={colors.themeSecondary}>
              Default Address
            </Typography>
          </Stack>
        )}

        <AddressCard addressData={address} />
      </Stack>

      <Stack direction="row" spacing={1}>
        <Typography
          variant="body2"
          color={colors.themeSecondary}
          sx={{ cursor: 'pointer' }}
          onClick={() => handleEditAddress(uid)}
        >
          {getText('Edit')}
        </Typography>
        |{' '}
        <Typography
          variant="body2"
          color={colors.themeSecondary}
          sx={{ cursor: 'pointer' }}
          onClick={() => handleRemoveAddressPopup(uid)}
        >
          {getText('remove')}
        </Typography>
        {setDefaultAddress && (
          <>
            |{' '}
            <Typography
              variant="body2"
              color={colors.themeSecondary}
              sx={{ cursor: 'pointer' }}
              onClick={() => handleMakeDefaultAddressClick(uid)}
            >
              {getText('make_default_address')}
            </Typography>
          </>
        )}
      </Stack>
    </Card>
  );
}

MyAccountAddress.propTypes = {
  address: PropTypes.object,
  handleEditAddress: PropTypes.any,
  handleRemoveAddressPopup: PropTypes.any,
  setDefaultAddress: PropTypes.any,
  handleMakeDefaultAddressClick: PropTypes.any,
  AddressDefault: PropTypes.any,
};
