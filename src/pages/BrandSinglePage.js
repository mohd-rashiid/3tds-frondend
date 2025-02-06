import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { useParams, usePathname } from 'src/routes/hooks';

import MetaHead from 'src/utils/metaHead';

import { useLocales } from 'src/locales';
import { frontEndUrl } from 'src/server/http';
import { fetchSEO } from 'src/server/slice/settingsSlice';
import { getBrandState, getSettingsState } from 'src/server/selectors/selector';

import BrandDetailsView from 'src/sections/brand/view/brand-details-view';

export default function BrandSinglePage() {
  const dispatch = useDispatch();
  const params = useParams();
  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;

  const { currentLang } = useLocales();
  const { id } = params;

  const { SEOData } = useSelector(getSettingsState);

  const { brandSingleView } = useSelector(getBrandState);

  useEffect(() => {
    const credentials = {
      state: { module: 'BRAND', module_name: id },
    };

    dispatch(fetchSEO(credentials));
  }, [dispatch, id]);

  const languageKey = currentLang.value === 'ar' ? 'arabic' : 'english';

  return (
    <>
      <MetaHead
        canonicalUrl={canonicalUrl}
        title={SEOData?.title?.[languageKey] || brandSingleView?.name?.[languageKey]}
        description={
          SEOData?.description?.[languageKey] || brandSingleView?.description?.[languageKey]
        }
        openGraph={{
          title: SEOData?.og_tag_title?.[languageKey] || brandSingleView?.name?.[languageKey],
          description:
            SEOData?.og_tag_description?.[languageKey] ||
            brandSingleView?.description?.[languageKey],
          images: SEOData?.og_tag_image || brandSingleView?.logo,
        }}
        twitter={{
          title: SEOData?.title?.[languageKey] || brandSingleView?.name?.[languageKey],
          description:
            SEOData?.og_tag_description?.[languageKey] ||
            brandSingleView?.description?.[languageKey],
          image: SEOData?.og_tag_image || brandSingleView?.logo,
        }}
      />
      <BrandDetailsView id={id} />
    </>
  );
}
