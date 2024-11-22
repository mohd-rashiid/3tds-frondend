import PropTypes from 'prop-types';
import { Controller, useFormContext } from 'react-hook-form';

import { PhoneInput } from '../phone-input/phone-input';

// ----------------------------------------------------------------------

export function RHFPhoneInput({ name, helperText, setSelectedCode, ...other }) {

  const { control, setValue } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <PhoneInput
          {...field}
          fullWidth
          value={field.value}
          onChange={(newValue) => setValue(name, newValue, { shouldValidate: true })}
          error={!!error}
          setSelectedCode={setSelectedCode}
          helperText={error ? error?.message : helperText}
          {...other}
        />
      )}
    />
  );
}

RHFPhoneInput.propTypes = {
  helperText: PropTypes.string,
  name: PropTypes.string,
  setSelectedCode: PropTypes.any,
};
