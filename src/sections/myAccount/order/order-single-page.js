// eslint-disable-next-line import/no-extraneous-dependencies
import jsPDF from 'jspdf';
// eslint-disable-next-line import/no-extraneous-dependencies
import html2canvas from 'html2canvas';
import { useSnackbar } from 'notistack';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import React, { useRef, useState, useEffect } from 'react';

import { Stack } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
  Box,
  Grid,
  Chip,
  Paper,
  Tooltip,
  Divider,
  CardMedia,
  Typography,
  TableContainer,
  CircularProgress,
} from '@mui/material';

import { usePaths } from 'src/routes/paths';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';

import { fDate } from 'src/utils/format-time';

import { CloseIcon } from 'src/assets/icon/CloseIcon';
import { ReturnIcon } from 'src/assets/icon/ReturnIcon';
import { useCurrency } from 'src/providers/CurrencyProvider';
import downloadIcon from 'src/assets/images/order-download.png';
import { getOrderState, getOrderSingleViewState } from 'src/server/selectors/selector';
import { orderStatusUpdate, fetchOrderSingleView } from 'src/server/slice/cartOrderSlice';

import OspLink from 'src/components/link/osp-link';

import OrderTracking from './order-tracking';
import MyAccountOrderItems from './order-Items';
import AddressCard from '../address/address-card';
import SingleViewPDFDownload from './pdfDownload';
import OrderDetailsSkeleton from './order-details-skeleton';

// ----------------------------------------------------------------------

export default function OrderSinglePage() {
  const { enqueueSnackbar } = useSnackbar();
  const { isMobile } = useScreenWidth();
  const paths = usePaths();
  const [newLoading, setNewLoading] = useState(false);
  const ref = useRef(null);
  const getText = useLocalizedText();
  const rtl = useLayoutStyle();
  const params = useParams();
  const dispatch = useDispatch();
  const orderId = params?.id;
  const { currency } = useCurrency();

  const translateCurrencyText = useTranslatedText(currency?.title);

  const { orderSingleView: serverOrderSingleView } = useSelector(getOrderSingleViewState);
  const { orderStatusLoading, loading } = useSelector(getOrderState);

  const orderSingleView = serverOrderSingleView;
  const currencyConvertedCouponDiscount = useCurrencyConversion(
    orderSingleView?.total_coupon_discount
  );
  const currencyConvertedTotalDiscount = useCurrencyConversion(orderSingleView?.total_discount);
  const currencyConvertedTotalTaxAmount = useCurrencyConversion(
    orderSingleView?.total_products_tax_amount
  );
  const currencyConvertedSubTotal = useCurrencyConversion(orderSingleView?.total_products_amount);
  const currencyConvertedDeliveryCharge = useCurrencyConversion(
    orderSingleView?.total_shipping_price
  );
  const currencyConvertedCODCharge = useCurrencyConversion(orderSingleView?.cod_charge);
  const currencyConvertedGrossTotalPrice = useCurrencyConversion(
    orderSingleView?.gross_total_amount
  );
  const currencyConvertedPreorderAdvanceAmount = useCurrencyConversion(
    orderSingleView?.preorder_advance_amount
  );
  const currencyConvertedPreorderBalanceAmount = useCurrencyConversion(
    orderSingleView?.preorder_balance_amount
  );

  useEffect(() => {
    dispatch(fetchOrderSingleView({ orderId }));
  }, [dispatch, orderId]);

  const deliveryType = (() => {
    if (orderSingleView?.delivery_type === 'HOME_DELIVERY') {
      return 'Home Delivery';
    }
    if (orderSingleView?.delivery_type === 'STORE_PICKUP') {
      return 'Store Pickup';
    }
    return '--';
  })();

  const shippingAddress = orderSingleView?.shipping_address || {};
  const billingAddress = orderSingleView?.billing_address || {};
  const pickupAddress = orderSingleView?.billing_address || {};

  const currentStatus = orderSingleView?.order_status;

  const handleUpdateOrderStatus = (order_status) => {
    const credentials = {
      state: {
        order: orderSingleView?.uid,
        order_status,
      },
      customNotification: enqueueSnackbar,
    };
    dispatch(orderStatusUpdate(credentials));
  };

  const handleOrderStatus = () => {
    switch (orderSingleView?.order_status) {
      case 'CANCEL_INITIATED':
        return 'Cancel Initiated';

      case 'RETURN_INITIATED':
        return 'Return Initiated';

      default:
        return orderSingleView?.order_status;
    }
  };
  const handleDownloadPdf = async () => {
    setNewLoading(true);
    const element = ref?.current;
    if (!element) {
      console.error('Element not found');
      return;
    }

    const fixedWidth = 1155;
    const scaleValue = 2;

    element.style.width = `${fixedWidth}px`;
    const canvas = await html2canvas(element, {
      scale: scaleValue,
      useCORS: true,
    });
    const data = canvas.toDataURL('image/png');

    // eslint-disable-next-line new-cap
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProperties = pdf.getImageProperties(data);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProperties.height * pdfWidth) / imgProperties.width;

    const pageHeight = pdf.internal.pageSize.getHeight();
    let heightLeft = pdfHeight;
    let position = 0;

    pdf.addImage(data, 'PNG', 0, position, pdfWidth, pdfHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - pdfHeight;
      pdf.addPage();
      pdf.addImage(data, 'PNG', 0, position, pdfWidth, pdfHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${orderSingleView?.order_id}.pdf`);
    setNewLoading(false);
  };
  console.log('orderSingleView', orderSingleView);
  const translatePickupLocationTitle = useTranslatedText(
    orderSingleView?.pickup_location?.title || {}
  );

  return (
    <>
      <div style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
        <SingleViewPDFDownload data={orderSingleView} componentRef={ref} />
      </div>
      {loading ? (
        <OrderDetailsSkeleton />
      ) : (
        <>
          {/* <SingleViewPDFDownload data={orderSingleView} componentRef={ref} /> */}

          <Stack alignItems="start" justifyContent="space-between">
            <OspLink
              sx={{ '&:hover': { textDecoration: 'none' }, color: 'black' }}
              key={paths.private.my_account.root}
              href={paths.private.my_account.root}
            >
              <Stack direction={rtl ? 'column' : 'row'} alignItems="center" spacing={1}>
                {rtl ? <ArrowForwardIcon /> : <ArrowBackIcon />}
                <Typography variant="body2">{getText('back')}</Typography>
              </Stack>
            </OspLink>
            <Stack width="100%" direction="row" justifyContent="space-between">
              <Typography variant="subtitle1" my={2}>
                {getText('order_details')}
              </Typography>
              <Box display="flex" alignItems="center" className="download-invoice">
                <Tooltip title={getText('download_invoice')}>
                  <LoadingButton
                    size="small"
                    variant="outlined"
                    loading={newLoading}
                    color="success"
                    sx={{
                      color: 'rgba(17, 141, 87, 1)',
                      backgroundColor: 'white',
                    }}
                    startIcon={
                      <CardMedia
                        component="img"
                        src={downloadIcon}
                        sx={{
                          objectFit: 'contain',
                          height: 17,
                          width: 17,
                        }}
                      />
                    }
                    onClick={handleDownloadPdf}
                    // onClick={handleRoute}
                  >
                    {isMobile ? '' : getText('download_order')}
                  </LoadingButton>
                </Tooltip>
              </Box>
            </Stack>
            <Stack direction="row" justifyContent="space-between" width={isMobile ? '100%' : '50%'}>
              <Stack gap={1}>
                <Typography component="span" variant="body2">
                  {getText('order_id')}&nbsp;:
                  <Typography ml={1} component="span" variant="body2" display="inline">
                    {orderSingleView?.order_id}
                  </Typography>
                  {/* { orderSingleView?.order_type='partialy_paid'&&( */}
                  &nbsp;
                  {orderSingleView?.order_type === 'PREORDER' && (
                    <Chip
                      label={getText('pre_order')}
                      size="small"
                      style={{
                        backgroundColor: '#E6F4EA',
                        color: '#1E8E3E',
                        fontWeight: 500,
                        mr: 1,
                        borderRadius: '3px',
                        marginLeft: '8px',
                      }}
                    />
                  )}
                  {/* )} */}
                </Typography>

                <Typography component="span" variant="body2">
                  {isMobile ? getText('status') : getText('order_status')}&nbsp;:
                  <Typography
                    ml={1}
                    component="span"
                    sx={{
                      textTransform: 'capitalize',
                    }}
                    variant="body2"
                    display="inline"
                  >
                    {handleOrderStatus() || '--'}{' '}
                  </Typography>
                </Typography>
                <Typography component="span" variant="body2">
                  {getText('order_date')} :
                  <Typography ml={1} component="span" variant="body2" display="inline">
                    {fDate(orderSingleView?.order_initiated_at)}
                  </Typography>
                </Typography>
                {orderSingleView?.order_type === 'PREORDER' && (
                  <Typography component="span" variant="body2">
                    {getText('paid_date')}&nbsp;:
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {fDate(orderSingleView?.paid_at) || '--'}
                    </Typography>
                  </Typography>
                )}
              </Stack>
              <Stack gap={1}>
                <Typography component="span" variant="body2">
                  {getText('invoice_date')}&nbsp;:
                  <Typography ml={1} component="span" variant="body2" display="inline">
                    {fDate(orderSingleView?.createdAt)}
                  </Typography>
                </Typography>
                {/* <Typography component="span" variant="body2">
                  {getText('payment_type')}&nbsp;:
                  <Typography ml={1} component="span" variant="body2" display="inline">
                    {orderSingleView?.payment_type || '--'}{' '}
                  </Typography>

                </Typography> */}
                <Box display="flex" alignItems="center">
                  <Typography component="span" variant="body2">
                    {getText('payment_type')}:
                  </Typography>

                  <Typography ml={1} component="span" variant="body2" display="inline" mr={1}>
                    {orderSingleView?.payment_type || '--'}
                  </Typography>

                  {orderSingleView?.is_paid === true && (
                    <Chip
                      label="Paid"
                      size="small"
                      style={{
                        backgroundColor: '#E6F4EA',
                        color: '#1E8E3E',
                        fontWeight: 500,
                        mr: 1,
                        borderRadius: '3px',
                        marginLeft: '8px',
                      }}
                    />
                  )}
                  {orderSingleView?.order_type === 'PREORDER' &&
                    orderSingleView?.is_preorder_advance_paid === true &&
                    orderSingleView?.is_paid === false && (
                      <Chip
                        label="Partially Paid"
                        size="small"
                        style={{
                          backgroundColor: '#FCDEDF',
                          color: '#EB2127',
                          fontWeight: 500,
                          borderRadius: '3px',
                          marginLeft: '8px',
                        }}
                      />
                    )}
                </Box>
                {orderSingleView?.order_type === 'DIRECT' && orderSingleView?.paid_at && (
                  <Typography component="span" variant="body2">
                    {getText('paid_date')}&nbsp;:
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {fDate(orderSingleView?.paid_at) || '--'}
                    </Typography>
                  </Typography>
                )}
                {orderSingleView?.payment_transaction_id && (
                  <Typography component="span" variant="body2">
                    {getText('transaction_id')}&nbsp;:
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {orderSingleView?.payment_transaction_id || '--'}{' '}
                    </Typography>
                  </Typography>
                )}
                {orderSingleView?.preorder_balance_amount > 0 && (
                  <Typography component="span" variant="body2">
                    {getText('advance_amount')}&nbsp;:
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {translateCurrencyText} {currencyConvertedPreorderAdvanceAmount}
                    </Typography>
                  </Typography>
                )}{' '}
                {orderSingleView?.preorder_balance_amount > 0 && (
                  <Typography component="span" variant="body2">
                    {getText('balance_amount')}&nbsp;:
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {translateCurrencyText} {currencyConvertedPreorderBalanceAmount}
                    </Typography>
                  </Typography>
                )}
              </Stack>
            </Stack>
            <Grid container spacing={2} width="100%" my={2} justifyContent="start">
              {/* // Todo */}
              {/* <Grid item xs={6} md={3}>
          <Stack
            border="1px solid #e9e9e9"
            borderRadius="4px"
            alignItems="center"
            spacing={1.5}
            display="flex"
            direction="row"
            height="100%"
            sx={{
              padding: isMobile ? '12px' : '12px 20px',
              cursor: 'pointer',
            }}
            width="100%"
          >
            <DocIcon />
            <Typography variant="body2">{getText('download_invoice')}</Typography>
          </Stack>
        </Grid> */}
              {currentStatus === 'DELIVERED' && (
                <Grid item xs={6} md={3}>
                  <Stack
                    border="1px solid #e9e9e9"
                    borderRadius="4px"
                    alignItems="center"
                    spacing={1.5}
                    display="flex"
                    direction="row"
                    height="100%"
                    sx={{
                      padding: isMobile ? '12px' : '12px 20px',
                      cursor: 'pointer',
                    }}
                    width="100%"
                    onClick={() => handleUpdateOrderStatus('RETURN_INITIATED')}
                  >
                    {orderStatusLoading ? (
                      <CircularProgress color="inherit" size={20} />
                    ) : (
                      <ReturnIcon />
                    )}

                    <Typography variant="body2">{getText('return_product')}</Typography>
                  </Stack>
                </Grid>
              )}
              {currentStatus === 'PROCESSING' && (
                <Grid item xs={6} md={3}>
                  <Stack
                    border="1px solid #e9e9e9"
                    borderRadius="4px"
                    alignItems="center"
                    spacing={1.5}
                    display="flex"
                    direction="row"
                    height="100%"
                    sx={{
                      padding: isMobile ? '12px' : '12px 20px',
                      cursor: 'pointer',
                    }}
                    width="100%"
                    onClick={() => handleUpdateOrderStatus('CANCEL_INITIATED')}
                  >
                    {orderStatusLoading ? (
                      <CircularProgress color="inherit" size={20} />
                    ) : (
                      <CloseIcon />
                    )}
                    <Typography variant="body2">{getText('cancel_product')}</Typography>
                  </Stack>
                </Grid>
              )}
            </Grid>
            <Stack p={0} spacing={1}>
              <Typography variant="subtitle1" mt={2}>
                {getText('shipping_details')}
              </Typography>

              <Typography component="span" variant="body2">
                {getText('delivery_type')}&nbsp;:
                <Typography ml={1} component="span" variant="body2" display="inline">
                  {deliveryType}{' '}
                </Typography>
              </Typography>
              {orderSingleView?.cancel_initiated_at && (
                <Typography component="span" variant="body2">
                  {getText('cancel_initiated')}
                  &nbsp;:
                  <Typography ml={1} component="span" variant="body2" display="inline">
                    {fDate(orderSingleView?.cancel_initiated_at)}{' '}
                  </Typography>
                </Typography>
              )}
              {orderSingleView?.estimated_delivery_date &&
                currentStatus === 'PROCESSING' &&
                orderSingleView?.delivery_type === 'HOME_DELIVERY' &&
                orderSingleView?.order_type === 'DIRECT' && (
                  <Typography component="span" variant="body2" color="green">
                    {getText('estimated_delivery')} &nbsp;:
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {fDate(orderSingleView?.estimated_delivery_date)}{' '}
                    </Typography>
                  </Typography>
                )}
              {/* {orderSingleView?.estimated_delivery_date &&
                orderSingleView?.delivery_type === 'STORE_PICKUP' && (
                  <Typography component="span" variant="body2" color="green">
                    {getText('estimated_pickup')} &nbsp;:
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {fDate(orderSingleView?.estimated_delivery_date)}{' '}
                    </Typography>
                  </Typography>
                )} */}
            </Stack>
            <OrderTracking orderSingleView={orderSingleView} />
            <Stack
              direction={isMobile ? 'column' : 'row'}
              gap={6}
              p={0}
              mb={isMobile ? 3 : 0}
              // width="100%"
            >
              {orderSingleView?.delivery_type === 'STORE_PICKUP' ? (
                <Stack flex={5} direction="column" alignItems="flex-start" gap={1}>
                  <Stack sx={{ width: isMobile ? '70px' : 'auto' }}>
                    <Typography component="span" variant="body2" sx={{ fontWeight: 700 }}>
                      {getText('pickup_location')}&nbsp;:
                    </Typography>
                  </Stack>

                  {pickupAddress && (
                    <Stack flex={1}>
                      {translatePickupLocationTitle && (
                        <Typography variant="body2" component="span" pl={0.5}>
                          {translatePickupLocationTitle},
                        </Typography>
                      )}
                      {orderSingleView?.pickup_location?.address && (
                        <Typography variant="body2" component="span" pl={0.5}>
                          {orderSingleView?.pickup_location?.address}
                        </Typography>
                      )}
                    </Stack>
                  )}
                </Stack>
              ) : (
                <Stack flex={5} direction="column" alignItems="flex-start" gap={1}>
                  <Stack sx={{ width: isMobile ? '70px' : 'auto' }}>
                    <Typography component="span" variant="body2" sx={{ fontWeight: 700 }}>
                      {getText('shipped_address')}&nbsp;:
                    </Typography>
                  </Stack>

                  {shippingAddress && (
                    <Stack flex={1}>
                      <AddressCard addressData={shippingAddress} />
                    </Stack>
                  )}
                </Stack>
              )}

              {orderSingleView?.delivery_type === 'STORE_PICKUP' && (
                <Stack flex={5} direction="column" alignItems="flex-start" gap={1}>
                  <Stack sx={{ width: isMobile ? '70px' : 'auto' }}>
                    <Typography component="span" variant="body2" sx={{ fontWeight: 700 }}>
                      {getText('pickup_instructions')}&nbsp;:
                    </Typography>
                  </Stack>

                  <Stack>
                    <Typography component="span" fontSize="10px">
                      {getText('pickup_instructions_text')}
                    </Typography>
                  </Stack>
                </Stack>
              )}
              <Stack gap={1} flex={5} direction="column" alignItems="flex-start">
                <Stack sx={{ width: isMobile ? '70px' : 'auto' }}>
                  <Typography component="span" variant="body2" sx={{ fontWeight: 700 }}>
                    {getText('billing_address')}&nbsp;:
                  </Typography>
                </Stack>
                <Stack flex={8}>
                  {orderSingleView?.is_billing_same_as_shipping === true ? (
                    <Stack flex={8}>
                      <AddressCard addressData={shippingAddress} />
                    </Stack>
                  ) : (
                    <Stack flex={8}>
                      <AddressCard addressData={billingAddress} />
                    </Stack>
                  )}
                </Stack>
              </Stack>
            </Stack>
            <MyAccountOrderItems
              orderSingleView={orderSingleView}
              orderItems={orderSingleView?.order_items}
              orderId={orderSingleView?.uid}
            />
            <TableContainer
              component={Paper}
              sx={{
                overflow: 'unset',
                border: '1px solid #f4f3f3',
                minHeight: '200px',
                borderRadius: '12px',
                mt: 2,
                width: '100%',
                p: 2,
              }}
            >
              <Typography variant="h6" gutterBottom>
                {getText('summary')}
              </Typography>
              <Stack>
                {orderSingleView?.total_coupon_discount > 0 && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(34, 197, 94, 1)' }}>
                      <Box component="span" sx={{ color: 'rgba(34, 197, 94, 1)' }}>
                        {getText('coupon_discount')}
                      </Box>{' '}
                      {orderSingleView?.coupon_code && (
                        <Box component="span" sx={{ color: '#118cea' }}>
                          #{orderSingleView.coupon_code}
                        </Box>
                      )}
                    </Typography>
                    <Typography variant="body2" sx={{ py: 0, color: 'rgba(34, 197, 94, 1)' }}>
                      - {translateCurrencyText}
                      {currencyConvertedCouponDiscount}
                    </Typography>
                  </Stack>
                )}
                {currencyConvertedTotalDiscount > 0 && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ py: 0.5, color: 'rgba(34, 197, 94, 1)' }}>
                      {getText('total_discount')}
                    </Typography>
                    <Typography variant="body2" sx={{ py: 0, color: 'rgba(34, 197, 94, 1)' }}>
                      - {translateCurrencyText} {currencyConvertedTotalDiscount}
                    </Typography>
                  </Stack>
                )}
                {orderSingleView?.total_tax_amount && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ py: 0.5 }}>
                      {getText('total_tax_amount')}
                    </Typography>
                    <Typography variant="body2" sx={{ py: 0 }}>
                      {translateCurrencyText} {currencyConvertedTotalTaxAmount}
                    </Typography>
                  </Stack>
                )}
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ py: 0.5, fontWeight: 700 }}>
                    {getText('sub_total')}
                  </Typography>
                  <Typography variant="body2" sx={{ py: 0, fontWeight: 700 }}>
                    {translateCurrencyText}
                    {currencyConvertedSubTotal}
                  </Typography>
                </Stack>
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ py: 0.5 }}>
                    {getText('delivery_charge')}
                  </Typography>
                  <Typography variant="body2" sx={{ py: 0 }}>
                    {translateCurrencyText}
                    {currencyConvertedDeliveryCharge}
                  </Typography>
                </Stack>
                {orderSingleView?.cod_charge > 0 && (
                  <Stack direction="row" justifyContent="space-between">
                    <Typography variant="body2" sx={{ py: 0.5 }}>
                      {getText('cod_charge')}
                    </Typography>
                    <Typography variant="body2" sx={{ py: 0 }}>
                      {translateCurrencyText} {currencyConvertedCODCharge}
                    </Typography>
                  </Stack>
                )}
                <Divider sx={{ my: 1 }} />
                <Stack direction="row" justifyContent="space-between">
                  <Typography variant="body2" sx={{ py: 0.5, fontWeight: 700 }}>
                    {getText('gross_total')}
                  </Typography>
                  <Typography variant="body2" sx={{ py: 0, fontWeight: 700 }}>
                    {translateCurrencyText}
                    {currencyConvertedGrossTotalPrice}
                  </Typography>
                </Stack>
              </Stack>
            </TableContainer>{' '}
          </Stack>
        </>
      )}
    </>
  );
}

OrderSinglePage.propTypes = {
  // orderSingleViewDetails: PropTypes.object,
};
