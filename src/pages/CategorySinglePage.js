import { useParams } from 'src/routes/hooks';

import CategorySingleView from 'src/sections/category/view/category-detail-view';

export default function CategorySinglePage() {
  const params = useParams();
  const { id } = params;

  return <CategorySingleView params={id} />;
}
