import { Suspense } from 'react';
import { Outlet, Navigate } from 'react-router-dom';

import MainLayout from 'src/layouts/main';
import Page404 from 'src/pages/error/404';
import HomePage from 'src/pages/HomePage';
import Page500 from 'src/pages/error/500';
import Page403 from 'src/pages/error/403';
import CartPage from 'src/pages/CartPage';
import { AuthGuard } from 'src/auth/guard';
import BrandPage from 'src/pages/BrandPage';
import LoginPage from 'src/pages/LoginPage';
import SearchPage from 'src/pages/SearchPage';
import ProductPage from 'src/pages/ProductPage';
import CheckoutPage from 'src/pages/CheckoutPage';
import OfflinePage from 'src/pages/error/offline';
import OrderFailPage from 'src/pages/OrderFailPage';
import CollectionPage from 'src/pages/CollectionPage';
import BrandSinglePage from 'src/pages/BrandSinglePage';
import OrderSuccessPage from 'src/pages/OrderSuccessPage';
import ProductSinglePage from 'src/pages/ProductSinglePage';
import CategorySinglePage from 'src/pages/CategorySinglePage';
import MyAccountPage from 'src/pages/my-account/MyAccountPage';
import CollectionSinglePage from 'src/pages/CollectionSinglePage';
import PrivacyPolicyPage from 'src/pages/legal/PrivacyPolicyPage';
import TeamsAndCondition from 'src/pages/legal/TeamsAndCondition';
import OrderSinglePage from 'src/pages/my-account/OrderSinglePage';

import { SplashScreen } from 'src/components/loading-screen';

const publicRoutes = [
  {
    path: '/',
    element: (
      <MainLayout>
        <Suspense fallback={<SplashScreen />}>
          <Outlet />
        </Suspense>
      </MainLayout>
    ),
    children: [
      { path: '', element: <HomePage /> },
      { path: 'collection', element: <CollectionPage /> },
      { path: 'collection/:id', element: <CollectionSinglePage /> },
      { path: 'category/:id', element: <CategorySinglePage /> },
      { path: 'brand', element: <BrandPage /> },
      { path: 'brand/:id', element: <BrandSinglePage /> },

      { path: 'product', element: <ProductPage /> },
      { path: 'product/:id', element: <ProductSinglePage /> },

      { path: 'search', element: <SearchPage /> },

      { path: 'legal/privacy-policy', element: <PrivacyPolicyPage /> },
      { path: 'legal/terms-and-conditions', element: <TeamsAndCondition /> },
      { path: 'legal/shipping-policy', element: <PrivacyPolicyPage /> },
      { path: 'error/500', element: <Page500 /> },
      { path: 'error/403', element: <Page403 /> },
      { path: 'error/404', element: <Page404 /> },
      { path: 'error/offline', element: <OfflinePage /> },
      { path: 'login', element: <LoginPage /> },
    ],
  },

  { path: '/404', element: <Page404 /> },
  { path: '*', element: <Navigate to="/404" /> },
];

const authRoutes = [
  {
    path: 'user',
    element: (
      <AuthGuard>
        <MainLayout>
          <Suspense fallback={<SplashScreen />}>
            <Outlet />
          </Suspense>
        </MainLayout>
      </AuthGuard>
    ),

    children: [
      { path: 'checkout', element: <CheckoutPage /> },
      { path: 'my-account', element: <MyAccountPage /> },
      { path: 'my-account/orders/:id', element: <OrderSinglePage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'order-fail', element: <OrderFailPage /> },
      { path: 'order-success/:id', element: <OrderSuccessPage /> },

      { path: '404', element: <Page404 isInner /> },
      { path: '*', element: <Navigate to="/404" /> },
    ],
  },
];

export { authRoutes, publicRoutes };
