import { useState } from 'react';
import PropTypes from 'prop-types';

import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Box, Stack, Divider, Typography, ClickAwayListener } from '@mui/material';

import { RHFTextField } from '.';
import { CustomCountryListPopover } from './customCountryPopover';

// ----------------------------------------------------------------------

export default function RHFPhoneField({
  countryCode,
  setCountryCode,
  name,
  label,
  type,
  required,
  ...other
}) {
  const [isOpenCountryCode, setIsOpenCountryCode] = useState(false);

  const onClickCountry = (value) => {
    // setIsOpenCountryCode(false);
    setCountryCode(value);
  };

  return (
    <Stack
      direction="row"
      width="100%"
      sx={{ border: '1px solid #efefef', borderRadius: 1 }}
      {...other}
    >
      <Box
        sx={{
          width: 100,
          height: '100%',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          position: 'relative',
          margin: 'auto',
          borderRight: '1px solid #dfd2d2',
        }}
        onClick={() => setIsOpenCountryCode(!isOpenCountryCode)}
      >
        {' '}
        <Typography
          display="flex"
          alignItems="center"
          textAlign="center"
          color="text.disabled"
          fontSize={15}
          gap={0.5}
        >
          {countryCode}
          {isOpenCountryCode ? (
            <KeyboardArrowUpIcon fontSize="small" />
          ) : (
            <KeyboardArrowDownIcon fontSize="small" />
          )}
        </Typography>
        {isOpenCountryCode && (
          <ClickAwayListener onClickAway={() => setIsOpenCountryCode(false)}>
            <Stack
              position="absolute"
              top={40}
              left={0}
              zIndex={3}
              sx={{
                backgroundColor: 'white',
                border: '1px solid #eeeeee',
                borderRadius: 1,
              }}
            >
              <CustomCountryListPopover onClickCountry={onClickCountry} countryCode={countryCode} />
            </Stack>
          </ClickAwayListener>
        )}
      </Box>
      <Divider orientation="vertical" />
      <RHFTextField
        name={name || 'phone'}
        label={label || 'Phone'}
        type={type || 'text'}
        size={other?.size || 'medium'}
        required={required}
        className="custom-phone-input"
        {...other}
      />
    </Stack>
  );
}

RHFPhoneField.propTypes = {
  helperText: PropTypes.object,
  name: PropTypes.string,
  type: PropTypes.string,
  label: PropTypes.string,
  multiline: PropTypes.bool, // Add prop types for multiline and rows
  rows: PropTypes.number,
  countryCode: PropTypes.any,
  setCountryCode: PropTypes.any,
  required: PropTypes.any,
};
