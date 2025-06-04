import { useState } from 'react';
import PropTypes from 'prop-types';

import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import MenuList from '@mui/material/MenuList';
import MenuItem from '@mui/material/MenuItem';
import TextField from '@mui/material/TextField';
import ButtonBase from '@mui/material/ButtonBase';
import ListItemText from '@mui/material/ListItemText';
import InputAdornment from '@mui/material/InputAdornment';
import { Card, Typography, CardContent, ClickAwayListener } from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { countries } from 'src/assets/data/countries';

import Iconify from '../iconify';
import { usePopover } from '../custom-popover';
import { getCountry, applyFilter } from './utils';
import SearchNotFound from '../search-not-found/search-not-found';

export function CountryListPopover({ countryCode, onClickCountry }) {
  const popover = usePopover();
  const [searchCountry, setSearchCountry] = useState('');
  const { isMobile } = useScreenWidth();


  const selectedCountry = getCountry(countryCode);

  // const handleSearchCountry = useCallback((event) => {
  //   setSearchCountry(event.target.value);
  // }, []);

  const dataFiltered = applyFilter({
    inputData: countries,
    query: searchCountry,
  });

  const notFound = !dataFiltered.length && !!setSearchCountry;

  const renderButton = (
    <ButtonBase disableRipple onClick={popover.onOpen}>
      <Typography>{selectedCountry?.phone}</Typography>
      <Iconify
        icon="eva:chevron-down-fill"
        sx={{ ml: 0.5, flexShrink: 0, color: 'text.disabled' }}
      />
      <Divider orientation="vertical" flexItem sx={{ mr: 1 }} />
    </ButtonBase>
  );

  const renderList = (
    <MenuList sx={{ px: 1.5 }}>
      {dataFiltered.map((country) => {
        if (!country.code) {
          return null;
        }

        return (
          <MenuItem
            key={country.code}
            selected={countryCode === country.code}
            autoFocus={countryCode === country.code}
            onClick={() => {
              popover.onClose();
              setSearchCountry('');
              onClickCountry(country.code);
            }}
          >
            <ListItemText
              primary={country.label}
              secondary={`${country.code} (+${country.phone})`}
              primaryTypographyProps={{ noWrap: true, typography: 'body2' }}
              secondaryTypographyProps={{ typography: 'caption' }}
            />
          </MenuItem>
        );
      })}
    </MenuList>
  );

  return (
    <>
      {renderButton}

      {popover.open && (
        <ClickAwayListener onClickAway={popover.onClose}>
          <Card
            sx={{
              position: 'absolute',
              top: '100%',
              left: 0,
              zIndex: 100,
              height: 320,
              maxWidth: 320,
              display: 'flex',
              flexDirection: 'column',
              mt: 1,
              width: '280px',
            }}
            className="country_code_card"
          >
            <CardContent sx={{ px: 1.5, py: 1.5 }}>
              <TextField
                autoFocus
                fullWidth
                size="small"
                value={searchCountry}
                onChange={(e) => setSearchCountry(e.target.value)}
                placeholder="Search..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Iconify icon="eva:search-fill" sx={{ color: 'text.disabled' }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  '& input': {
                    fontSize: isMobile ? '16px' : "14px",
                  },
                }}
              />
            </CardContent>

            <Box sx={{ flex: '1 1 auto', overflowX: 'hidden' }}>
              {notFound ? (
                <SearchNotFound query={searchCountry} sx={{ px: 2, pt: 5 }} />
              ) : (
                renderList
              )}
            </Box>
          </Card>
        </ClickAwayListener>
      )}
    </>
  );
}

CountryListPopover.propTypes = {
  countryCode: PropTypes.any,
  onClickCountry: PropTypes.any,
};
