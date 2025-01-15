import React from 'react';
// eslint-disable-next-line import/no-extraneous-dependencies
import Rating from 'react-rating';
import PropTypes from 'prop-types';

import StarIcon from '@mui/icons-material/Star';
import StarOutlineIcon from '@mui/icons-material/StarOutline';

function MyRating({ value, onChange, readonly }) {
  return (
    <Rating
      emptySymbol={<StarOutlineIcon sx={{ color: '#FFAB00' }} />}
      fullSymbol={<StarIcon sx={{ color: '#FFAB00' }} />}
      className="text-warning"
      initialRating={value}
      onChange={onChange}
      quiet
      readonly={readonly} // Allow user to interact
    />
  );
}

MyRating.propTypes = {
  value: PropTypes.number.isRequired, // Current rating value
  onChange: PropTypes.func.isRequired, // Handler for rating change
  readonly: PropTypes.func.isRequired,
};

export default MyRating;
