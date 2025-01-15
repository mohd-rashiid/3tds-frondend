import React from "react";

import MetaHead from "src/utils/metaHead";

// import Home from "src/sections/home";
const Home = React.lazy(() => import('src/sections/home'));

export default function HomePage() {
  return (
    <>
      <MetaHead
        title="Buildex Stores - Your Premier Online Shopping Destination in Oman"
        description="Shop at Buildex Stores for a wide selection of electronics, gadgets, camping items, kids toys, and tools. Enjoy fast delivery across Oman and unbeatable deals and discounts. Experience seamless online shopping today!"
        keywords="online shopping in Oman, Buildex Stores, e-commerce, electronics, gadgets, camping items, kids toys, tools, best deals, discounts, delivery across Oman"
        openGraph={{
          title: 'Buildex Stores - Your Premier Online Shopping Destination in Oman',
          description:
            'Shop at Buildex Stores for a wide selection of electronics, gadgets, camping items, kids toys, and tools. Enjoy fast delivery across Oman and unbeatable deals and discounts. Experience seamless online shopping today!',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
        twitter={{
          title: 'Buildex Stores - Your Premier Online Shopping Destination in Oman',
          description:
            'Shop at Buildex Stores for a wide selection of electronics, gadgets, camping items, kids toys, and tools. Enjoy fast delivery across Oman and unbeatable deals and discounts. Experience seamless online shopping today!',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
      />
      <Home />
    </>
  );
}
