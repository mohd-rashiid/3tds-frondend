import * as Yup from 'yup';
import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useForm } from 'react-hook-form';
import { useMemo, useState, useEffect } from 'react';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';

import { Box } from '@mui/system';
import { LoadingButton } from '@mui/lab';
import { alpha } from '@mui/material/styles';
// @mui
import {
  Grid,
  Stack,
  Dialog,
  IconButton,
  Typography,
  DialogTitle,
  DialogContent,
} from '@mui/material';

import { usePaths } from 'src/routes/paths';
import useProductDetails from 'src/routes/hooks/useProductDetails';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { colors } from 'src/utils/colors';

import { createEnquiry } from 'src/server/slice/enquirySlice';
import { getProfileState } from 'src/server/selectors/selector';

import Iconify from 'src/components/iconify';
import OspLink from 'src/components/link/osp-link';
import FormProvider, { RHFTextField } from 'src/components/hook-form';
import RHFPhoneField from 'src/components/hook-form/rhf-phone-input-new';

EnquiryDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
  isUpdate: PropTypes.object,
  setOpenEnquirySuccess: PropTypes.any,
  openEnquirySuccess: PropTypes.any,
};

export default function EnquiryDialog({
  open,
  setOpen,
  isUpdate,
  openEnquirySuccess,
  setOpenEnquirySuccess,
}) {
  // const theme = useTheme();
  // const router = useRouter();
  // const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const { enqueueSnackbar } = useSnackbar();
  const product = useProductDetails();

  const { isMobile } = useScreenWidth();
  const paths = usePaths();

  const dispatch = useDispatch();
  const getText = useLocalizedText();
  // console.log('product',product)
  const [countryCode, setCountryCode] = useState('968');
  const { loading, user } = useSelector(getProfileState);
  const ProfileSchema = Yup.object().shape({
    name: Yup.string(),
    message: Yup.string(),
    phone: Yup.string()
      .length(
        countryCode === '968' ? 8 : 10,
        `Phone number must be exactly ${countryCode === '968' ? 8 : 10} digits`
      )
      .required('Phone number is required'),
  });

  const defaultValues = useMemo(() => {
    if (user?.uid) {
      return {
        phone: user?.phone,
      };
    }
    return {
      phone: '',
    };
  }, [user?.phone, user?.uid]);
  const methods = useForm({
    resolver: yupResolver(ProfileSchema),
    defaultValues,
  });

  const {
    reset,
    handleSubmit,
    watch,
    setValue,
    formState: { isSubmitting },
  } = methods;
  const phone = watch('phone');
  // console.log(countryCode)
  const expectedLength = countryCode === '968' ? 8 : 10;
  const showLengthError = phone && phone.length !== expectedLength;
  const handleClose = () => {
    setOpen(false);
    setValue('phone', '');
  };
  // console.log(showLengthError)
  const handleClear = () => {
    reset(defaultValues);
  };

  const onSubmit = handleSubmit(async (data) => {
    const Credentials = {
      state: {
        name: data?.name,
        message: data?.message,
        phone: data?.phone,
        country_code: countryCode,
        product: product?.uid,
      },
      setOpenEnquirySuccess,
      dispatch,
      handleClose,
      handleClear,
      enqueueSnackbar,
    };
    // setOpenEnquirySuccess(true);
    // Optional: Add a delay before closing the main dialog

    // console.log(Credentials);
    dispatch(createEnquiry(Credentials));
  });
  useEffect(() => {
    if (user?.country_code) {
      setCountryCode(user.country_code);
    }
  }, [user?.country_code]);
  const renderEnquiryForm = (
    <Stack spacing={3} sx={{ p: 1, px: 0 }}>
      <Grid container maxWidth="md" spacing={2} pl={0}>
        <Grid xs={12} md={12} item>
          <RHFTextField name="name" label="Name" type="string" placeholder="Name" size="medium" />
        </Grid>

        <Grid xs={12} md={12} item>
          <Stack mb={1}>
            <Box>
              <RHFPhoneField
                name="phone"
                label={getText('Phone')}
                countryCode={countryCode}
                setCountryCode={setCountryCode}
              />
            </Box>
            <Typography
              variant="caption"
              mt={1}
              color={showLengthError ? 'error' : 'text.secondary'}
            >
              {showLengthError && (
                <span style={{ marginLeft: 8 }}>
                  Phone number must be exactly {expectedLength} digits
                </span>
              )}{' '}
            </Typography>
          </Stack>
        </Grid>
        <Grid xs={12} md={12} item>
          <RHFTextField
            name="message"
            label="Message (optional)"
            type="string"
            placeholder="Enter the details"
            size="medium"
            multiline
            rows={4}
          />
        </Grid>
      </Grid>
      <Stack sx={{ marginBottom: '1rem' }} justifyContent="end" alignItems="center">
        <LoadingButton
          type="submit"
          variant="contained"
          size="medium"
          loading={isSubmitting || loading}
          sx={{
            color: 'white',
            backgroundColor: colors.themePrimary,
            '&:hover': {
              backgroundColor: colors.themePrimary,
            },
            ml: 'auto',
            py: 1,
            width: '100%',
          }}
        >
          {getText('submit')}
        </LoadingButton>

        <Typography
          variant="caption"
          fontSize={13}
          textAlign="center"
          color="text.disabled"
          sx={{ mt: 3 }}
        >
          {getText('by_submitting_i_agree_to')}{' '}
          <OspLink href={paths.legal.termsAndConditions}>
            <Typography
              color="#1C252E"
              variant="caption"
              fontSize={13}
              sx={{ textDecoration: 'underline', cursor: 'pointer' }}
            >
              {getText('terms_of_use_login')}
            </Typography>{' '}
          </OspLink>
          {getText('and')}{' '}
          <OspLink href={paths.legal.privacyPolicy}>
            <Typography
              color="#1C252E"
              variant="caption"
              fontSize={13}
              sx={{ textDecoration: 'underline', cursor: 'pointer' }}
            >
              {getText('privacy_policy')}
            </Typography>
          </OspLink>
        </Typography>
      </Stack>
    </Stack>
  );
  return (
    <div>
      <Dialog
        // fullScreen={fullScreen/}
        open={open}
        onClose={handleClose}
        className="enquiry-popup"
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {getText('enquiry_form')}

          <IconButton
            size="small"
            onClick={handleClose}
            sx={{
              p: 0.5,
              top: 10,
              right: 10,
              transform: 'scale(0.8)',
              position: 'absolute',
              color: 'common.white',
              bgcolor: (theme1) => alpha(theme1.palette.grey[900], 0.48),
              '&:hover': {
                bgcolor: (theme1) => alpha(theme1.palette.grey[900], 0.72),
              },
            }}
          >
            <Iconify icon="mingcute:close-line" width={14} />
          </IconButton>
        </DialogTitle>
        <Typography variant="caption" mx={3} mb={2} mt={-1} color="#637381">
          {getText('enter_the_following_details_and_our_team_will_respond_to_you_quickly')}.
        </Typography>
        <DialogContent sx={{ minWidth: isMobile ? '10px' : '450px' }}>
          <FormProvider methods={methods} onSubmit={onSubmit}>
            {renderEnquiryForm}
          </FormProvider>
        </DialogContent>
      </Dialog>
    </div>
  );
}
