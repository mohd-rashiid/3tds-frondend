import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { Box } from '@mui/material';

import { useParams, usePathname } from 'src/routes/hooks';

import { useScreenWidth } from 'src/hooks/useScreenWidth';

import MetaHead from 'src/utils/metaHead';

import { useLocales } from 'src/locales';
import { frontEndUrl } from 'src/server/http';
import { fetchSEO } from 'src/server/slice/settingsSlice';
import { getSettingsState, getCategoriesState } from 'src/server/selectors/selector';

import TopSlider from 'src/sections/home/top-slider';
import CategorySingleView from 'src/sections/category/view/category-detail-view';

export default function CategorySinglePage() {
  const params = useParams();
  const dispatch = useDispatch();
  const { id } = params;
  const { currentLang } = useLocales();
  const { isMobile } = useScreenWidth();

  const { SEOData } = useSelector(getSettingsState);

  const { categoryDetails } = useSelector(getCategoriesState);

  useEffect(() => {
    const credentials = {
      state: { module: 'CATEGORY', module_name: id },
    };

    dispatch(fetchSEO(credentials));
  }, [dispatch, id]);

  const languageKey = currentLang.value === 'ar' ? 'arabic' : 'english';

  const path = usePathname();
  const canonicalUrl = frontEndUrl + path;
  return (
    <>
      <MetaHead
        canonical={canonicalUrl}
        title={SEOData?.title?.[languageKey] || categoryDetails?.name?.[languageKey]}
        description={
          SEOData?.description?.[languageKey] || categoryDetails?.description?.[languageKey]
        }
        openGraph={{
          title: SEOData?.og_tag_title?.[languageKey] || categoryDetails?.name?.[languageKey],
          description:
            SEOData?.og_tag_description?.[languageKey] ||
            categoryDetails?.description?.[languageKey],
          images: SEOData?.og_tag_image || categoryDetails?.logo,
        }}
        twitter={{
          title: SEOData?.title?.[languageKey] || categoryDetails?.name?.[languageKey],
          description: SEOData?.og_tag_description?.[languageKey],
          image: SEOData?.og_tag_image || categoryDetails?.logo,
        }}
      />
      {!isMobile && (
        <Box px={3} pt={1} pb={0}>
          <TopSlider />
        </Box>
      )}
      <CategorySingleView params={id} />
    </>
  );
}
