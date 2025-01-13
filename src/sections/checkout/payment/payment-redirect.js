import { useLocation } from 'react-router';
import React, { useRef, useEffect } from 'react';

import { Stack } from '@mui/system';
import { Typography } from '@mui/material';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import { SplashScreen } from 'src/components/loading-screen';

const PaymentRedirect = () => {
  const formRef = useRef(null);
  const location = useLocation();
  const { isMobile } = useScreenWidth();

  console.log(location);

  const formData = location?.state;

  useEffect(() => {
    if (formRef.current) {
      formRef.current.submit();
    }
  }, []);

  return (
    <div>
      <Stack sx={{ alignItems: 'center', justifyContent: 'center', minHeight: '500px' }}>
        <Typography
          variant="body1"
          textAlign="center"
          width={isMobile ? '300px' : '35%'}
          mb={isMobile ? 40 : 12}
        >
          {/* You will be redirected to the payment page shortly */}
          Please wait while we redirect you to the secure payment page. <br /> This process may take
          a few moments. Thank you for your patience
        </Typography>
        <SplashScreen />
      </Stack>
      <form ref={formRef} method="post" name="redirect" action={formData?.payment_url}>
        <input type="hidden" name="encRequest" value={formData?.enc_request} />
        <input type="hidden" name="access_code" value={formData?.access_code} />
      </form>
    </div>
  );
};

export default PaymentRedirect;
