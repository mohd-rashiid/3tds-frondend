import { useParams } from 'src/routes/hooks';

import BrandDetailsView from 'src/sections/brand/view/brand-details-view';

export default function BrandSinglePage() {
  const params = useParams();
  const { id } = params;

  return <BrandDetailsView id={id} />;
}
