import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

import { useParams } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { fetchSEO } from 'src/server/slice/settingsSlice';

import BrandDetailsView from 'src/sections/brand/view/brand-details-view';

export default function BrandSinglePage() {
  const dispatch = useDispatch();
  const params = useParams();
  const { id } = params;

  // const { SEOData } = useSelector(getSettingsState);

  useEffect(() => {
    const credentials = {
      state: { module: 'BRAND', module_name: id },
    };

    dispatch(fetchSEO(credentials));
  }, [dispatch, id]);

  return (
    <>
      <MetaHead />
      <BrandDetailsView id={id} />
    </>
  );
}
