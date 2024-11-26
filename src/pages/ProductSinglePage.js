import { useParams } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { ProductShopDetailsView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export default function ProductSinglePage() {
  const params = useParams();

  const { id } = params;

  return (
    <>
      <MetaHead />
      <ProductShopDetailsView id={id} />
    </>
  );
}
