import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
// import MenuIcon from '@mui/icons-material/Menu';
import { Box, InputBase } from '@mui/material';

import { paths } from 'src/routes/paths';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useValidateCache } from 'src/hooks/useValidateCache';

import { colors } from 'src/utils/colors';

import { useLocales, useTranslate } from 'src/locales';
import { getCategoriesState } from 'src/server/selectors/selector';
import { fetchCategoriesByHierarchy } from 'src/server/slice/categorySlice';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';
import OspLink from 'src/components/link/osp-link';

import NavMobile from './nav/mobile';
import NavCurrency from './nav/desktop/nav-currency';

// ----------------------------------------------------------------------

export default function MobileHeader() {
  const { currentLang } = useLocales();
  const { onChangeLang } = useTranslate();
  const { screenWidth } = useScreenWidth();
  const dispatch = useDispatch();
  const getText = useLocalizedText();

  const { categoriesByHierarchy: serverCategoriesByHierarchy } = useSelector(getCategoriesState);
  const cache = useSelector((state) => state.categories.cache);
  const cachedCategoryHierarchy = cache?.categoriesByHierarchy;
  const isCacheValid = useValidateCache(cachedCategoryHierarchy?.cachedTime);

  const categoriesByHierarchy =
    cachedCategoryHierarchy && isCacheValid ? cachedCategoryHierarchy : serverCategoriesByHierarchy;

  const nestedCategory = categoriesByHierarchy?.categories;

  const handleChangeLang = useCallback(
    (newLang) => {
      onChangeLang(newLang);
    },
    [onChangeLang]
  );

  useEffect(() => {
    if (!cachedCategoryHierarchy && !isCacheValid) {
      const credentials = {
        page: 1,
        search: '',
        limit: 10,
        state: {},
      };
      dispatch(fetchCategoriesByHierarchy(credentials));
    }
  }, [cachedCategoryHierarchy, dispatch, isCacheValid]);

  return (
    <Box sx={{ backgroundColor: '#232B35' }} py={2} px={2} width="100%">
      <Stack
        direction={screenWidth < 366 ? 'column' : 'row'}
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Box>
          <OspLink href={paths.public.home} sx={{ display: 'contents' }}>
            <Image
              alt="buildex-logo"
              src="/assets/images/logs/logo.png"
              disabledEffect
              sx={{ borderRadius: 1, maxWidth: screenWidth <= 400 ? 220 : 235, maxHeight: 40 }}
            />
          </OspLink>
        </Box>

        <Stack direction="row" alignItems="center">
          <NavCurrency />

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
        <OspLink
          href={paths.public.search}
          sx={{ width: '85%', '&:hover': { textDecoration: 'none' } }}
        >
          <Stack direction="row" alignItems="center">
            <InputBase
              fullWidth
              placeholder={getText('search_for_products')}
              inputProps={{
                sx: { typography: 'p' },
              }}
              endAdornment={
                <Iconify
                  icon="uil:search"
                  sx={{ color: colors.themeSecondary, height: '25px', width: '25px' }}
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
        <NavMobile data={nestedCategory} />
        {/* <MenuIcon fontSize="large" sx={{ color: 'white' }} /> */}
      </Stack>
    </Box>
  );
}

// <AppBar sx={{ backgroundColor: '#232B35' }}>
//   <Toolbar
//     className="header-scroll"
//     disableGutters
//     sx={{
//       height: {
//         xs: HEADER.H_MOBILE,
//         md: HEADER.H_DESKTOP,
//       },
//       transition: theme.transitions.create(['height'], {
//         easing: theme.transitions.easing.easeInOut,
//         duration: theme.transitions.duration.shorter,
//       }),
//       ...(offsetTop && {
//         height: {
//           md: HEADER.H_DESKTOP_OFFSET,
//         },
//       }),
//     }}
//   >
//     <Stack direction="row" justifyContent="space-between">
//       <Badge
//         sx={{
//           [`& .${badgeClasses.badge}`]: {
//             top: 8,
//             right: -16,
//           },
//         }}
//       >
//         <Logo />
//       </Badge>
//       <Stack
//         sx={{ color: '#fff', display: 'flex', alignItems: 'center' }}
//         flexDirection="row"
//         gap={1.5}
//       >
//         <NavCurrency />

//         {currentLang?.value === 'en' ? (
//           <Button variant="text" onClick={() => handleChangeLang('ar')}>
//             العربية
//           </Button>
//         ) : (
//           <Button variant="text" onClick={() => handleChangeLang('en')}>
//             English
//           </Button>
//         )}
//       </Stack>
//     </Stack>
//     <Container maxWidth="xl" sx={{ height: 1, display: 'flex', alignItems: 'center' }}>
//       <Badge
//         sx={{
//           [`& .${badgeClasses.badge}`]: {
//             top: 8,
//             right: -16,
//           },
//         }}
//       >
//         <Logo />
//       </Badge>

//       <Stack
//         sx={{
//           flexGrow: 1,
//           flexDirection: 'row',
//           alignItems: 'center',
//           justifyContent: 'center',
//           mx: 4,
//         }}
//       >
//         <Searchbar />
//         <IconButton
//           sx={{
//             backgroundColor: colors.themeSecondary,
//             borderRadius: '4px',
//             height: '44px',
//             width: '44px',
//             '&:hover': {
//               backgroundColor: colors.themeSecondary,
//             },
//           }}
//         >
//           <Iconify icon="uil:search" sx={{ color: '#fff', height: '25px', width: '25px' }} />
//         </IconButton>
//       </Stack>

//       <Stack
//         sx={{ color: '#fff', display: 'flex', alignItems: 'center' }}
//         flexDirection="row"
//         gap={1.5}
//       >
//         <NavCurrency />

//         {currentLang?.value === 'en' ? (
//           <Button variant="text" onClick={() => handleChangeLang('ar')}>
//             العربية
//           </Button>
//         ) : (
//           <Button variant="text" onClick={() => handleChangeLang('en')}>
//             English
//           </Button>
//         )}
//       </Stack>

//       <Stack
//         mx={2}
//         alignItems="center"
//         sx={{ color: '#fff' }}
//         direction={{ xs: 'row', md: 'row' }}
//         spacing={1}
//       >
//         <IconButton sx={{ borderRadius: '4px', color: '#fff', cursor: 'pointer' }}>
//           <Typography
//             variant="subtitle1"
//             sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}
//           >
//             <PersonRoundedIcon width={12} height={12} fontSize="small" sx={{ mr: 1 }} />{' '}
//             {getText('login')}{' '}
//           </Typography>
//         </IconButton>

//         <IconButton>
//           <ShoppingCartOutlinedIcon sx={{ color: '#fff' }} fontSize="small" />
//         </IconButton>

//         {!mdUp && <NavMobile data={navConfig} />}
//       </Stack>
//     </Container>
//   </Toolbar>

//   {offsetTop && <HeaderShadow />}
// </AppBar>
