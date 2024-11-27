import { paths } from 'src/routes/paths';

import { useLocales } from 'src/locales';

export const useProductPathname = (productData) => {
  const formattedName = productData?.name?.english.replace(/ /g, '-');
  const productUrl = productData?.url;
  const { currentLang } = useLocales();

  const productRoute = `${paths.public.productView(productUrl || formattedName)}?lang=${
    currentLang?.value
  }`;

  return {
    productRoute,
  };
};
