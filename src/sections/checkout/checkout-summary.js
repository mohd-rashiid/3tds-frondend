import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { Fragment, useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import Stack from '@mui/material/Stack';
import Divider from '@mui/material/Divider';
import CardHeader from '@mui/material/CardHeader';
import Typography from '@mui/material/Typography';
import CardContent from '@mui/material/CardContent';
import CancelIcon from '@mui/icons-material/Cancel';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import {
  Chip,
  Button,
  Tooltip,
  Accordion,
  TextField,
  InputAdornment,
  AccordionDetails,
  AccordionSummary,
  CircularProgress,
} from '@mui/material';

import { usePaths } from 'src/routes/paths';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import { useGetToken } from 'src/hooks/useHandleSessions';
import useTranslatedText from 'src/hooks/useTranslatedText';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';

import Coin from 'src/assets/images/Coin.png';
import { TOKEN_PREFIX } from 'src/server/http';
import loyaltyImg from 'src/assets/images/loyalty.png';
import { useCurrency } from 'src/providers/CurrencyProvider';
import { getCartState, getOrderState } from 'src/server/selectors/selector';
import {
  resetCoupon,
  resetLoyalty,
  validateCoupon,
  redeemLoyaltyOrder,
  fetchLoyaltyLevelCheck,
} from 'src/server/slice/cartOrderSlice';

import Image from 'src/components/image';
import Scrollbar from 'src/components/scrollbar';
import OspLink from 'src/components/link/osp-link';

import CheckoutProductList from './checkout-item-card';

// ----------------------------------------------------------------------

export default function CheckoutSummary({ notShowShipping }) {
  const { currency } = useCurrency();
  const getText = useLocalizedText();
  const paths = usePaths();
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();

  const { token } = useGetToken(TOKEN_PREFIX);

  const { isMobile } = useScreenWidth();

  const { cart } = useSelector(getCartState);

  const {
    couponLoading,
    bulkLoading,
    localState,
    isValidCoupon,
    resetCouponData,
    loyaltyLevelDetails,
    loyaltyLoading,

    loyaltyIneligibleMessage,
    // eslint-disable-next-line no-unused-vars
    loyaltyLevel,
  } = useSelector(getOrderState);
  // console.log(cart, 'cart>>>>>>>>');
  // console.log(loyaltyLevelDetails, 'loyaltyLevelDetails>>>>');
  // console.log(loyaltyLevel, 'loyaltyLevel redeem>>>>');

  useEffect(() => {
    dispatch(fetchLoyaltyLevelCheck());
  }, [dispatch]);

  const {
    total_offer_discount,
    total_products_amount,
    total_coupon_discount,
    gross_total_amount,
    coupon_code,
    // shipping_price,
    // shipping_discount,
    // tax_summary,
    // tax_value,
    // total_discount,
    // total_offer_discount,
    cod_charge,
    redeemed_loyalty_points,
    total_shipping_price,
    total_shipping_discount,
  } = cart;

  console.log('total_shipping_discount>>>>>>>', cart);

  const checkoutItemList = cart?.cart_items;

  // console.log(checkoutItemList)

  // const modifiedCartItem = checkoutItemList?.map((i) => ({
  //   price: i.product?.price,
  //   quantity: i.quantity,
  //   product_price_discount: i.product_price_discount,
  // }));

  // const totalPriceWithoutOffer = modifiedCartItem?.reduce(
  //   (accumulator, item) => accumulator + item.price * item.quantity,
  //   0
  // );

  // const totalOfferDiscount = modifiedCartItem?.reduce(
  //   (accumulator, item) => accumulator + item.product_price_discount * item.quantity,
  //   0
  // );

  // const priceWithoutOffer = checkoutItemList?.map((i) => i.product?.price);
  // const totalPriceWithoutOffer = priceWithoutOffer?.reduce(
  //   (accumulator, currentValue) => accumulator + currentValue,
  //   0
  // );

  // const currencyConvertedTotalPriceWithoutOffer = useCurrencyConversion(totalPriceWithoutOffer);
  // const currencyConvertedTotalOfferDiscount = useCurrencyConversion(totalOfferDiscount);
  // const currencyConvertedTotalCouponDiscount = useCurrencyConversion(total_coupon_discount);
  // const currencyConvertedCodCharge = useCurrencyConversion(cod_charge);
  // const currencyConvertedTotalPrice = useCurrencyConversion(total_price);
  // const currencyConvertedTotalShippingPrice = useCurrencyConversion(
  //   total_shipping_price || total_shipping_discount
  // );
  // const currencyConvertedTotalShippingDiscount = useCurrencyConversion(total_shipping_discount);
  const currencyConvertedTotalPriceWithoutOffer = useCurrencyConversion(total_products_amount);
  const currencyConvertedTotalOfferDiscount = useCurrencyConversion(total_offer_discount);
  const currencyConvertedTotalCouponDiscount = useCurrencyConversion(total_coupon_discount);
  const currencyConvertedCodCharge = useCurrencyConversion(cod_charge);
  const currencyConvertedTotalPrice = useCurrencyConversion(gross_total_amount);
  const currencyConvertedTotalShippingPrice = useCurrencyConversion(total_shipping_price);
  const currencyConvertedTotalShippingDiscount = useCurrencyConversion(total_shipping_discount);
  const currencyConvertedLoyaltyPoints = useCurrencyConversion(redeemed_loyalty_points);

  const [discountCode, setDiscountCode] = useState('');

  const onApplyDiscount = () => {
    const credentials = {
      state: {
        code: discountCode,
      },
      customNotification: enqueueSnackbar,
      dispatch,
      setDiscountCode,
    };
    dispatch(validateCoupon(credentials));
  };
  const HandleResetLoyalty = () => {
    const credentials = {
      customNotification: enqueueSnackbar,
      dispatch,
    };
    dispatch(resetLoyalty(credentials));
  };
  const redeemLoyalty = () => {
    const credentials = {
      customNotification: enqueueSnackbar,
      dispatch,
    };
    dispatch(redeemLoyaltyOrder(credentials));
  };
  const handleDelete = () => {
    const credentials = {
      customNotification: enqueueSnackbar,
      setDiscountCode,
      dispatch,
    };
    dispatch(resetCoupon(credentials));
  };
  const isPreorderProduct = checkoutItemList?.[0]?.is_preorder_product;

  const renderSummeryInfo = (
    <>
      <Stack direction="row" justifyContent="space-between">
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {getText('price')} ({checkoutItemList?.length} item)
        </Typography>
        <Typography variant="subtitle2">
          {' '}
          <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
          {currencyConvertedTotalPriceWithoutOffer}
        </Typography>
      </Stack>

      {currencyConvertedTotalOfferDiscount > 0 && (
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {getText('offer_discount')}
          </Typography>
          <Typography variant="subtitle2" sx={{ color: 'green' }}>
            - <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
            {currencyConvertedTotalOfferDiscount}
          </Typography>
        </Stack>
      )}

      {coupon_code ? (
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {getText('coupon_discount')} &nbsp;
            <Typography variant="caption" sx={{ fontStyle: 'italic' }}>
              ({coupon_code})
            </Typography>
          </Typography>
          <Typography variant="subtitle2" color="green">
            - <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
            {currencyConvertedTotalCouponDiscount}
          </Typography>
        </Stack>
      ) : (
        ''
      )}

      {/* <Stack direction="row" justifyContent="space-between">
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {getText('total_discount')}
        </Typography>
        <Typography variant="subtitle2" color="green">
          {' '}
          {total_discount ? (
            <>
              -   <span className="currency-symbol-cart">{currency?.symbol}</span> {' '}
               {total_discount}
            </>
          ) : (
            '-'
          )}
        </Typography>
      </Stack> */}
      {/* localState?.delivery_type !== 'STORE_PICKUP' && */}

      {localState?.payment_type === 'COD' && (
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {getText('cod_charge')}
          </Typography>
          <Typography variant="subtitle2">
            <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
            {currencyConvertedCodCharge}
          </Typography>
        </Stack>
      )}

      {currencyConvertedTotalShippingPrice > 0 ? (
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {getText('shipping_fee')}
          </Typography>
          <Typography variant="subtitle2">
            <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
            {currencyConvertedTotalShippingPrice}
          </Typography>
        </Stack>
      ) : (
        <>
          {' '}
          {currencyConvertedTotalShippingDiscount > 0 && (
            <Stack direction="row" justifyContent="space-between">
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {getText('shipping_fee')}
              </Typography>
              <Typography variant="subtitle2">
                <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
                {currencyConvertedTotalShippingDiscount}
              </Typography>
            </Stack>
          )}
        </>
      )}

      {currencyConvertedTotalShippingDiscount > 0 && (
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {getText('shipping_discount')}
          </Typography>
          <Typography variant="subtitle2" color="green">
            - <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
            {currencyConvertedTotalShippingDiscount}
          </Typography>
        </Stack>
      )}
      {cod_charge ? (
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {getText('cod_charge')}{' '}
            <Tooltip title="This can be adjusted in the payment section">
              <span style={{ cursor: 'pointer' }}>*</span>
            </Tooltip>
          </Typography>
          <Typography variant="subtitle2">
            <span className="currency-symbol-cart">{currency?.symbol}</span> {cod_charge}
          </Typography>
        </Stack>
      ) : (
        ''
      )}
      {/* {redeemed_loyalty_points > 0 ? (
        <Stack direction="row" justifyContent="space-between">
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {getText('points_redeemed')}{' '}
          </Typography>
          <Typography variant="subtitle2" color="#30AE4A">
            -   <span className="currency-symbol-cart">{currency?.symbol}</span> {' '}
             {currencyConvertedLoyaltyPoints}
          </Typography>
        </Stack>
      ) : (
        ''
      )} */}
      {!isMobile && <Divider sx={{ borderStyle: 'dashed', mb: 1.5, mt: 1 }} />}
      {total_coupon_discount ? (
        <>
          {isMobile && <Divider sx={{ borderStyle: 'dashed' }} />}

          <Stack direction="row" justifyContent="space-between" mb={!isMobile && 2}>
            <Typography
              variant="body2"
              sx={{
                color: 'text.secondary',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
              }}
            >
              {getText('coupon_discount')}&nbsp;
              {/* <Typography variant="caption" sx={{ fontStyle: 'italic' }}>
                    (#{coupon_code})
                  </Typography> */}
              {/* <Label variant="soft" color="success">
                    {coupon_code}
                  </Label> */}
              <Chip
                label={coupon_code}
                variant="filled"
                color="success"
                size="small"
                onDelete={handleDelete}
                deleteIcon={
                  <Tooltip title="Remove coupon">
                    <CancelIcon />
                  </Tooltip>
                }
              />
            </Typography>
            <Typography variant="subtitle2" sx={{ color: 'green' }}>
              {total_coupon_discount ? (
                <>
                  - <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
                  {currencyConvertedTotalCouponDiscount}
                </>
              ) : (
                '-'
              )}
            </Typography>
          </Stack>
        </>
      ) : (
        ''
      )}
    </>
  );
  const renderCouponForm = (
    <>
      {token && (
        <>
          <TextField
            sx={{
              mt: 0.5,
              '& input': {
                fontSize: isMobile ? '16px' : '14px',
              },
            }}
            fullWidth
            placeholder={getText('discount_codes_/_gifts')}
            value={discountCode}
            onChange={(e) => setDiscountCode(e.target.value)}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <Button
                    onClick={onApplyDiscount}
                    sx={{ mr: -0.5, color: '#00a76f' }}
                    disabled={!discountCode}
                  >
                    {couponLoading ? <CircularProgress size={24} /> : getText('apply')}
                  </Button>
                </InputAdornment>
              ),
            }}
          />
          {!resetCouponData?.uid && isValidCoupon?.uid && (
            <Typography
              variant="caption"
              sx={{ display: 'flex', alignItems: 'center', mt: 2, color: '#00a76f' }}
            >
              <CheckCircleOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} />
              {getText('coupon_applied')}
            </Typography>
          )}
          {!resetCouponData?.uid && isValidCoupon === 'Invalid Coupon!' ? (
            <Typography
              variant="caption"
              color="error"
              sx={{ display: 'flex', alignItems: 'center', mt: 2 }}
            >
              <ErrorOutlineIcon sx={{ fontSize: 16, mr: 0.5 }} />
              {getText('invalid_coupon')}
            </Typography>
          ) : (
            ''
          )}
        </>
      )}
    </>
  );
  const translatedText = useTranslatedText();
  // product?.images[0]?.alt_text ? product?.images[0]?.alt_text : {}
  // const transformedImage = useImageTransformation(
  //   product?.images[0]?.url, 'w_500');
  const translatedTitle = useTranslatedText(loyaltyLevelDetails?.loyaltyLevel?.title);

  const renderLoyaltyLevelForm = (
    <>
      {token && (
        <Card
          variant="outlined"
          sx={{ mt: 2, p: 2, display: 'flex', flexDirection: 'column', gap: 1, boxShadow: 'unset' }}
        >
          <Stack direction="row" justifyContent="space-between">
            <Stack gap={1} direction="row" alignItems="center">
              <Stack alignItems="center">
                <Image
                  alt={translatedText || 'loyalty'}
                  src={loyaltyImg}
                  sx={{}}
                  imageStyle={{
                    width: '20px',
                    height: '20px',
                  }}
                />
              </Stack>
              <Typography mt={0.5} variant="caption">
                {/* Bronze Level */}
                {translatedTitle}
              </Typography>
            </Stack>
            <OspLink href={paths.legal.termsAndConditions}>
              <Typography
                color="info"
                variant="caption"
                fontSize={12}
                sx={{ textDecoration: 'underline', cursor: 'pointer' }}
              >
                {getText('terms')}
              </Typography>{' '}
            </OspLink>
          </Stack>

          <Typography variant="subtitle2">
            {getText('save_more_with_ALMISTQA_store')} <br /> {getText('loyalty_points')}
          </Typography>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Stack direction="row" gap={1} alignContent="center">
              <Typography variant="caption">{getText('your_current_balance')}</Typography>
              <Stack alignItems="center">
                <Image
                  alt={translatedText || 'coin'}
                  src={Coin}
                  sx={{ mt: -0.5 }}
                  imageStyle={{
                    width: '20px',
                    height: '20px',
                  }}
                />
              </Stack>
              <Typography variant="caption" color="#00A722">
                {loyaltyLevelDetails?.loyalty_point_balance
                  ? loyaltyLevelDetails?.loyalty_point_balance.toFixed(3)
                  : '0'}
              </Typography>
            </Stack>
            {redeemed_loyalty_points > 0 ? (
              <Button
                size="small"
                onClick={HandleResetLoyalty}
                variant="contained"
                sx={{
                  backgroundColor: '#FFE5E5',
                  boxShadow: 'unset',
                  color: '#FF0909',
                  '&:hover': {
                    backgroundColor: '#FFE5E5',
                    color: '#FF0909',
                    boxShadow: 'unset',
                  },
                }}
                width="73px"
                height="36px"
              >
                {loyaltyLoading ? <CircularProgress size={24} /> : getText('remove')}
              </Button>
            ) : (
              <Tooltip title={loyaltyLevelDetails?.is_eligible_to_redeem ? '' : ''}>
                <Button
                  size="small"
                  onClick={redeemLoyalty}
                  disabled={!loyaltyLevelDetails?.is_eligible_to_redeem}
                  variant="contained"
                  sx={{
                    backgroundColor: '#E5FFF6',
                    boxShadow: 'unset',
                    color: '#00A76F',
                    '&:hover': {
                      backgroundColor: '#E5FFF6',
                      color: '#00A76F',
                      boxShadow: 'unset',
                    },
                  }}
                  width="73px"
                  height="36px"
                >
                  {loyaltyLoading ? <CircularProgress size={24} /> : getText('redeem')}
                </Button>
              </Tooltip>
            )}
          </Stack>
          {!loyaltyLevelDetails?.is_eligible_to_redeem && (
            <Typography fontSize="10px" color="red">
              {/* {getText('not_eligible_text')} */}
              {loyaltyIneligibleMessage}
            </Typography>
          )}
          {redeemed_loyalty_points > 0 && (
            <Typography variant="caption">
              {getText('you_saved')}{' '}
              <Typography variant="caption" component="span" color="#00A76F">
                <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
                {currencyConvertedLoyaltyPoints}
              </Typography>{' '}
              {getText('on_this_Order')} !
            </Typography>
          )}
        </Card>
      )}
    </>
  );
  const renderWebCheckoutItem = (
    <>
      <Card sx={{ mb: 3 }}>
        <CardHeader
          sx={{
            color: 'text.secondary',
          }}
          title={
            <Box display="flex" justifyContent="space-between" alignItems="center">
              <span>
                {`${getText('order_summery')} (${checkoutItemList?.length || 0} ${getText(
                  'items'
                )})`}
              </span>
              {isPreorderProduct && (
                <Typography variant="body2" color="blue">
                  {getText('preorder')}
                </Typography>
              )}{' '}
            </Box>
          }
        />
        {/* {isPreorderProduct && <Chip label="Preorder" color="info" size="small" />} */}

        <CardContent sx={{ pt: 2 }}>
          <Card
            sx={{
              mb: 3,
              p: 0,
              pt: 1,
              boxShadow: 'none',
              border: '1px solid #E5E5E580',
              borderRadius: '14px',
            }}
          >
            {bulkLoading && (
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
                mb={3}
              >
                <Image
                  alt="ALMISTQA-loading"
                  src="https://res.cloudinary.com/osperb/image/upload/v1727350655/Buildex/shopping-cart_15576198_yrhjj6.gif"
                  sx={{
                    maxWidth: '100px',
                    aspectRatio: 1 / 1,
                  }}
                />
                <Typography variant="caption">{getText('local_cart_syncing_to_server')}</Typography>
              </Box>
            )}

            {checkoutItemList?.length <= 0 && (
              <Stack
                sx={{ padding: 2, pb: 3 }}
                direction="row"
                spacing={1}
                justifyContent="space-between"
                alignItems="center"
                flexWrap="wrap"
              >
                <Typography variant="subtitle2">
                  {' '}
                  {getText('cart_is_Empty_add_some_product')}
                </Typography>
                <OspLink href={paths.public.products}>
                  <Button size="small" variant="contained" color="success">
                    {getText('shop_now')}
                  </Button>
                </OspLink>
              </Stack>
            )}

            <Scrollbar sx={{ maxHeight: 300, height: '100%', overflowX: 'hidden' }}>
              {checkoutItemList?.map((item, key) => (
                <Fragment key={key}>
                  <CheckoutProductList key={key} cartItem={item} />
                  {key + 1 !== checkoutItemList?.length && <Divider sx={{ my: 1 }} />}
                </Fragment>
              ))}
            </Scrollbar>
          </Card>
          <Stack spacing={1}>{renderSummeryInfo}</Stack>
          {/* <Divider sx={{ borderStyle: 'dashed',my:1.5 }} /> */}
          {renderCouponForm}
          {loyaltyLevelDetails?.is_eligible_to_redeem || loyaltyLevelDetails?.loyaltyLevel?.uid
            ? renderLoyaltyLevelForm
            : ''}

          <Stack spacing={2} mt={2}>
            <Divider sx={{ borderStyle: 'double' }} />

            <Stack direction="row" justifyContent="space-between">
              <Typography variant="subtitle1">{getText('Total')} </Typography>
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="subtitle1" sx={{ color: 'default.main' }}>
                  <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
                  {currencyConvertedTotalPrice}
                </Typography>
                <Typography variant="caption" sx={{ fontStyle: 'italic' }}>
                  ({getText('Inclusive_of_VAT')})
                </Typography>
              </Box>
            </Stack>
          </Stack>
        </CardContent>
      </Card>
      {/* {cart?.order_data?.next_order_loyalty_points > 0 && (
        <Box
          sx={{
            mt: -5,
            pt: 4,
            pb: 2,
            px: 2,
            mb: 2,
            backgroundColor: '#F7FAFF',
            borderRadius: '12px',
            border: '1px solid #F0F0F0',
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          <Typography variant="caption" sx={{ mr: 0.5 }}>
            {getText('you_will_earn')}
          </Typography>

          <Box sx={{ display: 'flex', alignItems: 'center', mx: 0.5 }}>
            <Box component="img" src={Coin} alt="coin" sx={{ width: 20, height: 20, mr: 0.5 }} />
            <Typography variant="body2" sx={{ color: 'green' }}>
              {cart?.order_data?.next_order_loyalty_points != null
                ? cart.order_data.next_order_loyalty_points.toFixed(3)
                : '0.000'}{' '}
              {getText('points')}
            </Typography>
          </Box>

          <Typography variant="caption" sx={{ ml: 0.5 }}>
            {getText('on_this_order_capo')}
          </Typography>
        </Box>
      )} */}
    </>
  );

  const renderMobileCheckout = (
    <>
      <Box sx={{ mb: 2.5, mx: '0px' }}>{renderCouponForm}</Box>
      <Box mb={2.5}>
        {/* {renderLoyaltyLevelForm} */}
        {loyaltyLevelDetails?.is_eligible_to_redeem || loyaltyLevelDetails?.loyaltyLevel?.uid
          ? renderLoyaltyLevelForm
          : ''}
      </Box>
      {isPreorderProduct && (
        <Stack px={2} py={0.5} justifyContent="flex-end" alignItems="end">
          <Typography variant="body2" color="blue">
            {getText('preorder')}
          </Typography>
        </Stack>
      )}
      <Accordion
        defaultExpanded
        sx={{
          m: 0,
          boxShadow: 'none',
          border: '1px solid #f2f2f2',
          borderRadius: '6px',
          mb: 1,
        }}
        className="mobile-checkout-accordion"
      >
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          aria-controls="panel3-content"
          id="panel3-header"
          sx={{
            alignItems: 'center',
          }}
        >
          <Stack direction="row" width="100%" alignItems="center" justifyContent="space-between">
            <Box sx={{ textAlign: 'left' }}>
              <Typography variant="h6">{getText('Total')} </Typography>
              <Typography variant="caption" sx={{ fontStyle: 'italic' }}>
                ({getText('Inclusive_of_VAT')})
              </Typography>
            </Box>
            <Typography variant="h6" sx={{ color: 'default.main' }}>
              <span className="currency-symbol-cart">{currency?.symbol}</span>{' '}
              {currencyConvertedTotalPrice}
            </Typography>
          </Stack>
        </AccordionSummary>

        <AccordionDetails sx={{ p: 0 }}>
          <Stack p={2} spacing={2}>
            {renderSummeryInfo}
          </Stack>
          {/* {cart?.order_data?.next_order_loyalty_points > 0 && (
            <Stack>
              <Box
                sx={{
                  py: 2,
                  px: 1,
                  backgroundColor: '#F7FAFF',
                  borderBottomRightRadius: '8px',
                  borderBottomLeftRadius: '8px',
                  border: '1px solid #F0F0F0',
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                }}
              >
                <Typography variant="caption" sx={{ mr: 0.5 }}>
                  {getText('you_will_earn')}
                </Typography>

                <Box sx={{ display: 'flex', alignItems: 'center', mx: 0.5 }}>
                  <Box
                    component="img"
                    src={Coin}
                    alt="coin"
                    sx={{ width: 20, height: 20, mr: 0.5 }}
                  />
                  <Typography variant="body2" sx={{ color: 'green' }}>
                    {cart?.order_data?.next_order_loyalty_points != null
                      ? cart.order_data.next_order_loyalty_points.toFixed(3)
                      : '0.000'}
                    {getText('points')}
                  </Typography>
                </Box>

                <Typography variant="caption" sx={{ ml: 0.5 }}>
                  {getText('on_this_order_capo')}
                </Typography>
              </Box>
            </Stack>
          )} */}
        </AccordionDetails>
      </Accordion>
    </>
  );

  return <>{isMobile ? renderMobileCheckout : renderWebCheckoutItem}</>;
}

CheckoutSummary.propTypes = {
  notShowShipping: PropTypes.bool,
};
