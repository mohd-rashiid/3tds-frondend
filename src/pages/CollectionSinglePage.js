import { useParams } from 'src/routes/hooks';

import CollectionDetailsView from 'src/sections/collection/view/collection-details-view';

export default function CollectionSinglePage() {
  const params = useParams();
  const { id } = params;

  return <CollectionDetailsView id={id} />;
}
