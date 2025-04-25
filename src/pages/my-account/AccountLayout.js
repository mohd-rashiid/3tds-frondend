import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import StarIcon from '@mui/icons-material/Star';
import SendIcon from '@mui/icons-material/Send';
import { Box, Stack, Container } from '@mui/system';
import WidgetsIcon from '@mui/icons-material/Widgets';
import FavoriteIcon from '@mui/icons-material/Favorite';
import { Grid, Card, Tooltip, Typography, CircularProgress } from '@mui/material';

import { usePaths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';

import { colors } from 'src/utils/colors';
import Storage from 'src/utils/localStorage';

import { logOutUser } from 'src/server/slice/authentication';
// import goldLevel from 'src/assets/images/GoldLevel.png';
// import silverLevel from 'src/assets/images/SilvelLevel.png';
// import platinumLevel from 'src/assets/images/PlatinumLevel.png';
// import currentLoyality from 'src/assets/images/currentLoyality.png';
import { updateAccountTab } from 'src/server/slice/settingsSlice';
import { getProfileState, getSettingsState } from 'src/server/selectors/selector';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';

import MyAccountProfileDialog from 'src/sections/myAccount/account/accountPopup';

// ----------------------------------------------------------------------

export default function AccountLayout({ children }) {
  const { isMobile, screenWidth } = useScreenWidth();
  const pathname = usePathname();
  const location = useLocation();
  const navigate = useNavigate();
  const getText = useLocalizedText();
  const { enqueueSnackbar } = useSnackbar();
  const dispatch = useDispatch();
  const paths = usePaths();
  const route = useRouter();
  const isGuest = Storage.get('is_guest');
  const isOrderDetails = pathname.startsWith('/my-account/orders/');

  const { user, logoutLoading } = useSelector(getProfileState);
  const { accountTab } = useSelector(getSettingsState);

  const [openProfilePopup, setOpenProfilePopup] = useState(false);

  const handleLogOut = () => {
    dispatch(logOutUser({ enqueueSnackbar, dispatch, route, paths }));
  };

  useEffect(() => {
    const path = location?.search?.split('?tab=')[1];
    if (path) {
      dispatch(updateAccountTab(path));
    }
  }, [dispatch, location?.search]);

  const linkData = [
    { icon: <WidgetsIcon />, text: `${getText('orders')}`, path: 'orders' },
    {
      icon: <FavoriteIcon />,
      text: `${getText('wishlist')}`,
      path: 'wishlist',
    },
    { icon: <StarIcon />, text: `${getText('reviews')}`, path: 'reviews' },
    { icon: <SendIcon />, text: `${getText('address')}`, path: 'address' },

    // {
    //   icon: <LogoutIcon />,
    //   text: `${getText('logout')}`,
    //   path: '',
    //   onClick: handleLogOut,
    // },
  ];

  const handleOpenProfilePopup = () => {
    setOpenProfilePopup(true);
  };

  const getScreenValue = () => {
    if (isMobile) {
      return 0;
    }
    if (screenWidth < 900) {
      return 18;
    }
    if (screenWidth < 1200) {
      return 8;
    }
    return 0;
  };

  const handleClickTabView = (item) => {
    if (isOrderDetails) {
      navigate(`${paths.private.my_account.root}?tab=${item.path}`);
    } else {
      dispatch(updateAccountTab(item.path));
    }
  };

  return (
    <>
      {openProfilePopup && (
        <MyAccountProfileDialog setOpen={setOpenProfilePopup} open={openProfilePopup} />
      )}

      <Container maxWidth="xl">
        <Grid container spacing={2} p={isMobile ? 0 : 2} mt={getScreenValue()}>
          {/* old */}
          {/* <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
            <Stack
              p={1.5}
              gap={4}
              direction={screenWidth < 786 ? 'column' : 'row'}
             
              borderRadius="12px"

              sx={{ border: isMobile ? '' : '1px solid #e9e9e9' }}
            >
              <Stack direction="row" gap={2}>
                  <Image
                    alt="account-logo"
                    src="/assets/images/default/male.jpg"
                    sx={{}}
                    imageStyle={{
                      objectFit: 'cover',
                   
                      aspectRatio:.7/.5,
                      borderRadius: '10px',
                    }}
                  />
                <Stack 
                width="100%"
                 justifyContent="space-between" 
                py={1.5}
                >
                  <Stack 
                  >
                    <Typography variant="subtitle2">{getText('hello')},</Typography>
                    {isGuest ? (
                      <Typography variant="subtitle2">{getText('guest_user')}</Typography>
                    ) : (
                      <>
                        {user?.name ? (
                          <Stack
                            flexDirection={isMobile ? 'column' : 'row'}
                            alignItems={isMobile ? 'start' : 'center'}
                            spacing={1}
                          >
                            <Typography variant="subtitle2">{user?.name}</Typography>
                            <Tooltip title={getText('edit_profile')} arrow>
                              <Box
                                p={0}
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  borderRadius: '50%',
                                  cursor: 'pointer',
                               
                                }}
                              >
                                <Iconify
                                  width={10}
                                  icon="fluent:edit-16-filled"
                                  className="caption"
                                  onClick={handleOpenProfilePopup}
                                  sx={{ color: 'grey.500' }}
                                />
                              </Box>
                            </Tooltip>
                          </Stack>
                        ) : (
                          <Typography
                            variant="subtitle2"
                            onClick={handleOpenProfilePopup}
                            color="darkblue"
                            sx={{ textDecoration: 'underline', cursor: 'pointer' }}
                          >
                            {getText('edit_profile')}
                          </Typography>
                        )}
                      </>
                    )}
                    {user?.loyalty_point_balance > 0 && (
                      <Typography variant="caption">
                        {getText('level')}: {user?.loyalty_point_balance.toFixed(2)}
                      </Typography>
                    )}
                  </Stack>
                  {!isGuest && (
                    <Stack sx={{ alignItems: 'flex-start' }}>
                      <Stack gap={2} direction="row" justifyContent="end">
                        <Tooltip title={getText('logout')} arrow>
                          <Box
                            onClick={handleLogOut}
                            py={0.5}
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              borderRadius: '12px',
                              cursor: 'pointer',
                             
                              gap: '10px',
                            }}
                          >
                            <Typography variant="body2">{getText('logout')}</Typography>
                            <Iconify
                              width={18}
                              icon="mdi-light:logout"
                              className="caption"
                              onClick={handleOpenProfilePopup}
                              sx={{ color: colors.themeBlack }}
                            />
                          </Box>
                        </Tooltip>
                      </Stack>
                    </Stack>
                  )}
                </Stack>
              </Stack>
             
            </Stack>
          </Grid> */}
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12}>
            <Stack
              p={1.5}
              gap={2}
              px={isMobile ? 0 :''}
              direction={screenWidth < 786 ? 'column' : 'row'}
              justifyContent="space-between"
              alignItems={isMobile ? 'start' : 'center'}
              borderRadius="12px"

              sx={{ border: isMobile ? '' : '1px solid #e9e9e9' }}
            >
              <Stack direction="row" gap={2}>
                  <Image
                    alt="account-logo"
                    src="/assets/images/default/male.jpg"
                    sx={{}}
                    imageStyle={{
                      objectFit: 'cover',
                      // aspectRatio: screenWidth < 1200?'1 / .8':'1/1.1',
                      // height: '100px',
                      // width: '110px',
                      aspectRatio:.7/.5,
                      borderRadius: '10px',
                    }}
                  />
                <Stack 
                width="100%"
                 justifyContent="space-between" 
                // py={screenWidth < 1200?0:2}
                py={1.5}
                >
                  <Stack 
                  // mt={3}
                  >
                    <Typography variant="subtitle2">{getText('hello')},</Typography>
                    {isGuest ? (
                      <Typography variant="subtitle2">{getText('guest_user')}</Typography>
                    ) : (
                      <>
                        {user?.name ? (
                          <Stack
                            flexDirection={isMobile ? 'column' : 'row'}
                            alignItems={isMobile ? 'start' : 'center'}
                            spacing={1}
                          >
                            <Typography variant="subtitle2">{user?.name}</Typography>
                            <Tooltip title={getText('edit_profile')} arrow>
                              <Box
                                p={0}
                                sx={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  borderRadius: '50%',
                                  cursor: 'pointer',
                                  // '&:hover': {
                                  //   backgroundColor: 'grey.300',
                                  // },
                                }}
                              >
                                <Iconify
                                  width={10}
                                  icon="fluent:edit-16-filled"
                                  className="caption"
                                  onClick={handleOpenProfilePopup}
                                  sx={{ color: 'grey.500' }}
                                />
                              </Box>
                            </Tooltip>
                          </Stack>
                        ) : (
                          <Typography
                            variant="subtitle2"
                            onClick={handleOpenProfilePopup}
                            color="darkblue"
                            sx={{ textDecoration: 'underline', cursor: 'pointer' }}
                          >
                            {getText('edit_profile')}
                          </Typography>
                        )}
                      </>
                    )}
                    {user?.loyalty_point_balance > 0 && (
                      <Typography variant="caption">
                        {getText('level')}: {user?.loyalty_point_balance.toFixed(2)}
                      </Typography>
                    )}
                  </Stack>
                  {!isGuest && (
                    <Stack sx={{ alignItems: 'flex-start' }}>
                      <Stack gap={2} direction="row" justifyContent="end">
                        <Tooltip title={getText('logout')} arrow>
                          <Box
                            onClick={handleLogOut}
                            py={0.5}
                            // px={1.5}
                            sx={{
                              display: 'flex',
                              alignItems: 'center',
                              // justifyContent: 'center',
                              borderRadius: '12px',
                              cursor: 'pointer',
                              // '&:hover': {
                              //   backgroundColor: 'grey.300',
                              // },
                              gap: '10px',
                            }}
                          >
                            <Typography variant="body2">{getText('logout')}</Typography>
                            <Iconify
                              width={18}
                              icon="mdi-light:logout"
                              className="caption"
                              onClick={handleOpenProfilePopup}
                              sx={{ color: colors.themeBlack }}
                            />
                          </Box>
                        </Tooltip>
                      </Stack>
                    </Stack>
                  )}
                </Stack>
              </Stack>
              {/* <Grid container spacing={2} justifyContent='end'>
                <Grid item md={2.5} xs={6}>
                  <Image
                    alt="current loyality"
                    src={currentLoyality}
                    sx={{}}
                    imageStyle={{
                      objectFit: 'cover',
                      height: '100%',
                      width: 'auto',
                      borderRadius: '10px',
                    }}
                  />
                </Grid>
                <Grid item md={2.5} xs={6}>
                  <Image
                    alt="silver level"
                    src={silverLevel}
                    sx={{}}
                    imageStyle={{
                      objectFit: 'cover',
                      height: '100%',
                      width: '100%',
                      borderRadius: '10px',
                    }}
                  />
                </Grid>
                <Grid item md={2.5} xs={6}>
                  <Image
                    alt="gold level"
                    src={goldLevel}
                    sx={{}}
                    imageStyle={{
                      objectFit: 'cover',
                      height: '100%',
                      width: '100%',
                      borderRadius: '10px',
                    }}
                  />
                </Grid>
                <Grid item md={2.5} xs={6}>
                  <Image
                    alt="platinum level"
                    src={platinumLevel}
                    sx={{}}
                    imageStyle={{
                      objectFit: 'cover',
                      height: '100%',
                      width: '100%',
                      borderRadius: '10px',
                    }}
                  />
                </Grid>
              </Grid> */}
              {/* <Grid container spacing={2} justifyContent="end">
                {[currentLoyality, silverLevel, goldLevel, platinumLevel].map((imgSrc, index) => (
                  <Grid item key={index} md={2.5} letterSpacing={2.5} xs={6}>
                    <Box
                      sx={{
                        // position: 'relative',
                        width: '100%',
                        aspectRatio: '187 / 143',
                        borderRadius: '10px',
                        overflow: 'hidden',
                      }}
                    >
                      <Image
                        alt={`loyalty-image-${index}`}
                        src={imgSrc}
                        sx={{
                          // position: 'absolute',
                          // top: 0,
                          // left: 0,
                          width: '100%',
                          height: '100%',
                        }}
                        imageStyle={{
                          objectFit: 'cover',
                          // width: '100%',
                          height: '100%',
                        }}
                      />
                    </Box>
                  </Grid>
                ))}
              </Grid> */}
            </Stack>
          </Grid>
          <Grid
            item
            xs={12}
            sm={12}
            md={2.5}
            lg={3}
            xl={3}
            sx={{ borderTop: isMobile ? '1px solid #f4f3f3' : '' }}
          >
            {isMobile ? (
              <Stack
                direction="row"
                alignItems="center"
                justifyContent="space-between"
                spacing={0}
                sx={{ border: '1px solid #E5E5E5', borderRadius: '12px', padding: '10px' }}
              >
                {linkData?.map((item, index) => (
                  <Box
                    sx={{
                      color: accountTab === item.path ? 'white' : 'text.disabled',
                      borderRadius: '12px',
                    }}
                    key={index}
                    onClick={() => handleClickTabView(item)}
                  >
                    <Card
                      sx={{
                        borderRadius: '12px',
                        p: '8px 12px',
                        boxShadow: 'unset',
                        justifyContent: 'space-between',
                        display: 'flex',
                        backgroundColor: accountTab === item.path ? '#2875f026' : '',
                        '&:hover': {
                          backgroundColor: '#2875f026',
                          color: colors.themePrimary,
                        },
                        color: accountTab === item.path ? colors.themePrimary : 'text.disabled',
                      }}
                    >
                      <Stack
                        direction="column"
                        spacing={0.5}
                        alignItems="center"
                        justifyContent="center"
                      >
                        {item.icon}
                        <Typography
                          sx={{
                            '&:hover': { color: colors.themePrimary },
                          }}
                          variant="body2"
                        >
                          {item.text}
                        </Typography>

                        {item.text === `${getText('logout')}` && logoutLoading && (
                          <CircularProgress size={16} sx={{ marginLeft: 1 }} />
                        )}
                      </Stack>
                    </Card>
                  </Box>
                ))}
              </Stack>
            ) : (
              <Card
                sx={{
                  borderRadius: '12px',
                  boxShadow: 'none',
                  border: '1px solid rgba(229, 229, 229, 0.50)',
                }}
              >
                {linkData?.map((item, index) => (
                  <Box
                    sx={{
                      cursor: 'pointer',
                      color: accountTab === item.path ? 'white' : 'text.disabled',
                    }}
                    key={index}
                    onClick={() => handleClickTabView(item)}
                  >
                    <Stack
                      p={2}
                      direction="row"
                      spacing={3}
                      color={accountTab === item.path ? colors.themePrimary : 'text.disabled'}
                      sx={{
                        borderBottom: '1px solid #f4f3f3',
                        // backgroundColor: accountTab === item.path ? colors.themeSecondary : '',
                        '&:hover': { color: colors.themePrimary },
                      }}
                    >
                      {item.icon}
                      <Typography
                        sx={
                          {
                            // '&:hover': { color: 'white' },
                          }
                        }
                      >
                        {item.text}
                      </Typography>
                      {item.text === `${getText('logout')}` && logoutLoading && (
                        <CircularProgress size={16} sx={{ marginLeft: 1 }} />
                      )}
                    </Stack>
                  </Box>
                ))}
              </Card>
            )}
          </Grid>
          <Grid item xs={12} sm={12} md={9} lg={9} xl={9}>
            <Stack width="100%" sx={{ minHeight: '70vh' }} pb={2} pl={isMobile ? 0 : 1.5}>
              {children}
            </Stack>
          </Grid>
        </Grid>
      </Container>
    </>
  );
}

AccountLayout.propTypes = {
  children: PropTypes.node,
};
