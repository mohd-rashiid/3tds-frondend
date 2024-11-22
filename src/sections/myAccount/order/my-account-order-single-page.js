'use client';

import dynamic from 'next/dynamic';
import React, { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';

import { Box, Stack } from '@mui/system';
import ReplyIcon from '@mui/icons-material/Reply';
import CancelIcon from '@mui/icons-material/Cancel';
import CircleIcon from '@mui/icons-material/Circle';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import {
  Step,
  Grid,
  Card,
  Stepper,
  StepLabel,
  Accordion,
  Typography,
  StepConnector,
  AccordionSummary,
  AccordionDetails,
} from '@mui/material';

import { paths } from 'src/routes/paths';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import { useValidateCache } from 'src/hooks/useValidateCache';

import { fDate } from 'src/utils/format-time';

import { fetchOrderSingleView } from 'src/server/slice/cartOrderSlice';
import { getOrderSingleViewState } from 'src/server/selectors/selector';

const AddressCard = dynamic(() => import('../address/address-card'), { ssr: false });
const MyAccountOrderItems = dynamic(() => import('./my-account-order-Items'), { ssr: false });

const OspLink = dynamic(() => import('src/components/link/osp-link'), { ssr: false });

// ----------------------------------------------------------------------

export default function MyAccountOrderSinglePage() {
  const { isMobile } = useScreenWidth();
  const getText = useLocalizedText();
  const rtl = useLayoutStyle();
  const params = useParams();
  const dispatch = useDispatch();
  const orderId = params?.id;

  const { orderSingleView: serverOrderSingleView } = useSelector(getOrderSingleViewState);
  const cache = useSelector((state) => state.order.cache);
  const cachedOrderView = cache[orderId];
  const isCacheValid = useValidateCache(cachedOrderView?.cachedTime);

  const orderSingleView =
    cachedOrderView?.uid && isCacheValid ? cachedOrderView : serverOrderSingleView;

  useEffect(() => {
    if (orderId && !cachedOrderView?.uid && !isCacheValid) {
      dispatch(fetchOrderSingleView({ orderId }));
    }
  }, [dispatch, orderId, cachedOrderView, isCacheValid]);

  const steps = [
    { label: 'PENDING', date: '2024-09-20', title: getText('pending') },
    { label: 'PROCESSING', date: '2024-09-21', title: getText('processing') },
    { label: 'PICKUP_SCHEDULED', date: '2024-09-22', title: getText('pickup_scheduled') },
    { label: 'CANCELLED', date: '2024-09-23', title: getText('cancelled') },
    { label: 'SHIPPED', date: '2024-09-23', title: getText('shipped') },
    { label: 'DELIVERED', date: '2024-09-23', title: getText('delivered') },
    { label: 'RETURNED', date: '2024-09-23', title: getText('returned') },
  ];

  const currentStatus = orderSingleView?.order_status;

  const getStatusIndex = () => {
    switch (currentStatus) {
      case 'PENDING':
        return 0;
      case 'PROCESSING':
        return 1;
      case 'PICKUP_SCHEDULED':
        return 2;
      case 'CANCELLED':
        return 3;
      case 'SHIPPED':
        return 4;
      case 'DELIVERED':
        return 5;
      case 'RETURNED':
        return 6;
      default:
        return 0;
    }
  };

  const getIcon = (index) => {
    if (index < getStatusIndex()) {
      return <CheckCircleIcon color="primary" />;
    }
    if (index === getStatusIndex()) {
      // return <LocalShippingIcon color="secondary" />;
      return <CheckCircleIcon color="primary" />;
    }
    return <CircleIcon color="disabled" />;
  };

  const getIconMobile = (index) => {
    const statusIndex = getStatusIndex();
    if (index < statusIndex) {
      return <CheckCircleIcon color="primary" />;
    }
    if (index === statusIndex) {
      return <CheckCircleIcon color="primary" />;
    }
    return <CircleIcon color="disabled" />;
  };

  // const handleToggle = () => {
  //   setExpanded(!expanded);
  // };

  const activeStep = getStatusIndex();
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
  const billingAddress = orderSingleView?.shipping_address || {};

  return (
    <>
      {/* {openReviewPopup && (
        <ReviewDialog
          isUpdate={openReviewId}
          setOpenReviewId={setOpenReviewId}
          setOpen={setOpenReviewPopup}
          open={openReviewPopup}
          orderId={orderSingleViewDetails?.uid}
          product={orderSingleViewDetails?.order_items[0]?.product?.uid}
        />
      )} */}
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
        <Typography variant="h6" my={2}>
          {getText('order_details')}
        </Typography>
        {isMobile ? (
          <Card elevation={3} sx={{ borderRadius: 2, overflow: 'hidden', width: '100%' }}>
            <Accordion
              disableGutters
              elevation={0}
              sx={{
                '&:before': {
                  display: 'none',
                },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon />}
                sx={{
                  '& .MuiAccordionSummary-content': {
                    margin: 0,
                  },
                }}
              >
                <Stack gap={1} py={1}>
                  <Typography component="span" variant="body2">
                    {getText('order_id')}:
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {orderSingleView?.order_id}
                    </Typography>
                  </Typography>
                  <Typography component="span" variant="body2">
                    {getText('order_date')} :
                    <Typography ml={1} component="span" variant="body2" display="inline">
                      {fDate(orderSingleView?.order_initiated_at)}
                    </Typography>
                  </Typography>
                </Stack>
              </AccordionSummary>
              <AccordionDetails>
                <Stack gap={3}>
                  <Stack gap={1}>
                    <Typography component="span" variant="body2">
                      {getText('invoice_date')}:
                      <Typography ml={1} component="span" variant="body2" display="inline">
                        {fDate(orderSingleView?.createdAt)}
                      </Typography>
                    </Typography>
                    <Typography component="span" variant="body2">
                      {getText('payment_type')}:
                      <Typography ml={1} component="span" variant="body2" display="inline">
                        {orderSingleView?.payment_type || '--'}{' '}
                      </Typography>
                    </Typography>
                    {orderSingleView?.payment_transaction_id && (
                      <Typography component="span" variant="body2">
                        {getText('transaction_id')}:
                        <Typography ml={1} component="span" variant="body2" display="inline">
                          {orderSingleView?.payment_transaction_id || '--'}{' '}
                        </Typography>
                      </Typography>
                    )}
                  </Stack>
                </Stack>
              </AccordionDetails>
            </Accordion>
          </Card>
        ) : (
          <Stack direction="row" gap={3}>
            <Stack gap={1}>
              <Typography component="span" variant="body2">
                {getText('order_id')}:
                <Typography ml={1} component="span" variant="body2" display="inline">
                  {orderSingleView?.order_id}
                </Typography>
              </Typography>

              <Typography component="span" variant="body2">
                {getText('order_status')}:
                <Typography ml={1} component="span" variant="body2" display="inline">
                  {orderSingleView?.order_status || '--'}{' '}
                </Typography>
              </Typography>
              <Typography component="span" variant="body2">
                {getText('order_date')} :
                <Typography ml={1} component="span" variant="body2" display="inline">
                  {fDate(orderSingleView?.order_initiated_at)}
                </Typography>
              </Typography>
            </Stack>
            <Stack gap={1}>
              <Typography component="span" variant="body2">
                {getText('invoice_date')}:
                <Typography ml={1} component="span" variant="body2" display="inline">
                  {fDate(orderSingleView?.createdAt)}
                </Typography>
              </Typography>
              <Typography component="span" variant="body2">
                {getText('payment_type')}:
                <Typography ml={1} component="span" variant="body2" display="inline">
                  {orderSingleView?.payment_type || '--'}{' '}
                </Typography>
              </Typography>
              {orderSingleView?.payment_transaction_id && (
                <Typography component="span" variant="body2">
                  {getText('transaction_id')}:
                  <Typography ml={1} component="span" variant="body2" display="inline">
                    {orderSingleView?.payment_transaction_id || '--'}{' '}
                  </Typography>
                </Typography>
              )}
            </Stack>
          </Stack>
        )}

        <Grid
          container
          spacing={2}
          width="100%"
          my={isMobile ? 1 : 2}
          justifyContent="space-between"
        >
          {/* <Grid item xs={6} md={3}>
          <Stack
            border="1px solid #e9e9e9"
            borderRadius="10px"
            p={0.5}
            display="flex"
            flexDirection="row"
            alignItems="center"
            spacing={1}
            height="100%"
            px={1}
            width="100%"
          >
            <Stack>
              <StarIcon sx={{ color: 'yellow', fontSize: '17px', ml: 1 }} />
            </Stack>
            <Stack>
              {isMobile ? (
                <Typography onClick={handleButtonClick} variant="body2">
                  {' '}
                  {getText('rate_product')}
                </Typography>
              ) : (
                <Typography onClick={handleButtonClick} variant="body2">
                  {getText('rate_and_review_product')}
                </Typography>
              )}
            </Stack>
          </Stack>
        </Grid> */}
          {/* <Grid item xs={6} md={3}>
            <Stack
              border="1px solid #e9e9e9"
              borderRadius="10px"
              p={0.5}
              alignItems="center"
              spacing={1}
              display="flex"
              direction="row"
              height="100%"
              px={1}
              width="100%"
            >
              <Stack item>
                <DescriptionIcon sx={{ fontSize: '17px', ml: 1 }} />
              </Stack>
              <Stack item>
                <Typography variant="body2">{getText('download_invoice')}</Typography>
              </Stack>
            </Stack>
          </Grid> */}
          <Grid item xs={6} md={3}>
            <Stack
              border="1px solid #e9e9e9"
              borderRadius="10px"
              p={0.5}
              alignItems="center"
              spacing={1}
              display="flex"
              direction="row"
              height="100%"
              px={1}
              width="100%"
            >
              <Stack>
                <ReplyIcon sx={{ fontSize: '17px', color: '#F24043', ml: 1 }} />
              </Stack>
              <Stack>
                <Typography variant="body2">{getText('return_product')}</Typography>
              </Stack>
            </Stack>
          </Grid>
          <Grid item xs={6} md={3}>
            <Stack
              border="1px solid #e9e9e9"
              borderRadius="10px"
              p={0.5}
              display="flex"
              direction="row"
              alignItems="center"
              spacing={1}
              px={1}
              width="100%"
              height="100%"
            >
              <Stack>
                <CancelIcon sx={{ fontSize: '17px', ml: 1 }} />
              </Stack>
              <Stack>
                <Typography variant="body2">{getText('cancel_product')}</Typography>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
        <Stack p={isMobile ? 1 : 0}>
          {!isMobile && (
            <Typography variant="subtitle1" my={2}>
              {getText('shipping_details')}
            </Typography>
          )}
          <Typography component="span" variant="subtitle2" my={2}>
            {getText('shipping_method')}:
            <Typography ml={1} component="span" variant="body2" display="inline">
              {deliveryType}
            </Typography>
          </Typography>
        </Stack>

        {isMobile ? (
          <Box sx={{ width: '100%', position: 'relative', mb: 2 }}>
            <Box
              sx={{
                height: 'auto',
                overflow: 'hidden',
                transition: 'height 0.3s ease',
                width: '100%',
                padding: '8px',
              }}
            >
              <Stepper activeStep={activeStep} orientation="vertical">
                {steps.map((step, index) => (
                  <Step key={step.label}>
                    <StepLabel
                      StepIconComponent={() => getIconMobile(index)}
                      sx={{ textTransform: 'capitalize' }}
                    >
                      {step.title}
                    </StepLabel>
                  </Step>
                ))}
              </Stepper>
            </Box>

            {/* 
            <IconButton
              onClick={handleToggle}
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                zIndex: 1,
              }}
            >
              {expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            </IconButton> */}
          </Box>
        ) : (
          <Stepper
            alternativeLabel
            activeStep={getStatusIndex()}
            connector={<StepConnector />}
            sx={{ width: '100%', my: 5 }}
          >
            {steps.map((step, index) => (
              <Step key={step.label}>
                <StepLabel StepIconComponent={() => getIcon(index)} icon={getIcon(index)}>
                  <Stack alignItems="center">
                    <Typography variant="caption"> {step?.title}</Typography>
                  </Stack>
                </StepLabel>
              </Step>
            ))}
          </Stepper>
        )}

        <Stack direction={isMobile ? 'column' : 'row'} gap={3} p={isMobile ? 1 : 0} width="100%">
          <Stack flex={5} direction="row" alignItems="flex-start" gap={isMobile ? 5 : 1}>
            <Stack flex={isMobile ? 0 : 5}>
              <Typography component="span" variant="body2" sx={{ fontWeight: 500 }}>
                {getText('shipped_address')}:
              </Typography>
            </Stack>
            {shippingAddress && (
              <Stack flex={8} ml={1}>
                <AddressCard addressData={shippingAddress} />
              </Stack>
            )}
          </Stack>
          <Stack gap={isMobile ? 5 : 1} flex={5} direction="row" alignItems="flex-start">
            <Stack flex={isMobile ? 0 : 5}>
              <Typography component="span" variant="body2" sx={{ fontWeight: 500 }}>
                {getText('billing_address')}:
              </Typography>
            </Stack>
            <Stack flex={8}>
              {orderSingleView?.is_billing_same_as_shipping === true ? (
                <Stack flex={8} ml={1}>
                  <AddressCard addressData={shippingAddress} />
                </Stack>
              ) : (
                <Stack flex={8} ml={1}>
                  <AddressCard addressData={billingAddress} />
                </Stack>
              )}
            </Stack>
          </Stack>
        </Stack>

        <MyAccountOrderItems
          orderData={orderSingleView}
          orderItems={orderSingleView?.order_items}
          orderId={orderSingleView?.uid}
        />
      </Stack>
    </>
  );
}

MyAccountOrderSinglePage.propTypes = {
  // orderSingleViewDetails: PropTypes.object,
};
