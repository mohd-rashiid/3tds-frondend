import { useParams } from 'src/routes/hooks';

import { ProductShopDetailsView } from 'src/sections/product/view';

// ----------------------------------------------------------------------

export default function ProductSinglePage() {
  const params = useParams();

  const { id } = params;

  return <ProductShopDetailsView id={id} />;
}
