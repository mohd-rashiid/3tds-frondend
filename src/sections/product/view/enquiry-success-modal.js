import * as React from 'react';
import PropTypes from 'prop-types';

import { LoadingButton } from '@mui/lab';
// components
// @mui
import { Stack, Dialog, Typography, DialogTitle } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

import { usePaths } from 'src/routes/paths';
import { useRouter } from 'src/routes/hooks';

import useLocalizedText from 'src/hooks/useLocalizedText';

import { colors } from 'src/utils/colors';

SuccessDialog.propTypes = {
  open: PropTypes.bool,
  setOpen: PropTypes.func,
};

export default function SuccessDialog({ open, setOpen }) {
  const router = useRouter();

  const getText = useLocalizedText();
  const paths = usePaths();

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="success-dialog-title"
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 3,
            textAlign: 'center',
            maxWidth: '400px',
            mx: 'auto',
          },
        }}
      >
        <Stack spacing={2} alignItems="center" justifyContent="center" sx={{ mt: 1, mx: 2 }}>
          <CheckCircleOutlineIcon sx={{ fontSize: 48, color: '#22C55E' }} />
          <DialogTitle
            id="success-dialog-title"
            variant="h4"
            sx={{
              lineHeight: 1.4,
              p: 0,
              color: 'black',
            }}
          >
            {getText('we_will_contact_you_soon')}.
          </DialogTitle>

          <Typography variant="caption" color="text.secondary">
            {getText('your_enquiry_has_been_submitted_successfully')}
          </Typography>
          <Stack alignItems="center">
            <LoadingButton
              type="submit"
              variant="contained"
              size="small"
              onClick={() => router.push(paths.public.home)}
              sx={{
                color: 'white',
                backgroundColor: colors.themePrimary,
                '&:hover': {
                  backgroundColor: colors.themePrimary,
                },
                ml: 'auto',
                py: 1,
                width: 'auto',
              }}
            >
              {getText('explore_products')}
            </LoadingButton>
          </Stack>
        </Stack>
      </Dialog>
    </div>
  );
}
