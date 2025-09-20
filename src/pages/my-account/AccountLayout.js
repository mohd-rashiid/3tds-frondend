import PropTypes from 'prop-types';
import { useSnackbar } from 'notistack';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation } from 'swiper/modules';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import React, { useRef, useState, useEffect } from 'react';

import StarIcon from '@mui/icons-material/Star';
import SendIcon from '@mui/icons-material/Send';
import { Box, Stack, Container } from '@mui/system';
import WidgetsIcon from '@mui/icons-material/Widgets';
import FavoriteIcon from '@mui/icons-material/Favorite';
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded';
import KeyboardArrowLeftRoundedIcon from '@mui/icons-material/KeyboardArrowLeftRounded';
import { Grid, Card, Tooltip, Typography, IconButton, CircularProgress } from '@mui/material';

import { usePaths } from 'src/routes/paths';
import { useRouter, usePathname } from 'src/routes/hooks';

import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';

import { colors } from 'src/utils/colors';
import Storage from 'src/utils/localStorage';

import { fetchUser } from 'src/server/slice/userSlice';
import { logOutUser } from 'src/server/slice/authentication';
import { fetchLoyalty } from 'src/server/slice/cartOrderSlice';
import { updateAccountTab } from 'src/server/slice/settingsSlice';
import { getOrderState, getProfileState, getSettingsState } from 'src/server/selectors/selector';

import Image from 'src/components/image';
import Iconify from 'src/components/iconify';

import MyAccountProfileDialog from 'src/sections/myAccount/account/accountPopup';

// ----------------------------------------------------------------------

export default function AccountLayout({ children }) {
  const rtl = useLayoutStyle();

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
  // console.log('user', user);
  const { accountTab } = useSelector(getSettingsState);

  const [openProfilePopup, setOpenProfilePopup] = useState(false);
  const [showPrevArrow, setShowPrevArrow] = useState(false);
  const [showNextArrow, setShowNextArrow] = useState(false);
  const swiperRef = useRef(null);

  const updateArrowVisibility = (swiper) => {
    // console.log(swiper);
    setShowPrevArrow(swiper.activeIndex > 0);
    setShowNextArrow(!swiper.isEnd);
  };

  const handleLogOut = () => {
    dispatch(logOutUser({ enqueueSnackbar, dispatch, route, paths }));
  };
  const { loyaltyList } = useSelector(getOrderState);

  useEffect(() => {
    dispatch(fetchLoyalty());
  }, [dispatch]);

  useEffect(() => {
    dispatch(fetchUser({ ignoreCache: true }));
  }, [dispatch]);

  const currentUid = user?.current_loyalty_level?.uid;
  const levels = loyaltyList?.loyaltyLevels || [];

  const currentIndex = levels.findIndex((item) => item.uid === currentUid);

  const [futureLevels, setFutureLevels] = useState([]);
  useEffect(() => {
    if (loyaltyList?.loyaltyLevels && user?.current_loyalty_level?.uid) {
      const currentIndexs = loyaltyList.loyaltyLevels.findIndex(
        (item) => item.uid === user?.current_loyalty_level.uid
      );
      const rest = currentIndexs !== -1 ? loyaltyList.loyaltyLevels.slice(currentIndexs) : [];
      setFutureLevels(rest);
    }
  }, [currentIndex, loyaltyList, user?.current_loyalty_level]);

  useEffect(() => {
    if (swiperRef?.current) {
      updateArrowVisibility(swiperRef.current);
    }
  }, [futureLevels]);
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

  // console.log('all list loyalty>>>>', loyaltyList?.loyaltyLevels);
  // console.log('userLoyalty>>>', user?.current_loyalty_level);
  // console.log('futureLevels>>>>>', futureLevels);
  const cardCarousal = (
    <Swiper
      // loop
      autoplay={false}
      modules={[Navigation, Autoplay]}
      navigation={{
        prevEl: '.custom_prev_i1',
        nextEl: '.custom_next_i1',
      }}
      spaceBetween={10}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        updateArrowVisibility(swiper);
      }}
      onSlideChange={(swiper) => updateArrowVisibility(swiper)}
      className="custom-class position-relative account-layout-swiper"
      // slidesPerView={2.2}
      pagination={{ clickable: true }}
      breakpoints={{
        0: { slidesPerView: 1.4 },
        450: { slidesPerView: 3 },
        600: { slidesPerView: 3 },
        960: { slidesPerView: 3 },
        1029: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      }}
      style={{
        padding: isMobile ? '0px 0px 0px 13px' : '0px 0px 0px 10px',
        position: 'relative',
        width: '100%',
      }}
    >
      {/* <SwiperSlide style={{
          position:"fixed",
          zIndex:1
         }}>
            <Image 
              alt="loyaltySlide"
              src={futureLevels[0]?.card_bg_image?.url}
              sx={{
                width: '100%',
                // position: index === 0 ? 'sticky' : 'absolute',
                // right: index === 0 ? '41px' : '-10px',
                // zIndex: index === 0 ? 10 : 50,
                borderRadius: '10px',
              }}
              imageStyle={{
                width: '100%',
                height: '100%',
                borderRadius: '10px',
              }}
            />
          </SwiperSlide> */}

      {futureLevels?.map((level, index) => (
        <SwiperSlide key={index}>
          <Image
            alt="loyaltySlide"
            src={level?.card_bg_image?.url}
            sx={{
              width: '100%',
              filter: index === 0 ? 'none' : 'grayscale(1)',
              // position: index === 0 ? 'sticky' : 'absolute',
              // right: index === 0 ? '41px' : '-10px',
              // zIndex: index === 0 ? 10 : 50,
              borderRadius: '10px',
            }}
            imageStyle={{
              width: '100%',
              height: '100%',
              borderRadius: '10px',
            }}
          />
        </SwiperSlide>
      ))}
      {isMobile && showPrevArrow && (
        <IconButton
          sx={{
            position: 'absolute',
            top: '50%',
            // right: '10px',
            left: '10px',
            zIndex: 9,
            transform: 'translateY(-50%)',
            color: colors.themeSecondary,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            backgroundColor: 'white',
            ':hover': {
              color: colors.themeSecondary,
              backgroundColor: 'white',
            },
          }}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          {rtl ? <ChevronRightRoundedIcon /> : <KeyboardArrowLeftRoundedIcon />}
        </IconButton>
      )}
      {isMobile && showNextArrow && (
        <IconButton
          onClick={() => swiperRef.current?.slideNext()}
          sx={{
            position: 'absolute',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            top: '50%',
            // left: '10px',
            right: '10px',
            color: colors.themeSecondary,
            backgroundColor: 'white',
            zIndex: 9,
            transform: 'translateY(-50%)',
            ':hover': {
              color: colors.themeSecondary,
              backgroundColor: 'white',
            },
          }}
        >
          {rtl ? <KeyboardArrowLeftRoundedIcon /> : <ChevronRightRoundedIcon />}
        </IconButton>
      )}
    </Swiper>
  );
  const inactiveCardCarousal = (
    <Swiper
      // loop
      autoplay={false}
      modules={[Navigation, Autoplay]}
      navigation={{
        prevEl: '.custom_prev_i1',
        nextEl: '.custom_next_i1',
      }}
      spaceBetween={10}
      onSwiper={(swiper) => {
        swiperRef.current = swiper;
        updateArrowVisibility(swiper);
      }}
      onSlideChange={(swiper) => updateArrowVisibility(swiper)}
      className="custom-class position-relative account-layout-swiper"
      // slidesPerView={2.2}
      pagination={{ clickable: true }}
      breakpoints={{
        0: { slidesPerView: 1.4 },
        450: { slidesPerView: 3 },
        600: { slidesPerView: 3 },
        960: { slidesPerView: 3 },
        1029: { slidesPerView: 3 },
        1280: { slidesPerView: 4 },
      }}
      style={{
        padding: isMobile ? '0px 0px 0px 13px' : '0px 0px 0px 10px',
        position: 'relative',
      }}
    >
      {loyaltyList?.loyaltyLevels?.map((level, index) => (
        <SwiperSlide key={index}>
          <Image
            alt="loyaltySlide"
            src={level?.card_bg_image?.url}
            sx={{
              width: '100%',
              filter: 'grayscale(1)',
              // position: index === 0 ? 'sticky' : 'absolute',
              // right: index === 0 ? '41px' : '-10px',
              // zIndex: index === 0 ? 10 : 50,
              borderRadius: '10px',
            }}
            imageStyle={{
              width: '100%',
              height: '100%',
              borderRadius: '10px',
            }}
          />
        </SwiperSlide>
      ))}
      {isMobile && showPrevArrow && (
        <IconButton
          sx={{
            position: 'absolute',
            top: '50%',
            // right: '10px',
            left: '10px',
            zIndex: 9,
            transform: 'translateY(-50%)',
            color: colors.themeSecondary,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            backgroundColor: 'white',
            ':hover': {
              color: colors.themeSecondary,
              backgroundColor: 'white',
            },
          }}
          onClick={() => swiperRef.current?.slidePrev()}
        >
          {rtl ? <ChevronRightRoundedIcon /> : <KeyboardArrowLeftRoundedIcon />}
        </IconButton>
      )}
      {isMobile && showNextArrow && (
        <IconButton
          onClick={() => swiperRef.current?.slideNext()}
          sx={{
            position: 'absolute',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            top: '50%',
            // left: '10px',
            right: '10px',
            color: colors.themeSecondary,
            backgroundColor: 'white',
            zIndex: 9,
            transform: 'translateY(-50%)',
            ':hover': {
              color: colors.themeSecondary,
              backgroundColor: 'white',
            },
          }}
        >
          {rtl ? <KeyboardArrowLeftRoundedIcon /> : <ChevronRightRoundedIcon />}
        </IconButton>
      )}
    </Swiper>
  );
  return (
    <>
      {openProfilePopup && (
        <MyAccountProfileDialog setOpen={setOpenProfilePopup} open={openProfilePopup} />
      )}

      <Container maxWidth="xl">
        <Grid container spacing={2} p={isMobile ? 0 : 2} mt={getScreenValue()}>
          <Grid item xs={12} sm={12} md={12} lg={12} xl={12} className="account-layout-swiper">
            <Stack
              px={!isMobile && 1.5}
              gap={isMobile ? 2 : 8}
              py={isMobile ? 0 : 1}
              // px={isMobile ? 0 : ''}
              direction={screenWidth < 786 ? 'column' : 'row'}
              justifyContent="start"
              alignItems={isMobile ? 'start' : 'center'}
              borderRadius={!isMobile && '12px'}
              sx={{
                border: isMobile ? '' : '1px solid #e9e9e9',
                borderBottom: isMobile && '1px solid #f4f3f3',
                mb: isMobile ? 2 : '',
              }}
            >
              <Stack
                direction="column"
                gap={1}
                className="test"
                width={isMobile ? '100%' : 'auto'}
                minWidth="250px"
                ml={1}
                justifyContent="space-between"
                minHeight={isMobile ? 'auto' : '140px'}
              >
                <Stack alignItems="center" gap={1} justifyContent="start" direction="row">
                  <Image
                    alt="account-logo"
                    profile="profile"
                    src="/assets/images/default/male.jpg"
                    sx={{
                      width: isMobile ? 'auto' : 'auto !important',
                      display: isMobile ? 'flex' : '',
                      alignItems: isMobile ? 'center' : '',
                    }}
                    imageStyle={{
                      width: isMobile ? '100px' : '50px',
                      height: isMobile ? '85%' : '50px',
                      objectFit: 'cover',
                      borderRadius: '10px',
                    }}
                  />
                  <Stack ml={2}>
                    <Typography variant="subtitle2">{getText('hello')},</Typography>
                    {isGuest ? (
                      <Typography variant="subtitle2">{getText('guest_user')}</Typography>
                    ) : (
                      <>
                        {user?.name ? (
                          <Stack
                            flexDirection={isMobile ? 'row' : 'row'}
                            alignItems={isMobile ? 'center' : 'center'}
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
                    {isMobile && (
                      <Stack
                      // mt={3}
                      >
                        {user?.loyalty_point_balance > 0 && (
                          <Typography variant="caption">
                            {getText('loyalty_point_balance')}:{' '}
                            <strong>{user?.loyalty_point_balance.toFixed(3)}</strong>
                          </Typography>
                        )}
                        {user?.total_loyalty_points > 0 && (
                          <Typography variant="caption">
                            {getText('total_loyalty_points')}:{' '}
                            <strong>{user?.total_loyalty_points.toFixed(3)}</strong>
                          </Typography>
                        )}
                      </Stack>
                    )}
                  </Stack>
                  {isMobile && (
                    <Stack ml={6}>
                      {!isGuest && (
                        <Stack
                          sx={{ alignItems: 'flex-start' }}
                          justifyContent={isMobile && 'center'}
                        >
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
                                {!isMobile && (
                                  <Typography variant="body2">{getText('logout')}</Typography>
                                )}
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
                  )}
                </Stack>
                <Stack
                  width="100%"
                  justifyContent="space-between"
                  direction={isMobile ? 'row' : 'column'}
                  py={isMobile ? 0.5 : 0}
                  gap={isMobile ? 10 : 1}
                >
                  {!isMobile && (
                    <Stack
                    // mt={3}
                    >
                      {user?.loyalty_point_balance > 0 && (
                        <Typography variant="caption">
                          {getText('loyalty_point_balance')}:{' '}
                          <strong>{user?.loyalty_point_balance.toFixed(3)}</strong>
                        </Typography>
                      )}
                      {user?.total_loyalty_points > 0 && (
                        <Typography variant="caption">
                          {getText('total_loyalty_points')}:{' '}
                          <strong>{user?.total_loyalty_points.toFixed(3)}</strong>
                        </Typography>
                      )}
                    </Stack>
                  )}
                  {!isMobile && (
                    <>
                      {!isGuest && (
                        <Stack
                          sx={{ alignItems: 'flex-start' }}
                          justifyContent={isMobile && 'center'}
                        >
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
                                {!isMobile && (
                                  <Typography variant="body2">{getText('logout')}</Typography>
                                )}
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
                    </>
                  )}
                </Stack>
              </Stack>
              {/* {!isMobile && (
                <>{user?.current_loyalty_level?.uid ? cardCarousal : inactiveCardCarousal}</>
              )} */}
            </Stack>
          </Grid>
          {/* {isMobile && cardCarousal} */}
          {isMobile && (
            <>{user?.current_loyalty_level?.uid ? cardCarousal : inactiveCardCarousal}</>
          )}
          <Grid
            item
            xs={12}
            sm={12}
            md={2.5}
            lg={3}
            xl={3}
            // sx={{ borderTop: isMobile ? '1px solid #f4f3f3' : '' }}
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
