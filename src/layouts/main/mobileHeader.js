import { useCallback } from 'react';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Box, InputBase, IconButton } from '@mui/material';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';

import { usePaths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';

import { colors } from 'src/utils/colors';

import { useLocales, useTranslate } from 'src/locales';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import OspLink from 'src/components/link/osp-link';

import NavMobile from './nav/mobile';
import Searchbar from '../common/searchbar';
// import NavCurrency from './nav/desktop/nav-currency';

// ----------------------------------------------------------------------

export default function MobileHeader() {
  const { currentLang } = useLocales();
  const { onChangeLang } = useTranslate();
  const { screenWidth, isMobile } = useScreenWidth();
  const rtl = useLayoutStyle();

  // const dispatch = useDispatch();
  const getText = useLocalizedText();
  const path = usePathname();
  const paths = usePaths();
  const router = useRouter();
  // console.log(path);
  // console.log(paths.public.search)
  // const { categoriesByHierarchy: serverCategoriesByHierarchy } = useSelector(getCategoriesState);

  // const categoriesByHierarchy = serverCategoriesByHierarchy;

  // const nestedCategory = categoriesByHierarchy?.categories;

  // useEffect(() => {
  //   const credentials = {
  //     page: 1,
  //     search: '',
  //     limit: 10,
  //     state: {},
  //   };
  // dispatch(fetchCategoriesByHierarchyHome(credentials));
  // }, [dispatch]);

  const handleChangeLang = useCallback(
    (newLang) => {
      onChangeLang(newLang);
    },
    [onChangeLang]
  );

  const handleBack = () => {
    router.back();
  };

  return (
    <Box
      sx={{ backgroundColor: '#243f53', zIndex: 15, position: 'fixed' }}
      py={2}
      px={2}
      width="100%"
    >
      <Stack
        direction={screenWidth < 366 ? 'column' : 'row'}
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Box pb={1}>
          <OspLink href={paths.public.home} sx={{ display: 'contents' }}>
            <Image
              alt="logo"
              src="/assets/images/logs/logo.webp"
              disabledEffect
              sx={{
                borderRadius: 1,
                width: '170px',
                maxWidth: screenWidth <= 400 ? 220 : 180,
                maxHeight: 40,
              }}
            />
          </OspLink>
        </Box>

        <Stack direction="row" alignItems="center">
          {/* <NavCurrency /> */}

          {currentLang?.value === 'en' ? (
            <Button
              variant="text"
              sx={{ fontSize: 14, color: '#fff' }}
              onClick={() => handleChangeLang('ar')}
            >
              العربية
            </Button>
          ) : (
            <Button
              variant="text"
              sx={{ fontSize: 14, color: '#fff' }}
              onClick={() => handleChangeLang('en')}
            >
              English
            </Button>
          )}
        </Stack>
      </Stack>
      <Stack direction="row" alignItems="center" spacing={1.5}>
        {path === '/products' ? (
          <Stack
            sx={{
              flexGrow: 1,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              // mx: 4,
            }}
          >
            <Searchbar />
          </Stack>
        ) : (
          <>
            {rtl
              ? path !== '/ar/' && (
                  <IconButton onClick={handleBack}>
                    <ArrowForwardIosIcon size={20} sx={{ color: 'grey' }} />
                  </IconButton>
                )
              : path !== '/' && (
                  <IconButton onClick={handleBack}>
                    <ArrowBackIosNewIcon size={20} sx={{ color: 'grey' }} />
                  </IconButton>
                )}
            <OspLink
              href={paths.public.search}
              sx={{ width: '85%', '&:hover': { textDecoration: 'none' } }}
            >
              <Stack direction="row" alignItems="center">
                <InputBase
                  fullWidth
                  className="search_for_products"
                  placeholder={getText('search_for_products')}
                  inputProps={{
                    sx: { typography: 'p' },
                  }}
                  // startAdornment={
                  //   path !== '/' && (
                  //     <InputAdornment position="start">
                  //       <ArrowBackIcon
                  //         sx={{
                  //           color: 'grey',
                  //           height: '20px',
                  //           width: '20px',
                  //           cursor: 'pointer',
                  //         }}
                  //         onClick={handleBack}
                  //       />
                  //     </InputAdornment>
                  //   )
                  // }
                  endAdornment={
                    <Iconify
                      icon="uil:search"
                      sx={{
                        color: colors.themeSecondary,
                        height: isMobile ? '20px' : '25px',
                        width: isMobile ? '20px' : '25px',
                      }}
                    />
                  }
                  sx={{
                    backgroundColor: '#fff',
                    borderRadius: '4px',
                    padding: '7px 10px',
                    height: '35px',
                  }}
                />
              </Stack>
            </OspLink>
          </>
        )}

        <NavMobile />
      </Stack>
    </Box>
  );
}
