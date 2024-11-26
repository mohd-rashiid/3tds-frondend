import React from 'react';

import MetaHead from 'src/utils/metaHead';

import LoginView from 'src/sections/authentication/login';

export default function LoginPage() {
  return (
    <>
      <MetaHead />
      <LoginView />;
    </>
  );
}
