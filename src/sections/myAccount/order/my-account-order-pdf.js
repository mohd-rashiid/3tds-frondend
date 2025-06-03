import PropTypes from 'prop-types';

import { Box, Stack } from '@mui/system';
import TableRow from '@mui/material/TableRow';
import TableCell from '@mui/material/TableCell';
import { TableBody, Typography } from '@mui/material';

import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useTranslatedText from 'src/hooks/useTranslatedText';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';

import { useCurrency } from 'src/providers/CurrencyProvider';

import TextMaxLine from 'src/components/text-max-line';

// ----------------------------------------------------------------------

export default function MyAccountOrderProductPdf({ row, onView, index }) {
  const {
    quantity,
    name,
    product_unit_price,
    product_price_discount,
    product_gross_amount,
    product_tax_amount,
    product_total_amount,
  } = row;

  const { currency } = useCurrency();
  const translatedProductName = useTranslatedText(name);
  const rtl = useLayoutStyle();

  // const translateCurrencyText = useTranslatedText(currency?.title);

  const currencyConvertedUnitPrice = useCurrencyConversion(product_unit_price);
  const currencyConvertedTotalOfferDiscount = useCurrencyConversion(product_price_discount);
  const currencyConvertedTotalGrossPrice = useCurrencyConversion(product_gross_amount);
  const currencyConvertedProductItemPrice = useCurrencyConversion(product_total_amount);
  const currencyConvertedTotalProductTaxAmount = useCurrencyConversion(product_tax_amount);

  return (
    <TableBody>
      <TableRow>
        <TableCell
          className={rtl && 'rtl-left'}
          sx={{
            width: 15,
            borderBottom: '1px solid #E2E2E2 !important',
          }}
        >
          {index + 1}
        </TableCell>
        <TableCell sx={{ color: '#1C252E', borderBottom: '1px solid #E2E2E2 !important' }}>
          <Stack>
            <TextMaxLine
              line={2}
              className={rtl && 'rtl-left'}
              sx={{ fontWeight: 'fontWeightSemiBold', fontSize: '11px' }}
            >
              {translatedProductName}
            </TextMaxLine>
          </Stack>
        </TableCell>
        <TableCell sx={{ color: '#1C252E', borderBottom: '1px solid #E2E2E2 !important' }}>
          <Typography
            sx={{
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {quantity}
          </Typography>
        </TableCell>
        <TableCell sx={{ color: '#1C252E', borderBottom: '1px solid #E2E2E2 !important' }}>
          <Typography
            sx={{
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {product_unit_price ? (
              <Box display="inline-flex" gap={0.5}>
                <span>{currency?.title?.english}</span>
                <span>{currencyConvertedUnitPrice}</span>
              </Box>
            ) : (
              '--'
            )}
          </Typography>
        </TableCell>
        <TableCell sx={{ borderBottom: '1px solid #E2E2E2 !important' }}>
          <Typography
            sx={{
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {product_price_discount ? (
              <Box display="inline-flex" gap={0.5}>
                <span>{currency?.title?.english}</span>
                <span>{currencyConvertedTotalOfferDiscount}</span>
              </Box>
            ) : (
              '--'
            )}
          </Typography>
        </TableCell>
        <TableCell
          sx={{ color: '#1C252E', width: 100, borderBottom: '1px solid #E2E2E2 !important' }}
        >
          <Typography
            sx={{
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {product_gross_amount ? (
              <Box display="inline-flex" gap={0.5}>
                <span>{currency?.title?.english}</span>
                <span>{currencyConvertedTotalGrossPrice}</span>
              </Box>
            ) : (
              '--'
            )}
          </Typography>
        </TableCell>
        {/* <TableCell sx={{ color: '#1C252E', width: 100 }}>00.00 </TableCell> */}
        <TableCell sx={{ color: '#1C252E', borderBottom: '1px solid #E2E2E2 !important' }}>
          <Typography
            sx={{
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {product_tax_amount ? (
              <Box display="inline-flex" gap={0.5}>
                <span>{currency?.title?.english}</span>
                <span>{currencyConvertedTotalProductTaxAmount}</span>
              </Box>
            ) : (
              '--'
            )}
          </Typography>
        </TableCell>
        <TableCell sx={{ color: '#1C252E', borderBottom: '1px solid #E2E2E2 !important' }}>
          <Typography
            sx={{
              fontSize: '13px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {product_total_amount ? (
              <Box display="inline-flex" gap={0.5}>
                <span>{currency?.title?.english}</span>
                <span>{currencyConvertedProductItemPrice}</span>
              </Box>
            ) : (
              '--'
            )}
          </Typography>
        </TableCell>
      </TableRow>
    </TableBody>
  );
}

MyAccountOrderProductPdf.propTypes = {
  row: PropTypes.object,
  onView: PropTypes.func,
  index: PropTypes.number,
};
