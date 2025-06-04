import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';

import { styled } from '@mui/system';
import TextField from '@mui/material/TextField';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
// ----------------------------------------------------------------------

const RedAsteriskTextField = styled(TextField)({
  '& .MuiInputLabel-asterisk': {
    color: 'red', // Set the asterisk color to red
  },
});

export default function RHFTextField({
  name,
  required,
  size = 'small',
  helperText,
  shrink,
  type,
  multiline,
  rows,
  ...other
}) {
  const { control } = useFormContext();
  const { isMobile } = useScreenWidth();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <RedAsteriskTextField
          {...field}
          fullWidth
          size={size}
          type={type}
          value={type === 'number' && field.value === 0 ? '' : field.value}
          onChange={(event) => {
            if (type === 'number') {
              field.onChange(Number(event.target.value));
            } else {
              field.onChange(event.target.value);
            }
          }}
          error={!!error}
          helperText={error ? error?.message?.toLowerCase() : helperText}
          InputLabelProps={{
            shrink,
            required,
          }}
          multiline={multiline}
          rows={rows}
          sx={{
            '& input': {
              fontSize: isMobile ? '16px' : '14px',
            },
          }}
          {...other}
        />
      )}
    />
  );
}

RHFTextField.propTypes = {
  helperText: PropTypes.object,
  name: PropTypes.string,
  type: PropTypes.string,
  required: PropTypes.bool,
  size: PropTypes.string,
  shrink: PropTypes.bool,
  multiline: PropTypes.bool,
  rows: PropTypes.number,
};
