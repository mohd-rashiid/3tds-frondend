import { useParams } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import CategorySingleView from 'src/sections/category/view/category-detail-view';

export default function CategorySinglePage() {
  const params = useParams();
  const { id } = params;

  return (
    <>
      <MetaHead />

      <CategorySingleView params={id} />
    </>
  );
}
