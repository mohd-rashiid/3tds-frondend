import { memo } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';

import useLocalizedText from 'src/hooks/useLocalizedText';

import { colors } from 'src/utils/colors';

import Iconify from 'src/components/iconify';

// ----------------------------------------------------------------------

function Searchbar({ setSearch, search }) {
  const getText = useLocalizedText();
  const handleSearch = (event) => {
    setSearch(event.target.value);
  };
  return (
    <Box sx={{ flex: 1, position: 'relative' }}>
      <InputBase
        fullWidth
        placeholder={getText('search_orders')}
        value={search || ''}
        onChange={handleSearch}
        inputProps={{
          sx: { typography: 'p' },
        }}
        endAdornment={
          <Iconify
            icon="uil:search"
            sx={{ color: colors.themeSecondary, height: '25px', width: '25px' }}
          />
        }
        sx={{
          backgroundColor: '#f2f2f2',
          borderRadius: '4px',
          padding: '7px 10px',
        }}
      />
    </Box>
  );
}

export default memo(Searchbar);

Searchbar.propTypes = {
  search: PropTypes.any,
  setSearch: PropTypes.any,
};
