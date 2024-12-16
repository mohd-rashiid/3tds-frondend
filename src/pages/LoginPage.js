import React from 'react';

import MetaHead from 'src/utils/metaHead';

import LoginView from 'src/sections/authentication/login';

export default function LoginPage() {
  // const { isSuccess, token } = useGetToken(TOKEN_PREFIX);
  // const loginPathname = useLoginPathname();
  // const searchParams = useSearchParams();
  // const router = useRouter();

  // const check = useCallback(() => {
  //   if (isSuccess && token) {
  //     const href = searchParams.get('returnTo') || paths.public.home;
  //     console.log(href);

  //     // router.replace(href);
  //   }
  // }, [isSuccess, searchParams, token]);

  // useEffect(() => {
  //   check();
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  return (
    <>
      <MetaHead
        title="Login"
        description="Access your account securely on Buildex E-Commerce Platform. Log in to manage your orders and enjoy a seamless shopping experience."
        keywords="login, account access, e-commerce, Buildex, user login, sign in"
        openGraph={{
          title: 'Login - Buildex E-Commerce Platform',
          description:
            'Access your account securely on Buildex E-Commerce Platform. Log in to manage your orders and enjoy a seamless shopping experience.',
        }}
        twitter={{
          title: 'Login - Buildex E-Commerce Platform',
          description:
            'Access your account securely on Buildex E-Commerce Platform. Log in to manage your orders and enjoy a seamless shopping experience.',
        }}
      />
      <LoginView />
    </>
  );
}
