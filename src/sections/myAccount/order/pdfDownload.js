import React from 'react';

/* eslint-disable react-hooks/rules-of-hooks */
// eslint-disable-next-line import/no-extraneous-dependencies
import moment from 'moment';
// import { React } from 'react';
import PropTypes from 'prop-types';

import {
  Box,
  Stack,
  Table,
  Divider,
  TableRow,
  TableCell,
  TableHead,
  CardMedia,
  Typography,
} from '@mui/material';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';

import logo from 'src/assets/images/invoice -logo.png';
import { table } from 'src/theme/overrides/components/table';
import { useCurrency } from 'src/providers/CurrencyProvider';

import MyAccountOrderProductPdf from './my-account-order-pdf';

function SingleViewPDFDownload({ data, componentRef }) {
  // console.log(data);
  const getText = useLocalizedText();
  const { currency } = useCurrency();
  const rtl = useLayoutStyle();

  // const translateCurrencyText = useTranslatedText(currency?.title);

  const handleOrderStatus = () => {
    switch (data?.order_status) {
      case 'PENDING':
        return {
          color: 'warning',
          label: 'Pending',
        };
      case 'PROCESSING':
        return {
          color: 'primary',
          label: 'Processing',
        };
      case 'PICKUP_SCHEDULED':
        return {
          color: 'info',
          label: 'Pickup Scheduled',
        };
      case 'SHIPPED':
        return {
          color: 'info',
          label: 'Shipped',
        };
      case 'DELIVERED':
        return {
          color: 'info',
          label: 'Delivered',
        };
      case 'CANCELLED':
        return {
          color: 'error',
          label: 'Cancelled',
        };
      case 'CANCEL_INITIATED':
        return {
          color: 'error',
          label: 'Cancel Initiated',
        };
      case 'RETURNED':
        return {
          color: 'error',
          label: 'Returned',
        };
      case 'RETURN_INITIATED':
        return {
          color: 'error',
          label: 'Return Initiated',
        };
      default:
        return {
          color: 'default',
          label: '',
        };
    }
  };
  const currencyConvertedTotalDiscount = useCurrencyConversion(data?.total_discount);
  const currencyConvertedTotalProductsTaxAmount = useCurrencyConversion(
    data?.total_products_tax_amount
  );
  const currencyConvertedTotalProductAmount = useCurrencyConversion(data?.total_products_amount);
  const currencyConvertedTotalShippingPrice = useCurrencyConversion(data?.total_shipping_price);
  const currencyConvertedShippingPriceTaxAmount = useCurrencyConversion(
    data?.shipping_price_tax_amount
  );
  const currencyConvertedTotalProductTaxAmount = useCurrencyConversion(data?.gross_total_amount);

  return (
    // <Container
    //   sx={{
    //     minWidth: '595px',
    //   }}
    // >
    <Stack ref={componentRef} px={10}>
      <Stack direction="row" alignItems="center" justifyContent="center" py={5}>
        <CardMedia
          component="img"
          src={logo}
          sx={{
            height: '100px',
            width: 'auto',
            objectFit: 'contain',
          }}
        />
      </Stack>
      <Divider color="#d3d3d3" />
      <Stack py={2} direction="row" alignItems="center" justifyContent="center">
        <Typography
          variant="h3"
          color="black"
          lineHeight={2}
          sx={{
            fontFamily: 'KoHo, sans-serif',
          }}
        >
          {/* {getText('order_summary_capital')} */}
          ORDER SUMMARY
        </Typography>
      </Stack>
      <Divider color="#E2E2E2" />
      <Stack direction={rtl ? 'row-reverse' : 'row'} alignItems="flex-start" spacing={4} py={3}>
        <Box className={rtl && 'arabic-pdf-default'} sx={{ flex: 1, p: 2 }}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '25px' }}>
            {rtl ? ': Sold By' : 'Sold By :'}
          </Typography>
          <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
            Bulldex Stores
            {/* {getText('buildex_stores')}  */}
          </Typography>
          <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
            PO Box : 1869, PC 112, Muscat,
            {/* {getText('po_box_:_1869,_pc_112,_muscat')} */}
          </Typography>
          <Typography variant="body2" color="#000000">
            Sultanate of Oman
            {/* {getText('Sultanate_of_oman')}  */}
          </Typography>
        </Box>
        <Divider
          orientation="vertical"
          flexItem
          sx={{
            margin: '0 16px',
            border: '1.5px dashed rgba(151, 151, 151, 1)',
          }}
        />
        <Box sx={{ flex: 1, p: 2 }} className={rtl && 'arabic-pdf-default'}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '25px' }}>
            {/* {getText('billing_address')} : */}
            {rtl ? ': Billing Address' : 'Billing Address :'}
          </Typography>
          {data?.is_billing_same_as_shipping === true ? (
            <>
              <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
                {data?.shipping_address?.name}
              </Typography>
              <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
                {[
                  data?.shipping_address?.district?.title?.english,
                  data?.shipping_address?.state?.title?.english,
                ]
                  .filter(Boolean)
                  .join(', ')}
              </Typography>
              <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
                {data?.shipping_address?.address}
              </Typography>
              <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
                {[data?.shipping_address?.address_line_1, data?.shipping_address?.address_line_2]
                  .filter(Boolean)
                  .join(', ')}
              </Typography>

              <Typography variant="body2" color="#000000">
                {data?.shipping_address?.phone &&
                  `Phone: ${
                    data?.shipping_address?.country_code
                      ? `${data?.shipping_address?.country_code} `
                      : ''
                  }${data?.shipping_address?.phone}`}
              </Typography>
            </>
          ) : (
            <>
              <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
                {data?.billing_address?.name}
              </Typography>
              <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
                {data?.billing_address?.address},
              </Typography>
              <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
                {[
                  data?.billing_address?.country?.title?.english,
                  data?.billing_address?.state?.title?.english,
                  data?.billing_address?.district?.title?.english,
                ]
                  .filter(Boolean)
                  .join(', ')}
              </Typography>
              <Typography variant="body2" color="#000000">
                {getText('phone')} :{/* Phone:  */}+{data?.billing_address?.country_code}{' '}
                {data?.billing_address?.phone}{' '}
              </Typography>
            </>
          )}
        </Box>
        <Divider
          orientation="vertical"
          flexItem
          sx={{
            border: '1.5px dashed rgba(151, 151, 151, 1)',
            margin: '0 16px',
          }}
        />
        <Box sx={{ flex: 1, p: 2 }} className={rtl && 'arabic-pdf-default'}>
          <Typography variant="h5" sx={{ fontWeight: 'bold', marginBottom: '25px' }}>
            {/* {getText('shipping_address')} : */}
            {rtl ? ': Shipping Address' : 'Shipping Address :'}
          </Typography>
          <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
            {data?.shipping_address?.name}
          </Typography>
          <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
            {[
              data?.shipping_address?.district?.title?.english,
              data?.shipping_address?.state?.title?.english,
            ]
              .filter(Boolean)
              .join(', ')}
          </Typography>
          <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
            {data?.shipping_address?.address}
          </Typography>

          <Typography variant="body2" color="#000000" sx={{ marginBottom: '4px' }}>
            {[data?.shipping_address?.address_line_1, data?.shipping_address?.address_line_2]
              .filter(Boolean)
              .join(', ')}
          </Typography>
          <Typography variant="body2" color="#000000">
            {data?.shipping_address?.phone &&
              `Phone: ${
                data?.shipping_address?.country_code
                  ? `${data?.shipping_address?.country_code} `
                  : ''
              }${data?.shipping_address?.phone}`}
          </Typography>
        </Box>
      </Stack>
      <Stack>
        <Divider color="#E2E2E2" />
      </Stack>
      <Stack className={rtl && 'arabic-pdf-default'}>
        <Typography py={3} variant="h5">
          {/* {getText('order_details_capital')} : */}
          {rtl ? ': ORDER DETAILS' : 'ORDER DETAILS :'}
        </Typography>
        <Stack
          direction={rtl ? 'row-reverse' : 'row'}
          alignItems="start"
          justifyContent="space-between"
        >
          <Box>
            <Stack>
              <Typography variant="body2" color="text.secondary">
                ORDER NO
                {/* {getText('order_no_capital')}  */}
              </Typography>
              <Typography variant="body2" color="text.primary">
                {data?.order_id}
              </Typography>
            </Stack>
            <Stack pt={3}>
              <Typography variant="body2" color="text.secondary">
                PAYMENT METHOD
                {/* {getText('payment_method_capital')}  */}
              </Typography>
              <Typography variant="body2" color="text.primary">
                {data?.payment_type}
              </Typography>
            </Stack>
          </Box>
          <Box>
            <Stack>
              <Typography variant="body2" color="text.secondary" textAlign="center">
                ORDER DATE
                {/* {getText('order_date_capital')}  */}
              </Typography>
              <Typography variant="body2" color="text.primary" textAlign="center">
                {moment(data?.createdAt).format('DD/MM/YYYY')}
              </Typography>
            </Stack>
            <Stack pt={3}>
              <Typography variant="body2" color="text.secondary" textAlign="center">
                PAYMENT STATUS
                {/* {getText('payment_status_capital')}  */}
              </Typography>
              <Typography variant="body2" color="text.primary" textAlign="center">
                {handleOrderStatus()?.label}
              </Typography>
            </Stack>
          </Box>

          <Box>
            <Stack>
              <Typography variant="body2" color="text.secondary">
                DELIVERY TYPE
                {/* {getText('delivery_type_capital')}  */}
              </Typography>
              <Typography variant="body2" color="text.primary">
                {data?.delivery_type === 'HOME_DELIVERY' ? 'Home Delivery' : 'Pickup'}
              </Typography>
            </Stack>
          </Box>
        </Stack>
      </Stack>
      <Stack pt={4} className="order-invoice-table">
        <Table size={table.dense ? 'small' : 'medium'} style={{ direction: 'ltr' }}>
          <TableHead
            className="invoice-pdf-table-head"
            style={{
              backgroundColor: 'transparent',
              borderTop: '1px solid #E2E2E2',
              borderBottom: '1px solid #E2E2E2',
            }}
          >
            <TableRow className="invoice-pdf-table-cell">
              <TableCell className="invoice-pdf-table-head" color="rgba(0, 0, 0, 1)">
                {/* {getText('s_no')} */}
                S.NO.
              </TableCell>
              <TableCell
                className={rtl ? 'rtl-left invoice-pdf-table-head' : 'invoice-pdf-table-head'}
                sx={{ minWidth: 150 }}
              >
                PRODUCT NAME
                {/* {getText('product_name_capital')} */}
              </TableCell>
              <TableCell className="invoice-pdf-table-head">
                {/* {getText('qty_capital')} */}
                QTY
              </TableCell>
              <TableCell className="invoice-pdf-table-head" align="center" sx={{ minWidth: 120 }}>
                UNIT PRICE
                {/* {getText('unit_price_capital')} */}
              </TableCell>
              <TableCell className="invoice-pdf-table-head">
                {/* {getText('discount_capital')} */}
                DISCOUNT
              </TableCell>
              <TableCell className="invoice-pdf-table-head" align="center">
                GROSS AMOUNT
                {/* {getText('gross_amount_capital')} */}
              </TableCell>
              <TableCell
                className="invoice-pdf-table-head"
                align="center"

                // sx={{ minWidth: 100 }}
              >
                TAX AMOUNT
                {/* {getText('tax_amount_capital')} */}
              </TableCell>
              <TableCell className="invoice-pdf-table-head" align="center">
                TOTAL AMOUNT
                {/* {getText('total_amount_capital')} */}
              </TableCell>
            </TableRow>
          </TableHead>
          {/* <TableBody>
            {data?.order_items?.map((item, key) => {
              const currencyConvertedUnitPrice = useCurrencyConversion(item?.product_unit_price);
              const currencyConvertedTotalOfferDiscount = useCurrencyConversion(
                data?.product_price_discount
              );
              const currencyConvertedTotalGrossPrice = useCurrencyConversion(
                data?.product_gross_amount
              );
              const currencyConvertedProductItemPrice = useCurrencyConversion(
                data?.product_total_amount
              );
              const currencyConvertedTotalProductTaxAmount = useCurrencyConversion(
                data?.product_tax_amount
              );

              return (
                <TableRow
                  key={key}
                  sx={{
                    borderBottom: '1px solid #E2E2E2',
                  }}
                >
                  <TableCell
                    sx={{
                      width: 15,
                    }}
                  >
                    {key + 1}
                  </TableCell>
                  <TableCell>
                    <TextMaxLine line={2} sx={{ maxWidth: 200, minWidth: 200, textAlign: 'start' }}>
                      <Typography
                        sx={{ fontSize: '14px', fontWeight: '400', color: 'rgba(0, 0, 0, 1)' }}
                      >
                        {item?.product?.name?.english}
                      </Typography>
                    </TextMaxLine>
                  </TableCell>
                  <TableCell align="center">
                    {' '}
                    <Typography
                      sx={{ fontSize: '14px', fontWeight: '400', color: 'rgba(0, 0, 0, 1)' }}
                    >
                      {item?.quantity || '--'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      sx={{ fontSize: '14px', fontWeight: '400', color: 'rgba(0, 0, 0, 1)' }}
                    >
                      {item?.product_unit_price
                        ? `${translateCurrencyText} ${currencyConvertedUnitPrice}`
                        : '--'}
                    </Typography>
                  </TableCell>

                  <TableCell align="center">
                    <Typography
                      sx={{ fontSize: '14px', fontWeight: '400', color: 'rgba(0, 0, 0, 1)' }}
                    >
                      {item?.product_price_discount
                        ? `OMR ${item.product_price_discount.toFixed(3)}`
                        : '--'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      sx={{ fontSize: '14px', fontWeight: '400', color: 'rgba(0, 0, 0, 1)' }}
                    >
                      {item?.product_item_price
                        ? `OMR ${item.product_item_price?.toFixed(3)}`
                        : '--'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      sx={{ fontSize: '14px', fontWeight: '400', color: 'rgba(0, 0, 0, 1)' }}
                    >
                      {item?.product_tax_amount
                        ? `OMR ${item.product_tax_amount?.toFixed(3)}`
                        : '--'}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Typography
                      sx={{ fontSize: '14px', fontWeight: '400', color: 'rgba(0, 0, 0, 1)' }}
                    >
                      {item?.product_item_price
                        ? `OMR ${item.total_amount || item?.product_item_price?.toFixed(3)}`
                        : '--'}
                    </Typography>
                  </TableCell>
                  <Divider
                    sx={{
                      width: '100%',
                      border: '2px',
                    }}
                    color="#E2E2E2"
                  />
                </TableRow>
              );
            })}
          </TableBody> */}
          {/* {data?.order_items?.map((row, key) => (
            console.log(key)
            <MyAccountOrderProductPdf key={key} row={row}  />
          ))} */}

          {data?.order_items?.map((row, key) => (
            <React.Fragment key={key}>
              <MyAccountOrderProductPdf index={key} row={row} />
            </React.Fragment>
          ))}
        </Table>
      </Stack>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent={rtl ? 'flex-start' : 'flex-end'}
        sx={{ width: '100%' }}
        pt={3}
      >
        <Stack
          direction={rtl ? 'row-reverse' : 'row'}
          justifyContent="space-between"
          spacing={10}
          width="fit-content"
        >
          {/* Left Column - Labels */}
          <Stack spacing={1} sx={{ textAlign: rtl ? 'left' : 'right' }}>
            <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(0, 0, 0, 1)' }}>
              TOTAL DISCOUNT
              {/* {getText('total_discount_capital')} */}
            </Typography>
            <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(0, 0, 0, 1)' }}>
              TOTAL TAX AMOUNT
              {/* {getText('total_tax_amount_capital')} */}
            </Typography>
            <Typography
              variant="body2"
              sx={{ py: 0.5, fontWeight: 'bold', color: 'rgba(0, 0, 0, 1)' }}
            >
              SUB TOTAL
              {/* {getText('sub_total_capital')} */}
            </Typography>
            <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(0, 0, 0, 1)' }}>
              DELIVERY CHARGE
              {/* {getText('delivery_charge_capital')} */}
            </Typography>
            <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(0, 0, 0, 1)' }}>
              DELIVERY CHARGE TAX
              {/* {getText('delivery_charge_tax_capital')} */}
            </Typography>
            <Typography
              variant="h4"
              sx={{ py: 0.5, fontWeight: 'bold', color: 'rgba(0, 0, 0, 1)' }}
            >
              NET AMOUNT
              {/* {getText('net_amount_capital')} */}
            </Typography>
          </Stack>

          {/* Right Column - Values */}
          <Stack spacing={1} sx={{ textAlign: rtl ? 'left' : 'right' }}>
            <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(0, 0, 0, 1)' }}>
              {/* {data?.total_discount ? `OMR ${data.total_discount}` : '--'} */}
              {data?.total_discount ? (
                <Box display="inline-flex" className={rtl && 'arabic-pdf-default-text'} gap={0.5}>
                  {/* <span>{translateCurrencyText}</span> */}
                  <span>{currency?.title?.english}</span>

                  <span>{currencyConvertedTotalDiscount}</span>
                </Box>
              ) : (
                '--'
              )}
            </Typography>
            <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(0, 0, 0, 1)' }}>
              {data?.total_products_tax_amount ? (
                <Box display="inline-flex" className={rtl && 'arabic-pdf-default-text'} gap={0.5}>
                  <span>{currency?.title?.english}</span>
                  <span>{currencyConvertedTotalProductsTaxAmount}</span>
                </Box>
              ) : (
                '--'
              )}
              {/* {data?.total_products_tax_amount ? `OMR ${data.total_products_tax_amount}` : '--'} */}
            </Typography>
            <Typography
              variant="body2"
              sx={{ py: 0.5, fontWeight: 'bold', color: 'rgba(0, 0, 0, 1)' }}
            >
              {data?.total_products_amount ? (
                <Box display="inline-flex" className={rtl && 'arabic-pdf-default-text'} gap={0.5}>
                  <span>{currency?.title?.english}</span>
                  <span>{currencyConvertedTotalProductAmount}</span>
                </Box>
              ) : (
                '--'
              )}
              {/* {data?.total_products_amount ? `OMR ${data.total_products_amount.toFixed(3)}` : '--'} */}
            </Typography>
            <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(0, 0, 0, 1)' }}>
              {data?.total_shipping_price ? (
                <Box display="inline-flex" className={rtl && 'arabic-pdf-default-text'} gap={0.5}>
                  <span>{currency?.title?.english}</span>
                  <span>{currencyConvertedTotalShippingPrice}</span>
                </Box>
              ) : (
                '--'
              )}
              {/* {data?.total_shipping_price ? `OMR ${data.total_shipping_price}` : '--'} */}
            </Typography>
            <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(0, 0, 0, 1)' }}>
              {data?.shipping_price_tax_amount ? (
                <Box display="inline-flex" className={rtl && 'arabic-pdf-default-text'} gap={0.5}>
                  <span>{currency?.title?.english}</span>
                  <span>{currencyConvertedShippingPriceTaxAmount}</span>
                </Box>
              ) : (
                '--'
              )}
              {/* {data?.shipping_price_tax_amount ? `OMR ${data.shipping_price_tax_amount}` : '--'} */}
            </Typography>
            <Typography
              variant="h4"
              sx={{ py: 0.5, fontWeight: 'bold', color: 'rgba(0, 0, 0, 1)' }}
            >
              {data?.total_price ? (
                <Box className={rtl && 'arabic-pdf-default-text'} display="inline-flex" gap={0.5}>
                  <span>{currency?.title?.english}</span>
                  <span>{currencyConvertedTotalProductTaxAmount}</span>
                </Box>
              ) : (
                '--'
              )}
              {/* {data?.total_price ? `OMR ${data.total_price.toFixed(3)}` : '--'} */}
            </Typography>
          </Stack>
        </Stack>
      </Stack>
      <Stack mt={1}>
        <Divider color="#E2E2E2" />
      </Stack>
    </Stack>
    // </Container>
  );
}

export default SingleViewPDFDownload;

SingleViewPDFDownload.propTypes = {
  data: PropTypes.object,
  componentRef: PropTypes.any,
};
