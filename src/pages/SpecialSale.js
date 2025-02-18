import { Box } from '@mui/material';

import { usePathname } from 'src/routes/hooks';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import MetaHead from 'src/utils/metaHead';

import { frontEndUrl } from 'src/server/http';

import TopSlider from 'src/sections/home/top-slider';
import SpecialSaleListView from 'src/sections/specialSale/specialSaleList/special-sale-list';

export default function SpecialSalePage() {
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  const { isMobile } = useScreenWidth();

  return (
    <>
      <MetaHead
        canonical={canonicalUrl}
        title="Deals"
        description="Browse and shop a wide variety of top brands available on Buildex. Get the best deals on quality products!"
        keywords=""
        openGraph={{
          title: 'Deals',
          description: 'Browse top brands and find the best deals on quality products at Buildex.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
        twitter={{
          title: 'Deals',
          description: 'Browse top brands and find the best deals on quality products at Buildex.',
          image: {
            url: '/assets/images/logs/favIcon.png',
          },
        }}
      />
      {!isMobile && (
        <Box px={3} pt={1} pb={2}> 
          <TopSlider />
        </Box>
      )}

      <SpecialSaleListView />
    </>
  );
}
