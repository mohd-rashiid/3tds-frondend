import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useParams, usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { useLocales } from 'src/locales';
import { frontEndUrl } from 'src/server/http';
import { fetchSEO } from 'src/server/slice/settingsSlice';
import { getSettingsState } from 'src/server/selectors/selector';

import CollectionDetailsView from 'src/sections/collection/view/collection-details-view';

export default function CollectionSinglePage() {
  const params = useParams();
  const { id } = params;
  const dispatch = useDispatch();

  const { currentLang } = useLocales();

  const { SEOData } = useSelector(getSettingsState);

  useEffect(() => {
    const credentials = {
      state: { module: 'COLLECTION', module_name: id },
    };

    dispatch(fetchSEO(credentials));
  }, [dispatch, id]);

  const languageKey = currentLang.value === 'ar' ? 'arabic' : 'english';

  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title={SEOData?.title?.[languageKey] || 'Top Categories'}
        description={SEOData?.description?.[languageKey]}
        openGraph={{
          title: SEOData?.og_tag_title?.[languageKey] || 'Top Categories',
          description: SEOData?.og_tag_description?.[languageKey],
          images: SEOData?.og_tag_image,
        }}
        twitter={{
          title: SEOData?.title?.[languageKey] || 'Top Categories',
          description: SEOData?.og_tag_description?.[languageKey],
          image: SEOData?.og_tag_image,
        }}
      />
      <CollectionDetailsView id={id} />
    </>
  );
}
