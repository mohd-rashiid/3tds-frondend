import { useSearchParams } from 'react-router-dom';
import React, { useEffect, useCallback } from 'react';

import { usePaths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

import { useGetToken } from 'src/hooks/useHandleSessions';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl, TOKEN_PREFIX } from 'src/server/http';

import LoginView from 'src/sections/authentication/login';

export default function LoginPage() {
  const { isSuccess, token } = useGetToken(TOKEN_PREFIX);
  const [searchParams] = useSearchParams();
  const router = useRouter();
  const paths = usePaths();

  const returnTo = searchParams?.get('returnTo');

  const check = useCallback(() => {
    if (isSuccess && token) {
      const href = returnTo || paths.public.home;
      router.replace(href);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess, returnTo, router, token]);

  useEffect(() => {
    check();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="Login"
        description="Access your account securely on ALMISTQA E-Commerce Platform. Log in to manage your orders and enjoy a seamless shopping experience."
        keywords="login, account access, e-commerce, ALMISTQA, user login, sign in"
        openGraph={{
          title: 'Login - ALMISTQA E-Commerce Platform',
          description:
            'Access your account securely on ALMISTQA E-Commerce Platform. Log in to manage your orders and enjoy a seamless shopping experience.',
        }}
        twitter={{
          title: 'Login - ALMISTQA E-Commerce Platform',
          description:
            'Access your account securely on ALMISTQA E-Commerce Platform. Log in to manage your orders and enjoy a seamless shopping experience.',
        }}
      />
      <LoginView />
    </>
  );
}
