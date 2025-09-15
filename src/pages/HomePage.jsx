import React from 'react';

import { usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

// import Home from "src/sections/home";
const Home = React.lazy(() => import('src/sections/home'));

export default function HomePage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;

  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title="ALMISTQA Stores - Your Premier Online Shopping Destination in Oman"
        description="Shop at ALMISTQA Stores for a wide selection of electronics, gadgets, camping items, kids toys, and tools. Enjoy fast delivery across Oman and unbeatable deals and discounts. Experience seamless online shopping today!"
        keywords="online shopping in Oman, ALMISTQA Stores, e-commerce, electronics, gadgets, camping items, kids toys, tools, best deals, discounts, delivery across Oman"
        openGraph={{
          title: 'ALMISTQA Stores - Your Premier Online Shopping Destination in Oman',
          description:
            'Shop at ALMISTQA Stores for a wide selection of electronics, gadgets, camping items, kids toys, and tools. Enjoy fast delivery across Oman and unbeatable deals and discounts. Experience seamless online shopping today!',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
        twitter={{
          title: 'ALMISTQA Stores - Your Premier Online Shopping Destination in Oman',
          description:
            'Shop at ALMISTQA Stores for a wide selection of electronics, gadgets, camping items, kids toys, and tools. Enjoy fast delivery across Oman and unbeatable deals and discounts. Experience seamless online shopping today!',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
      />
      <Home />
    </>
  );
}
