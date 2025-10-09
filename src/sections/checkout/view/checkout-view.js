import * as Yup from 'yup';
import { useSnackbar } from 'notistack';
import { useNavigate } from 'react-router';
import { yupResolver } from '@hookform/resolvers/yup';
import { useForm, Controller } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useMemo, useState, Fragment, useEffect } from 'react';

import { Box, Stack } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Unstable_Grid2';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import AddRoundedIcon from '@mui/icons-material/AddRounded';
import DeleteRoundedIcon from '@mui/icons-material/DeleteRounded';
import BorderColorRoundedIcon from '@mui/icons-material/BorderColorRounded';
import {
  Card,
  Radio,
  Button,
  Divider,
  Checkbox,
  TextField,
  Typography,
  RadioGroup,
  FormControl,
  Autocomplete,
  LinearProgress,
  FormControlLabel,
  CircularProgress,
} from '@mui/material';

import { usePaths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import useTranslatedText from 'src/hooks/useTranslatedText';
import useCurrencyConversion from 'src/hooks/useCurrencyConversion';

import { colors } from 'src/utils/colors';
import Storage from 'src/utils/localStorage';

import { defaultPaymentMethod } from 'src/server/http';
import { useCurrency } from 'src/providers/CurrencyProvider';
import { removeAddress, fetchAllAddress, createNewAddress } from 'src/server/slice/userSlice';
import { getCartState, getProfileState, getSettingsState } from 'src/server/selectors/selector';
import {
  updateOrder,
  createCODOrder,
  createOnlineOrder,
  handleOrderLocalData,
} from 'src/server/slice/cartOrderSlice';
import {
  fetchStates,
  fetchCountry,
  fetchDistrict,
  fetchSettings,
  // fetchPickupLocation,
} from 'src/server/slice/settingsSlice';

import Iconify from 'src/components/iconify';
import OspLink from 'src/components/link/osp-link';
import { useSettingsContext } from 'src/components/settings';
import { ConfirmDialog } from 'src/components/custom-dialog';
import RHFPhoneField from 'src/components/hook-form/rhf-phone-input-new';
import FormProvider, { RHFTextField, RHFRadioGroup } from 'src/components/hook-form';

import { AddressItem } from '../address';
import CheckoutSteps from '../checkout-steps';
import CheckoutSummary from '../checkout-summary';
import AddressForm from '../address/address-new-form';
import AddressAlertDialog from '../address/address-confirmation';

// ----------------------------------------------------------------------

// const NewAddressSchema = Yup.object().shape({
//   shipping_address: Yup.object().shape({
//     name: Yup.string(),
//     first_name: Yup.string(),
//     middle_name: Yup.string(),
//     last_name: Yup.string(),
//     email: Yup.string().email(),
//     phone: Yup.string().required('Phone number required'),
//     country_code: Yup.string(),
//     address: Yup.string(),
//     address_line_1: Yup.string(),
//     address_line_2: Yup.string(),
//     street: Yup.string(),
//     landmark: Yup.string(),
//     area: Yup.string(),
//     city: Yup.string(),
//     pincode: Yup.string(),
//     whatsapp_number: Yup.string(),
//     tag: Yup.string(),
//     tax_id: Yup.string(),
//     country: Yup.object()
//       .shape({
//         label: Yup.string(),
//         value: Yup.string(),
//       })
//       .required('Select a country'),
//   }),
//   payment: Yup.object().shape({
//     delivery_type: Yup.string(),
//     method: Yup.string(),
//   }),
// });

const defaultFormData = {
  shipping_address: {
    name: '',
    phone: '',
    first_name: '',
    middle_name: '',
    last_name: '',
    email: '',
    country_code: '',
    address: '',
    address_line_1: '',
    address_line_2: '',
    street: '',
    landmark: '',
    area: '',
    city: '',
    district: {
      label: '',
      value: '',
    },
    state: {
      label: '',
      value: '',
    },
    country: {
      label: '',
      value: '',
    },
    pincode: '',
    whatsapp_number: '',
    tag: 'HOME',
    tax_id: '',
  },
  payment: {
    delivery_type: 'HOME_DELIVERY',
    method: defaultPaymentMethod,
    is_billing_same_as_shipping: true,
  },
};

export default function CheckoutView() {
  const router = useRouter();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();
  const getText = useLocalizedText();
  const settings = useSettingsContext();
  const paths = usePaths();

  const { screenWidth, isMobile } = useScreenWidth();
  const { states, country, district, basicSettings, loading } = useSelector(getSettingsState);
  const { pickupLocations, shippingSettings, paymentSettings } = useSelector(getSettingsState);
  const { createAddressLoading, address, addressDetail, createdNewAddress } =
    useSelector(getProfileState);

  // const { localState } = useSelector(getOrderState);
  const isGuest = Storage.get('is_guest');

  const { currency } = useCurrency();
  const { cart } = useSelector(getCartState);
  const currencyConvertedTotalPrice = useCurrencyConversion(cart?.gross_total_amount);
  const cartItems = cart?.cart_items || [];
  const cartEmpty = !cartItems?.length;
  // console.log('cartItems>>>',cartItems)
  // console.log('cartEmpty>>>>>>>',cartEmpty)
  const isButtonDisabled = cartEmpty;
  const addressConfirmation = useBoolean();
  const confirmRemoveAddress = useBoolean();
  const addressForm = useBoolean();

  const allAddress = address?.userShippingAddresses;
  const [currentSelectedAddress, setCurrentSelectedAddress] = useState(null);
  const [selectedAddressId, setSelectedAddressId] = useState('');

  const [setPickupSearchText] = useState('');
  const [selectedPickup, setSelectedPickup] = useState('');
  const [billingAddress, setBillingAddress] = useState({});
  const SelectedPickupTitle = useTranslatedText(selectedPickup?.title);

  const handleRemoveAddressPopup = (addressId) => {
    confirmRemoveAddress?.onTrue();
    setSelectedAddressId(addressId);
  };

  const handleDeleteAddressConfirmClick = () => {
    const credentials = {
      addressId: selectedAddressId,
      onClosePopup: confirmRemoveAddress?.onFalse,
      enqueueSnackbar,
    };
    dispatch(removeAddress(credentials));
  };

  const handleEditAddress = (addressId) => {
    addressForm.onTrue();
    setSelectedAddressId(addressId);
  };

  const handleCloseAddressForm = () => {
    addressForm.onFalse();
    setSelectedAddressId('');
  };

  // const deliveryOption = isGuest
  //   ? shippingSettings?.shipping?.guest_delivery_option
  //   : shippingSettings?.shipping?.user_delivery_option;

  const paymentOption = isGuest
    ? paymentSettings?.payment?.guest_payment_option
    : paymentSettings?.payment?.user_payment_option;

  const shippingInputs = shippingSettings?.shipping?.shipping_inputs;

  // schema setup start
  // Function to generate dynamic schema
  const generateSchema = () => {
    const addressSchemaFields = {
      name: Yup.string(),
      first_name: Yup.string(),
      middle_name: Yup.string(),
      last_name: Yup.string(),
      email: Yup.string().email(),
      phone: Yup.string(),
      country_code: Yup.string(),
      address: Yup.string(),
      address_line_1: Yup.string(),
      address_line_2: Yup.string(),
      street: Yup.string(),
      landmark: Yup.string(),
      area: Yup.string(),
      city: Yup.string(),
      pincode: Yup.string(),
      whatsapp_number: Yup.string(),
      tag: Yup.string(),
      tax_id: Yup.string(),
      country: Yup.object().shape({
        label: Yup.string(),
        value: Yup.string(),
      }),
    };

    // Loop through shippingInputs and add `.required()` where needed
    if (!currentSelectedAddress && shippingInputs?.length > 0) {
      shippingInputs?.forEach(({ field, is_required }) => {
        const key = field.toLowerCase();
        if (addressSchemaFields[key] && is_required) {
          addressSchemaFields[key] = addressSchemaFields[key].required(`${field} is required`);
        }
      });
    }

    return Yup.object().shape({
      shipping_address: Yup.object().shape(addressSchemaFields),
      payment: Yup.object().shape({
        delivery_type: Yup.string(),
        method: Yup.string(),
      }),
    });
  };

  // Generate schema dynamically
  const NewAddressSchema = generateSchema();

  // schema setup end

  const customLoading = useBoolean(false);
  const rtl = useLayoutStyle();

  const [countryCode, setCountryCode] = useState('966');
  const [whatsappCountryCode, setWhatsappCountryCode] = useState('966');

  const mobileAddressStyle = isMobile
    ? {
        borderRadius: '6px',
        boxShadow: 'none',
        padding: '0',
      }
    : {};

  const handleScreenWidth = () => {
    if (screenWidth < 600) {
      return 2;
    }
    if (screenWidth < 900) {
      return 22;
    }
    if (screenWidth < 1200) {
      return 12;
    }
    return 4;
  };

  // main form
  const handleInputName = (name, type) => `${type}.${name.toLowerCase()}`;

  // state
  const [stateSearchText, setStateSearchText] = useState('');
  const stateClicked = useBoolean(false);
  const default_state = basicSettings?.setup?.default_state;

  const defaultSettingsState = useMemo(
    () =>
      ({
        label: default_state?.title?.english || '',
        value: default_state?.uid || '',
      }) || {
        label: '',
        value: '',
      },
    [default_state?.title?.english, default_state?.uid]
  );

  const defaultState = useMemo(
    () =>
      ({
        label: addressDetail?.state?.title?.english || '',
        value: addressDetail?.state?.uid || '',
      }) || {
        label: '',
        value: '',
      },
    [addressDetail?.state?.title?.english, addressDetail?.state?.uid]
  );

  const stateOptions = states?.states
    ? states?.states?.map((item) => {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const label = useTranslatedText(item?.title);
        return {
          ...item,
          label,
          value: item?.uid,
        };
      })
    : [{ label: 'Loading...', value: 'loading' }];
  // state end

  // county
  const [countrySearchText, setCountrySearchText] = useState('');
  const countryClicked = useBoolean(false);
  const default_country = basicSettings?.setup?.default_country;
  const defaultSettingsCountry = useMemo(
    () =>
      ({
        label: default_country?.title?.english || '',
        value: default_country?.uid || '',
      }) || [],
    [default_country?.title?.english, default_country?.uid]
  );

  const defaultCountry = useMemo(
    () =>
      ({
        label: addressDetail?.country?.title?.english || '',
        value: addressDetail?.country?.uid || '',
      }) || [],
    [addressDetail?.country]
  );

  const countryOptions = country?.countries
    ? country?.countries?.map((item) => {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const label = useTranslatedText(item?.title);
        return {
          ...item,
          label,
          value: item?.uid,
        };
      })
    : [{ label: 'Loading...', value: 'loading' }];
  // county end

  // District
  const [districtSearchText, setDistrictSearchText] = useState('');
  const districtClicked = useBoolean(false);
  const defaultDistrict = useMemo(
    () =>
      ({
        label: addressDetail?.district?.title?.english || '',
        value: addressDetail?.district?.uid || '',
      }) || [],
    [addressDetail?.district?.title, addressDetail?.district?.uid]
  );

  const districtOptions = district?.districts
    ? district?.districts?.map((item) => {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const label = useTranslatedText(item?.title);
        return {
          ...item,
          label,
          value: item?.uid,
        };
      })
    : [{ label: 'Loading...', value: 'loading' }];
  // District end

  const defaultValues = useMemo(
    () => ({
      ...defaultFormData,
      shipping_address: {
        state: defaultSettingsState || {},
        country: defaultSettingsCountry || {},
      },
    }),
    [defaultSettingsState, defaultSettingsCountry]
  );

  // pickup location
  const handlePickupLocationChange = (event, newValue) => {
    setSelectedPickup(newValue);
  };
  // console.log('cordinates..............>>', selectedPickup?.location?.coordinates);
  const pickupOptions = pickupLocations?.pickupLocations?.map((item) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const label = useTranslatedText(item?.title);
    return {
      ...item,
      label,
      id: item?.uid,
    };
  });
  // pickup location end

  const methods = useForm({
    resolver: yupResolver(NewAddressSchema),
    defaultValues,
  });

  const {
    handleSubmit,
    formState: { isSubmitting, errors },
    control,
    watch,
  } = methods;

  // const isFormChanged = useBoolean(false);
  // const trackChanges = useBoolean(false);
  // const watchedFields = watch();

  // useEffect(() => {

  //   if (trackChanges.value) {
  //     const hasShippingAddressChanged = Object.keys(dirtyFields?.shipping_address || {});

  //     if (hasShippingAddressChanged?.length > 0) {
  //       isFormChanged.onTrue();
  //     }
  //   }
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [dirtyFields, watchedFields]);

  // default selected address
  useEffect(() => {
    const defaultAddress = allAddress?.map((i) => i.is_default);
    const defaultAddressId = defaultAddress ? defaultAddress[0]?.uid : '';
    const currentAddressId = allAddress?.length > 0 ? allAddress[0]?.uid : '';

    if (defaultAddressId) {
      setCurrentSelectedAddress(defaultAddressId);
    } else {
      setCurrentSelectedAddress(currentAddressId);
    }
  }, [allAddress]);

  // form data (watch)
  const selectedCountry = watch('shipping_address.country');
  const selectedState = watch('shipping_address.state');

  //   const selectedCountry = watch('country');
  // const selectedState = watch('state');

  const payment_type = watch('payment.method');
  const delivery_type = watch('payment.delivery_type');
  const is_billing_same_as_shipping = watch('payment.is_billing_same_as_shipping');
  const shippingSate = watch('shipping_address.state');

  // // api calls
  // useEffect(() => {
  //   if (delivery_type === 'STORE_PICKUP') {
  //     const credentials = {
  //       state: {
  //         filter_data: {
  //           is_deleted: false,
  //           is_active: true,
  //         },
  //       },
  //       page: 1,
  //       search: pickupSearchText,
  //       limit: pickupLocations?.total || 10,
  //     };
  //     dispatch(fetchPickupLocation(credentials));
  //   }
  // }, [delivery_type, dispatch, pickupLocations?.total, pickupSearchText]);

  useEffect(() => {
    const credentials = {
      state: {
        filter_data: {
          is_deleted: false,
          is_active: true,
        },
      },
      page: 1,
      search: '',
      limit: 10,
    };
    dispatch(fetchAllAddress(credentials));
  }, [dispatch]);

  useEffect(() => {
    if (!shippingSettings?.uid) {
      dispatch(fetchSettings({ type: 'shipping' }));
    }
  }, [dispatch, shippingSettings?.uid]);

  useEffect(() => {
    if (!paymentSettings?.uid) {
      dispatch(fetchSettings({ type: 'payment' }));
    }
  }, [dispatch, paymentSettings?.uid]);

  useEffect(() => {
    dispatch(fetchSettings({ type: 'basic' }));
  }, [dispatch]);

  useEffect(() => {
    if (countryClicked?.value) {
      const credentials = {
        state: {
          filter_data: {
            is_deleted: false,
            is_active: true,
          },
        },
        page: 1,
        search: countrySearchText,
        limit: 10,
      };
      dispatch(fetchCountry(credentials));
    }
  }, [dispatch, countrySearchText, countryClicked?.value]);

  useEffect(() => {
    if (stateClicked.value) {
      const credentials = {
        state: {
          filter_data: {
            is_deleted: false,
            is_active: true,
            country: selectedCountry?.value,
          },
        },
        page: 1,
        search: stateSearchText,
        limit: 20,
      };
      dispatch(fetchStates(credentials));
    }
  }, [dispatch, selectedCountry, stateClicked.value, stateSearchText]);

  useEffect(() => {
    if (districtClicked?.value) {
      const credentials = {
        state: {
          filter_data: {
            is_deleted: false,
            is_active: true,
            state: selectedState?.value,
          },
        },
        page: 1,
        search: districtSearchText,
        limit: 20,
      };
      dispatch(fetchDistrict(credentials));
    }
  }, [dispatch, districtClicked?.value, districtSearchText, selectedState?.value]);

  const handleInputProperties = (inputName) => {
    const propertyMap = {
      NAME: { label: 'Name', type: 'text' },
      FIRST_NAME: { label: 'First Name', type: 'text' },
      LAST_NAME: { label: 'Last Name', type: 'text' },
      MIDDLE_NAME: { label: 'Middle Name', type: 'text' },
      EMAIL: { label: 'Email Address', type: 'email' },
      PHONE: { label: 'Phone', type: 'text' },
      ADDRESS: { label: 'Address', type: 'text' },
      ADDRESS_LINE_1: { label: 'Address Line 1', type: 'text' },
      ADDRESS_LINE_2: { label: 'Address Line 2', type: 'text' },
      STREET: { label: 'Street', type: 'text' },
      LANDMARK: { label: 'Landmark', type: 'text' },
      AREA: { label: 'Area', type: 'text' },
      CITY: { label: 'City', type: 'text' },
      DISTRICT: { label: 'District / Governorate', type: 'text' },
      STATE: { label: 'State / Province', type: 'text' },
      COUNTRY: { label: 'Country', type: 'text' },
      PINCODE: { label: 'Pincode', type: 'text' },
      WHATSAPP_NUMBER: { label: 'WhatsApp Number', type: 'text' },
    };

    return propertyMap[inputName] || { label: inputName, type: 'text' };
  };

  const handleRenderInputs = (input, type) => {
    const span = isMobile ? 'span 2' : 'span 1';
    // console.log('type,',type)
    switch (input?.field) {
      case 'DISTRICT':
        return (
          <Box gridColumn={span}>
            <Controller
              name={`${type}.district`}
              control={control}
              defaultValue={defaultDistrict}
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <Autocomplete
                  size="small"
                  options={districtOptions}
                  onOpen={() => districtClicked.onTrue()}
                  value={value}
                  onChange={(event, newValue) => {
                    onChange(newValue);
                  }}
                  isOptionEqualToValue={(option, isEqualValue) =>
                    option?.value === isEqualValue?.value
                  }
                  ListboxProps={{
                    style: { maxHeight: 150 },
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      size="small"
                      label={handleInputProperties(input?.field)?.label}
                      onChange={(e) => setDistrictSearchText(e.target.value)}
                      placeholder="Select wilayat"
                      required={input?.is_required}
                      sx={{
                        maxHeight: '50px',
                        '& input': {
                          fontSize: isMobile ? '16px' : '14px',
                        },
                      }}
                      error={!!error}
                      helperText={error ? error.message?.toLowerCase() : null}
                      InputLabelProps={{ shrink: true }}
                    />
                  )}
                  getOptionDisabled={(option) => option.value === 'loading'}
                />
              )}
            />
          </Box>
        );

      case 'COUNTRY':
        return (
          <Box gridColumn={span} sx={{ mb: errors?.shipping_address?.country?.message ? 2 : 0 }}>
            <Controller
              name={`${type}.country`}
              control={control}
              defaultValue={defaultCountry}
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <Autocomplete
                  size="small"
                  options={countryOptions}
                  onOpen={() => countryClicked.onTrue()}
                  value={value}
                  onChange={(event, newValue) => {
                    onChange(newValue);
                  }}
                  isOptionEqualToValue={(option, isEqualValue) =>
                    option?.value === isEqualValue?.value
                  }
                  ListboxProps={{
                    style: { maxHeight: 150 },
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      size="small"
                      label={handleInputProperties(input?.field)?.label}
                      onChange={(e) => setCountrySearchText(e.target.value)}
                      placeholder="Select country"
                      required={input?.is_required}
                      sx={{
                        maxHeight: '50px',
                        '& input': {
                          fontSize: isMobile ? '16px' : '14px',
                        },
                      }}
                      error={!!error}
                      helperText={error ? error.message?.toLowerCase() : null}
                      InputLabelProps={{ shrink: true }}
                    />
                  )}
                  getOptionDisabled={(option) => option.value === 'loading'}
                />
              )}
            />
          </Box>
        );

      case 'STATE':
        return (
          <Box gridColumn={span}>
            <Controller
              name={`${type}.state`}
              control={control}
              defaultValue={defaultState}
              render={({ field: { onChange, value }, fieldState: { error } }) => (
                <Autocomplete
                  size="small"
                  options={stateOptions}
                  onOpen={() => stateClicked.onTrue()}
                  value={value}
                  onChange={(event, newValue) => {
                    onChange(newValue);
                    Storage.set('delivery_location', newValue);
                    const credentials = {
                      state: {
                        delivery_location: newValue,
                      },
                    };
                    dispatch(handleOrderLocalData(credentials));
                  }}
                  isOptionEqualToValue={(option, isEqualValue) =>
                    option?.value === isEqualValue?.value
                  }
                  ListboxProps={{
                    style: { maxHeight: 150 },
                  }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      size="small"
                      label={handleInputProperties(input?.field)?.label}
                      onChange={(e) => setStateSearchText(e.target.value)}
                      placeholder={getText('select_your_governate')}
                      required={input?.is_required}
                      sx={{
                        maxHeight: '50px',
                        '& input': {
                          fontSize: isMobile ? '16px' : '14px',
                        },
                      }}
                      error={!!error}
                      helperText={error ? error.message?.toLowerCase() : null}
                      InputLabelProps={{ shrink: true }}
                    />
                  )}
                />
              )}
            />
          </Box>
        );

      case 'ADDRESS':
        return (
          <Box gridColumn="span 2">
            <RHFTextField
              type="textarea"
              multiline
              rows={3}
              name={`${type}.address`}
              required={input?.is_required}
              label="Address"
              fullWidth
              shrink
              sx={{
                '& textarea': {
                  fontSize: isMobile ? '16px' : '14px',
                },
              }}
            />
          </Box>
        );
      case 'WHATSAPP_NUMBER':
        return (
          <Box gridColumn={span}>
            <RHFPhoneField
              name={handleInputName(input?.field, type)}
              label={handleInputProperties(input?.field)?.label}
              required={input?.is_required}
              size="small"
              countryCode={countryCode}
              setCountryCode={setCountryCode}
            />
          </Box>
        );
      case 'PHONE':
        return (
          <Box gridColumn={span}>
            <RHFPhoneField
              name={handleInputName(input?.field, type)}
              label={handleInputProperties(input?.field)?.label}
              required={input?.is_required}
              size="small"
              countryCode={whatsappCountryCode}
              setCountryCode={setWhatsappCountryCode}
              isFiledErrored={!!errors?.shipping_address?.phone}
            />
          </Box>
        );

      default:
        return (
          <Box gridColumn={input?.field === 'name' ? 'span 2' : span}>
            <RHFTextField
              name={handleInputName(input?.field, type)}
              label={handleInputProperties(input?.field)?.label}
              type={handleInputProperties(input?.field)?.type}
              required={input?.is_required}
              shrink
            />
          </Box>
        );
    }
  };
  // const renderDeliveryOptions = () => {
  //   switch (deliveryOption) {
  //     case 'BOTH':
  //       return [
  //         { label: getText('home_delivery'), value: 'HOME_DELIVERY' },
  //         { label: getText('store_pickup'), value: 'STORE_PICKUP' },
  //       ];
  //     case 'HOME_DELIVERY':
  //       return [{ label: getText('home_delivery'), value: 'HOME_DELIVERY' }];

  //     case 'STORE_PICKUP':
  //       return [{ label: getText('store_pickup'), value: 'STORE_PICKUP' }];

  //     default:
  //       return [];
  //   }
  // };

  const cartItem = cart?.cart_items?.length ? cart?.cart_items[0] : null;
  const currencyConvertedPreorderPrice = useCurrencyConversion(
    cartItem?.product?.preorder_advance_amount
  );

  const renderPaymentOptions = () => {
    switch (paymentOption) {
      case 'BOTH':
        return (
          <>
            {cartItem?.product?.order_type === 'PREORDER' &&
            cartItem?.product?.is_preorder_advance_needed === true &&
            cartItem?.product?.preorder_advance_amount > 0 ? (
              <FormControlLabel
                value="ONLINE"
                control={<Radio />}
                label={getText('online_payment')}
              />
            ) : (
              <>
                {/* {cartItem?.product?.preorder_advance_amount > 0 && ( */}
                <FormControlLabel
                  value="ONLINE"
                  control={<Radio />}
                  label={getText('online_payment')}
                />
                {/* )} */}

                <FormControlLabel
                  value="COD"
                  control={<Radio />}
                  label={getText('cash_on_delivery')}
                />
              </>
            )}
          </>
        );
      case 'COD':
        return (
          <FormControlLabel value="COD" control={<Radio />} label={getText('cash_on_delivery')} />
        );

      case 'ONLINE':
        return (
          <FormControlLabel value="ONLINE" control={<Radio />} label={getText('online_payment')} />
        );

      default:
        return null;
    }
  };
  // form submit functions

  const isCartEmpty = !cart?.cart_items || cart.cart_items.length === 0;

  const onCLickedPayButton = useBoolean(false);

  const onSubmit = handleSubmit(async (data) => {
    onCLickedPayButton.onTrue();
    // isFormChanged.onFalse();

    const newShippingAddress = data?.shipping_address;
    const payment = data?.payment;
    const newBillingAddress = data?.billing_address;

    // Build the address credentials
    const shippingAddressCredentials = {
      state: {
        ...newShippingAddress,
        state: newShippingAddress?.state?.value || null,
        country: newShippingAddress?.country?.value,
        district: newShippingAddress?.district?.value || null,
        phone: newShippingAddress?.phone,
        country_code: countryCode,
        whatsapp_number: newShippingAddress?.whatsapp_number,
        whatsapp_number_country_code: whatsappCountryCode,
      },
      createOrder: true,
      onClose: () => {},
      enqueueSnackbar,
      dispatch,
    };

    const billingAddressCredentials = {
      ...newBillingAddress,
      state: newBillingAddress?.state?.value || null,
      country: newBillingAddress?.country?.value,
      district: newBillingAddress?.district?.value || null,
      phone: newBillingAddress?.phone,
      country_code: countryCode,
      whatsapp_number: newBillingAddress?.whatsapp_number,
      whatsapp_number_country_code: whatsappCountryCode,
    };

    // first case new shipping address + new billing address
    // second case selected shipping address +  new billing address (is_billing_same_as_shipping : false)
    // 3rd case new shipping address + same billing address (is_billing_same_as_shipping : true)

    if (isCartEmpty) {
      enqueueSnackbar('Please add products to cart.', { variant: 'warning' });
      return false;
    }

    if (!payment) {
      enqueueSnackbar('Please select a payment method.', { variant: 'warning' });
      return false;
    }

    if (payment?.delivery_type === 'HOME_DELIVERY') {
      if (payment?.is_billing_same_as_shipping === false && !newBillingAddress) {
        enqueueSnackbar('Please provide a billing address.', { variant: 'warning' });
        addressConfirmation.onTrue();
        return false;
      }

      // Check for missing required fields and notify user
      if (!newShippingAddress?.phone && !currentSelectedAddress) {
        addressConfirmation.onTrue();
        return false;
      }

      // Handle various address cases
      if (payment?.is_billing_same_as_shipping && !currentSelectedAddress) {
        // Case: New shipping address + Same billing address
        dispatch(createNewAddress(shippingAddressCredentials));
        setBillingAddress({
          billing_address: {},
          is_billing_same_as_shipping: payment?.is_billing_same_as_shipping,
        });
      } else if (payment?.is_billing_same_as_shipping === false && !currentSelectedAddress) {
        // Case: New shipping address + New billing address
        dispatch(createNewAddress(shippingAddressCredentials));
        setBillingAddress({
          billing_address: billingAddressCredentials,
          is_billing_same_as_shipping: payment?.is_billing_same_as_shipping,
        });
      } else if (currentSelectedAddress && payment?.is_billing_same_as_shipping) {
        // Case: Selected shipping address + Same billing address
        // No action required, just use the selected address
        enqueueSnackbar('Addresses are valid. proceed to payment!', {
          variant: 'success',
        });
        setBillingAddress({
          billing_address: {},
          is_billing_same_as_shipping: payment?.is_billing_same_as_shipping,
        });
      } else if (currentSelectedAddress && !payment?.is_billing_same_as_shipping) {
        // Case: Selected shipping address + New billing address
        setBillingAddress({
          billing_address: billingAddressCredentials,
          is_billing_same_as_shipping: payment?.is_billing_same_as_shipping,
        });
      }
    } else {
      if (!selectedPickup) {
        enqueueSnackbar('Please select a pickup location.', { variant: 'warning' });
        return false;
      }
      if (!newBillingAddress?.phone) {
        enqueueSnackbar('Please provide a billing address.', { variant: 'warning' });
        addressConfirmation.onTrue();
        return false;
      }
      setBillingAddress({
        billing_address: billingAddressCredentials,
        is_billing_same_as_shipping: false,
      });
    }

    return '';
  });

  // order create for store pickup
  useEffect(() => {
    const credentials = {
      state: {
        payment_type,
        delivery_type,
        order_type: 'DIRECT',
        pickup_location: selectedPickup?.uid,
        is_billing_same_as_shipping: false,
        billing_address: billingAddress.billing_address,
      },
      paths,
      customNotification: enqueueSnackbar,
      route: navigate,
      customLoading,
    };
    if (
      onCLickedPayButton.value &&
      delivery_type === 'STORE_PICKUP' &&
      selectedPickup &&
      billingAddress?.billing_address?.phone
    ) {
      if (payment_type === 'COD') {
        dispatch(createCODOrder(credentials));
      } else {
        dispatch(createOnlineOrder(credentials));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [billingAddress.billing_address, dispatch]);

  // order create for home delivery
  useEffect(() => {
    // Helper function to create order credentials
    const createOrder = (shippingAddress, billing_Address = {}, isBillingSame) => ({
      state: {
        payment_type,
        delivery_type,
        order_type: 'DIRECT',
        shipping_address: shippingAddress,
        is_billing_same_as_shipping: isBillingSame,
        billing_address: billing_Address,
      },
      customNotification: enqueueSnackbar,
      route: navigate,
      paths,
      customLoading,
    });

    // Determine the correct credentials based on the cases
    let credentials = null;

    if (
      createdNewAddress &&
      billingAddress?.is_billing_same_as_shipping &&
      !currentSelectedAddress
    ) {
      console.log('Case 1 Triggered : New shipping address + Same billing address');
      // Case 1: New shipping address + Same billing address
      credentials = createOrder(addressDetail?.uid, {}, true);
    } else if (billingAddress?.is_billing_same_as_shipping === false && !currentSelectedAddress) {
      // Case 2: New shipping address + New billing address
      console.log('Case 2 Triggered : New shipping address + New billing address');
      credentials = createOrder(addressDetail?.uid, billingAddress?.billing_address, false);
    } else if (currentSelectedAddress && billingAddress?.is_billing_same_as_shipping) {
      // Case 3: Selected shipping address + Same billing address
      console.log('Case 3 Triggered : Selected shipping address + Same billing address');
      credentials = createOrder(currentSelectedAddress, {}, true);
    } else if (currentSelectedAddress && !billingAddress?.is_billing_same_as_shipping) {
      // Case 4: Selected shipping address + New billing address
      console.log('Case 4 Triggered : Selected shipping address + New billing address');
      credentials = createOrder(currentSelectedAddress, billingAddress?.billing_address, false);
    }

    // Dispatch the appropriate action if credentials are set

    if (onCLickedPayButton.value && credentials && delivery_type === 'HOME_DELIVERY') {
      if (payment_type === 'COD') {
        dispatch(createCODOrder(credentials));
      } else {
        dispatch(createOnlineOrder(credentials));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    dispatch,
    // addressDetail?.uid,
    createdNewAddress,
    billingAddress,

    // currentSelectedAddress,

    // enqueueSnackbar,
    // navigate,
    // payment_type,
    // delivery_type,
    // selectedPickup,
    // customLoading,
  ]);

  useEffect(() => {
    const credentials = {
      state: {
        payment_type,
        delivery_type,
        // order_type: 'DIRECT',
        pickup_location: selectedPickup?.uid,
        shipping_address: currentSelectedAddress,
        is_billing_same_as_shipping,
        state: shippingSate?.uid || defaultSettingsState?.value,
      },
    };

    dispatch(updateOrder(credentials));
    dispatch(handleOrderLocalData(credentials));
  }, [
    delivery_type,
    dispatch,
    payment_type,
    selectedPickup,
    is_billing_same_as_shipping,
    currentSelectedAddress,
    shippingSate,
    defaultSettingsState?.value,
  ]);
  const isPreorderProduct = cartItem?.is_preorder_product;
  // console.log('isPreorderProduct>>>>>',cartItem)
  // console.log('cart>>>',cart)
  return (
    <Container
      maxWidth={settings.themeStretch ? false : 'xl'}
      sx={{ mb: 10, mt: handleScreenWidth() }}
    >
      {/* // create new address popup */}
      {addressForm.value && (
        <AddressForm
          variant="popup"
          open={addressForm.value}
          onClose={handleCloseAddressForm}
          updateDataId={selectedAddressId}
        />
      )}

      {/* //  address confirm popup */}
      {addressConfirmation.value && (
        <AddressAlertDialog
          open={addressConfirmation.value}
          onClose={() => addressConfirmation.onFalse()}
        />
      )}

      {/* // remove address confirmation */}
      {confirmRemoveAddress.value && (
        <ConfirmDialog
          open={confirmRemoveAddress.value}
          onClose={confirmRemoveAddress.onFalse}
          title={getText('remove')}
          content={`${getText('are_you_sure_you_want_to_delete_this_address')}?`}
          action={
            <Button variant="contained" color="error" onClick={handleDeleteAddressConfirmClick}>
              {getText('remove')}{' '}
              {createAddressLoading && (
                <CircularProgress color="inherit" size={14} sx={{ color: '#fff', mx: 1 }} />
              )}
            </Button>
          }
        />
      )}

      {/* // header */}
      {isMobile ? (
        <OspLink href={paths.public.cart}>
          <Stack alignItems="center" spacing={1} flexDirection="row" mb={2}>
            <ArrowBackIcon fontSize="small" />
            <Typography variant="body">{getText('back')}</Typography>
          </Stack>
        </OspLink>
      ) : (
        <Grid container justifyContent="flex-start">
          <Grid xs={12} md={8}>
            <CheckoutSteps
              activeStep={1}
              steps={
                rtl
                  ? ['اختر المنتجات', 'الشحن', 'ملخص الطلب']
                  : ['Choose Products', 'Shipping', 'Order Summary']
              }
            />
          </Grid>
        </Grid>
      )}

      {/* // form */}

      <FormProvider methods={methods} onSubmit={onSubmit}>
        <Grid container spacing={3}>
          <Grid xs={12} md={8}>
            {loading ? (
              <Box sx={{ width: '100%', px: 2, mb: 2 }}>
                <LinearProgress color="info" />
              </Box>
            ) : (
              ''
            )}
            <Card
              sx={{
                p: 3,
                mb: 2,
                ...mobileAddressStyle,
                overflow: 'unset',
                zIndex: 0,
              }}
            >
              {/* <Stack
                direction="column"
                justifyContent="space-between"
                alignItems="start"
                spacing={1}
                px={1}
              >
                <Typography variant="subtitle1"> {getText('shipping_method')}</Typography>

                <RHFRadioGroup
                  spacing={12}
                  row
                  defaultValue="HOME_DELIVERY"
                  name="payment.delivery_type"
                  options={renderDeliveryOptions()}
                />
              </Stack> */}
              <Divider sx={{ my: 1 }} />

              {delivery_type === 'HOME_DELIVERY' ? (
                <>
                  <Stack
                    px={1}
                    mt={2}
                    direction="row"
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Typography variant="subtitle1" sx={{ mb: 2, width: 'fit-content' }}>
                      {getText('delivery_address')}
                    </Typography>
                    {allAddress?.length > 0 ? (
                      <Button
                        size="small"
                        color="inherit"
                        sx={{
                          border: '1px solid #F3F3FC',
                          color: '#30AE4A',
                          borderRadius: '4px',
                          px: 1,
                          py: 1.5,
                        }}
                        onClick={() => {
                          setSelectedAddressId('');
                          addressForm.onTrue();
                        }}
                      >
                        <AddRoundedIcon fontSize="small" sx={{ mr: 0.5 }} />
                        <Typography variant="body2"> {getText('add_address')}</Typography>
                      </Button>
                    ) : (
                      ''
                    )}
                  </Stack>

                  {allAddress?.length <= 0 && (
                    <Box px={1} sx={{ width: isMobile ? '100%' : '60%' }}>
                      <Stack spacing={1}>
                        <RHFRadioGroup
                          row
                          defaultValue="HOME"
                          name="shipping_address.tag"
                          options={[
                            { label: getText('home'), value: 'HOME' },
                            { label: getText('work'), value: 'WORK' },
                          ]}
                          sx={{ mb: 1 }}
                        />

                        <Box
                          rowGap={2}
                          columnGap={2}
                          display="grid"
                          gridTemplateColumns={{
                            xs: 'repeat(1, 1fr)',
                            sm: 'repeat(2, 1fr)',
                          }}
                        >
                          {shippingInputs?.map((item, key) => (
                            <Fragment key={key}>
                              {handleRenderInputs(item, 'shipping_address')}
                            </Fragment>
                          ))}
                        </Box>
                      </Stack>
                    </Box>
                  )}

                  <FormControl sx={{ width: '100%' }}>
                    <RadioGroup
                      value={currentSelectedAddress || ''}
                      onChange={(e) => setCurrentSelectedAddress(e.target.value)}
                      aria-labelledby="delivery-address-options"
                      name="delivery-address-options"
                    >
                      {allAddress?.map((item, key) => (
                        <Box key={key}>
                          <AddressItem
                            key={key}
                            address={item}
                            selectedAddress={currentSelectedAddress}
                            onAddressChange={setCurrentSelectedAddress}
                            action={
                              <Stack
                                flexDirection={isMobile ? 'column' : 'row'}
                                spacing={1.5}
                                flexWrap="wrap"
                                justifyContent="end"
                                width={isMobile ? '100%' : 'auto'}
                                flexShrink={0}
                                sx={{
                                  right: 0,
                                  bottom: 0,
                                }}
                              >
                                <Button
                                  size="small"
                                  color="inherit"
                                  sx={{
                                    backgroundColor: '#F3F3FC',
                                    borderRadius: '4px',
                                    px: 1,
                                    py: 1.5,
                                  }}
                                  onClick={() => handleEditAddress(item?.uid)}
                                >
                                  <BorderColorRoundedIcon
                                    fontSize="small"
                                    sx={{ height: '12px', mr: 0.5 }}
                                  />
                                  <Typography variant="caption">
                                    {getText('edit_address')}
                                  </Typography>
                                </Button>

                                <Button
                                  variant="outlined"
                                  size="small"
                                  sx={{
                                    borderRadius: '4px',
                                    px: 1,
                                    py: 1.5,
                                  }}
                                  onClick={() => handleRemoveAddressPopup(item?.uid)}
                                >
                                  <DeleteRoundedIcon
                                    fontSize="small"
                                    sx={{ height: '12px', mr: 0.5 }}
                                  />
                                  <Typography variant="caption">{getText('remove')}</Typography>
                                </Button>
                              </Stack>
                            }
                            sx={{
                              mb: 1,
                              borderRadius: 2,
                            }}
                          />
                          {key + 1 !== allAddress?.length && <Divider sx={{ my: 2 }} />}
                        </Box>
                      ))}
                    </RadioGroup>
                  </FormControl>
                </>
              ) : (
                <Stack sx={{ my: 3 }}>
                  <Box>
                    {pickupOptions && (
                      <Autocomplete
                        fullWidth
                        size="small"
                        options={pickupOptions}
                        value={selectedPickup}
                        onChange={handlePickupLocationChange}
                        sx={{
                          width: 'auto',
                          maxHeight: '50px',
                          maxWidth: '280px',
                          mb: 3,
                        }}
                        required
                        isOptionEqualToValue={(option, isEqualValue) =>
                          option?.id === isEqualValue?.id
                        }
                        ListboxProps={{
                          style: { maxHeight: 150 },
                        }}
                        renderInput={(params) => (
                          <TextField
                            size="small"
                            {...params}
                            label={getText('pickup_location')}
                            placeholder={getText('pickup_location')}
                            required
                            onChange={(e) => setPickupSearchText(e.target.value)}
                            sx={{
                              '& input': {
                                fontSize: isMobile ? '16px' : '14px',
                              },
                            }}
                          />
                        )}
                      />
                    )}
                  </Box>
                  {selectedPickup && (
                    <Stack
                      direction={isMobile ? 'column' : 'row'}
                      justifyContent="space-between"
                      gap={isMobile ? 2 : 20}
                    >
                      <Stack flex={3}>
                        <Typography variant="caption" color="#B50102">
                          {SelectedPickupTitle}
                        </Typography>
                        <Typography variant="caption" mt={1}>
                          {selectedPickup?.address},
                        </Typography>
                        <Typography variant="caption" mt={1}>
                          {selectedPickup?.country_code} {selectedPickup?.phone}
                        </Typography>

                        <a
                          href={`https://www.google.com/maps?q=${selectedPickup?.location?.coordinates[1]},${selectedPickup?.location?.coordinates[0]}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ textDecoration: 'none' }}
                        >
                          <Typography
                            variant="caption"
                            sx={{ textDecoration: 'underline', color: 'black' }}
                            mt={2}
                          >
                            {getText('get_store_location')}
                          </Typography>
                        </a>
                      </Stack>

                      <Stack flex={4}>
                        <Typography variant="caption" fontWeight={700}>
                          {getText('instructions')}
                        </Typography>
                        <Typography variant="caption">
                          {getText('pickup_instructions_text')}
                        </Typography>
                      </Stack>
                    </Stack>
                  )}
                </Stack>
              )}

              <Stack direction="row" mt={4} alignItems="start" justifyContent="space-between">
                <Typography variant="subtitle1" sx={{ mb: 2, width: 'fit-content' }}>
                  {getText('billing_address')}

                  {delivery_type === 'HOME_DELIVERY' && (
                    <Controller
                      name="payment.is_billing_same_as_shipping"
                      control={control}
                      defaultValue
                      render={({ field }) => (
                        <FormControlLabel
                          control={<Checkbox {...field} color="success" checked={field.value} />}
                          label={getText('use_the_same_address_for_delivery_and_billing')}
                          sx={{
                            width: '100%',
                            margin: 0,
                          }}
                        />
                      )}
                    />
                  )}

                  {(!is_billing_same_as_shipping || delivery_type === 'STORE_PICKUP') && (
                    <Box px={1} mt={3} sx={{ width: isMobile ? '100%' : '83%' }}>
                      <Stack spacing={1}>
                        <Box
                          rowGap={2}
                          columnGap={2}
                          display="grid"
                          gridTemplateColumns={{
                            xs: 'repeat(1, 1fr)',
                            sm: 'repeat(2, 1fr)',
                          }}
                        >
                          {shippingInputs?.map((item, key) => (
                            <Fragment key={key}>
                              {handleRenderInputs(item, 'billing_address')}
                            </Fragment>
                          ))}
                          <Box gridColumn="span 1">
                            <RHFTextField
                              name="billing_address.tax_id"
                              label="Tax Id"
                              type="string"
                              placeholder="Enter tax id"
                              required={false}
                              shrink
                            />
                          </Box>
                        </Box>
                      </Stack>
                    </Box>
                  )}
                </Typography>
              </Stack>
            </Card>
            {!isMobile && (
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Button
                  size="small"
                  color="inherit"
                  onClick={() => router?.push(paths.public.cart)}
                  startIcon={
                    <Iconify
                      icon={
                        rtl
                          ? 'material-symbols-light:keyboard-arrow-right'
                          : 'eva:arrow-ios-back-fill'
                      }
                    />
                  }
                >
                  {getText('back')}
                </Button>
              </Stack>
            )}
          </Grid>
          <Grid xs={12} md={4}>
            <CheckoutSummary />
            <Card sx={{ mb: 3, p: 2, mt: { sm: 2, md: 0 }, position: 'unset' }}>
              <Typography variant="subtitle1">{getText('payment_option')}</Typography>

              <Controller
                name="payment.method"
                control={control}
                defaultValue={defaultPaymentMethod}
                // ONLINE
                render={({ field }) => (
                  <RadioGroup
                    {...field}
                    aria-labelledby="demo-radio-buttons-group-label"
                    name="shipping-method-options"
                    sx={{ flexDirection: 'column' }}
                  >
                    {renderPaymentOptions()}
                  </RadioGroup>
                )}
              />

              <Stack
                mt={2}
                width="100%"
                direction="row"
                justifyContent="space-between"
                alignItems="center"
              >
                {isPreorderProduct &&
                cartItem?.product?.is_preorder_advance_needed === true &&
                cartItem?.product?.preorder_advance_amount > 0 ? (
                  <LoadingButton
                    size="medium"
                    type="submit"
                    variant="contained"
                    fullWidth
                    sx={{
                      px: 8,
                      borderRadius: '4px',
                      backgroundColor: colors.themePrimary,
                      '&:hover': { backgroundColor: '#1968e9' },
                    }}
                    disabled={isButtonDisabled}
                    loading={isSubmitting || customLoading.value}
                    className={isMobile && 'checkout-mobile-button'}
                  >
                    {getText('pay_advance')}
                    <span className="currency-symbol-cart">{currency?.symbol}</span>
                    {/* {translateCurrencyText}{' '} */}
                    {currencyConvertedPreorderPrice}
                  </LoadingButton>
                ) : (
                  <LoadingButton
                    size="medium"
                    type="submit"
                    variant="contained"
                    fullWidth
                    disabled={isButtonDisabled}
                    sx={{
                      px: 8,
                      borderRadius: '4px',
                      backgroundColor: colors.themePrimary,
                      '&:hover': { backgroundColor: '#1968e9' },
                    }}
                    loading={isSubmitting || customLoading.value}
                    className={isMobile && 'checkout-mobile-button'}
                  >
                    {payment_type === 'ONLINE'
                      ? `${getText('pay')} ${(
                          <span className="currency-symbol-cart">{currency?.symbol}</span>
                        )} ${currencyConvertedTotalPrice}`
                      : getText('complete_order')}
                  </LoadingButton>
                )}
              </Stack>
              <Stack justifyContent="end" alignItems="end" mt={0.5}>
                <Typography variant="caption" color="gray">
                  {customLoading.value &&
                    getText('gathering_your_order_summary_within_a_few_minuites')}
                </Typography>
              </Stack>
            </Card>
          </Grid>
        </Grid>
      </FormProvider>
    </Container>
  );
}
