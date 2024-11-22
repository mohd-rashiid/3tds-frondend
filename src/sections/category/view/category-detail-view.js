'use client';

import PropTypes from 'prop-types';
import dynamic from 'next/dynamic';
import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { useDispatch, useSelector } from 'react-redux';
import InfiniteScroll from 'react-infinite-scroll-component';

import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight';
import { Box, Card, Grid, Stack, Container, Typography } from '@mui/material';

import { paths } from 'src/routes/paths';

import useLocalizedText from 'src/hooks/useLocalizedText';
import { useLayoutStyle } from 'src/hooks/useLayoutStyle';
import { useScreenWidth } from 'src/hooks/useScreenWidth';
import useTranslatedText from 'src/hooks/useTranslatedText';
import usePrefetchRoutes from 'src/hooks/usePrefetchRoutes';
import useImageTransformation from 'src/hooks/useImageTransformation';

import { colors } from 'src/utils/colors';

import { fetchBanners } from 'src/server/slice/bannerSlice';
import { fetchAllProducts, productFilterObjectState } from 'src/server/slice/productSlice';
import { getBannerState, getProductState, getCategoriesState } from 'src/server/selectors/selector';
import {
  fetchCategories,
  fetchCategoryDetail,
  fetchCategoriesByHierarchy,
} from 'src/server/slice/categorySlice';

import Image from 'src/components/image';

import { CategoryItemSkeleton } from '../category-skeleton';

const Banners = dynamic(() => import('src/sections/home/banners'), { ssr: false });
const ProductCardOne = dynamic(() => import('src/sections/product/cards/product-card-one'), {
  ssr: false,
});

const CategorySingleView = ({ params }) => {
  const categoryName = params;

  const { screenWidth, isMobile } = useScreenWidth();
  usePrefetchRoutes([paths.public.categoryView('default-category')], 3000, 3000);

  const isTabMini = screenWidth < 800;
  const isTab = screenWidth < 900;

  const layout = useLayoutStyle();
  const dispatch = useDispatch();

  const {
    categories,
    loading: categoryLoading,
    categoryDetails,
    categoriesByHierarchy,
  } = useSelector(getCategoriesState);
  const { products: productsByCategory, productFilterObject } = useSelector(getProductState);
  const { banners } = useSelector(getBannerState);

  const nameWithOutSpace = categoryName?.replaceAll('-', ' ');

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 50,
      state: {
        filter_data: {
          is_deleted: false,
          main_category: categoryDetails?.uid,
        },
        sort_data: {
          createdAt: -1,
        },
      },
    };
    dispatch(fetchCategories(credentials));
  }, [categories?.total, categoryDetails?.uid, dispatch]);

  useEffect(() => {
    if (nameWithOutSpace) {
      const credentials = {
        // page: 1,
        // search: "",
        // limit: 50,
        categoryId: nameWithOutSpace,
        state: {
          filter_data: {
            // is_deleted: false
          },
          // sort_data: {
          //   createdAt: -1
          // }
        },
      };
      dispatch(fetchCategoryDetail(credentials));
    }
  }, [dispatch, nameWithOutSpace]);

  const [currentPage] = useState(1);
  const limit = 25;
  const productData = productsByCategory?.products || [];
  const getText = useLocalizedText();

  useEffect(() => {
    const modifiedObject = { ...productFilterObject?.filter_data, is_active: true };

    // remove filter object if there is any empty array
    if (modifiedObject?.categories?.$in?.length === 0) {
      delete modifiedObject.categories;
    }
    if (modifiedObject?.brands?.$in?.length === 0) {
      delete modifiedObject.brands;
    }
    if (modifiedObject?.average_rating?.$in?.length === 0) {
      delete modifiedObject.average_rating;
    }
    if (modifiedObject?.is_free_delivery_product === false) {
      delete modifiedObject.is_free_delivery_product;
    }

    if (modifiedObject?.price === '') {
      delete modifiedObject.price;
    }
    const credentials = {
      page: currentPage,
      search: productFilterObject?.search,
      limit,
      state: {
        filter_data: modifiedObject,
        sort_data: productFilterObject?.sort_data,
      },
    };
    dispatch(fetchAllProducts(credentials));
  }, [limit, currentPage, productFilterObject, productData.length, dispatch]);

  useEffect(() => {
    if (categoryDetails?.uid) {
      const credentials = {
        page: 1,
        search: '',
        limit: 10,
        state: {
          filter_data: {
            is_deleted: false,
            uid: categoryDetails?.uid && categoryDetails?.uid,
          },
          sort_data: {
            createdAt: -1,
          },
        },
      };
      dispatch(fetchCategoriesByHierarchy(credentials));
    }
  }, [categoryDetails?.uid, dispatch]);

  useEffect(() => {
    const credentials = {
      page: 1,
      search: '',
      limit: 10,
      state: {
        module: 'CATEGORY',
        module_id: categoryDetails?.uid,
        filter_data: {
          is_deleted: false,
        },
        sort_data: {
          createdAt: -1,
        },
      },
    };
    if (categoryDetails && categoryDetails?.uid) {
      dispatch(fetchBanners(credentials));
    }
  }, [categoryDetails, categoryDetails?.uid, dispatch]);

  const nestedCategories = categoriesByHierarchy?.categories?.[0]?.sub_categories;

  const [selectedSubCategory, setSelectedSubCategory] = useState([]);
  const [selectedCategoryIds, setSelectedCategoryIds] = useState('');

  const toggleSubCategory = (item, type, reset) => {
    const value = item?.uid;
    if (reset === 'all') {
      setSelectedCategoryIds([]);
    } else if (type === 'main') {
      setSelectedCategoryIds([value]);
    } else if (type === 'sub') {
      setSelectedCategoryIds([value, item?.main_category]);
    } else if (selectedCategoryIds.includes(value)) {
      setSelectedCategoryIds(selectedCategoryIds.filter((index) => index !== value));
    } else {
      setSelectedCategoryIds([...selectedCategoryIds, value]);
    }
  };

  const handleSelectedSubCategories = (value, type, reset) => {
    if (reset === 'all') {
      setSelectedSubCategory([]);
    } else if (type === 'main') {
      setSelectedSubCategory([value]);
    } else if (type === 'sub') {
      setSelectedSubCategory([value, value?.main_category]);
    } else if (selectedSubCategory.includes(value)) {
      setSelectedSubCategory(selectedSubCategory.filter((index) => index !== value));
    } else {
      setSelectedSubCategory([...selectedSubCategory, value]);
    }
  };

  const categoryId = categoryDetails?.uid;
  const handleClickItem = (item, type, reset) => {
    toggleSubCategory(item, type, reset);
    handleSelectedSubCategories(item, type, reset);
  };
  useEffect(() => {
    let CategoryIds = [];
    // selected values
    if (Array.isArray(selectedSubCategory) && selectedSubCategory.length > 0) {
      CategoryIds = selectedSubCategory.map((item) =>
        typeof item === 'object' ? item?.uid : item
      );
    } else if (selectedSubCategory) {
      CategoryIds = [
        typeof selectedSubCategory === 'object' ? selectedSubCategory?.uid : selectedSubCategory,
      ];
    }

    const validCategoryIds = CategoryIds.filter(Boolean);

    if (validCategoryIds.length > 0 || categoryId) {
      dispatch(
        productFilterObjectState({
          filter_data: {
            categories: { $in: [...validCategoryIds, categoryId].filter(Boolean) }, // Ensure no nulls
          },
          categoryLabel: [],
        })
      );
    }
  }, [selectedSubCategory, categoryId, nestedCategories, dispatch]);

  const handleImageWidth = () => {
    if (screenWidth < 380) {
      return 58;
    }
    if (screenWidth < 400) {
      return 61;
    }
    if (screenWidth < 430) {
      return 39;
    }
    if (screenWidth < 412) {
      return 65;
    }
    if (screenWidth === 414) {
      return 65;
    }
    if (screenWidth < 450) {
      return 65;
    }
    if (screenWidth < 500) {
      return 49;
    }
    if (screenWidth < 700) {
      return 68;
    }
    if (screenWidth < 650) {
      return 42;
    }
    if (screenWidth < 850) {
      return 62;
    }
    if (screenWidth < 900) {
      return 71;
    }
    if (screenWidth < 1000) {
      return 79;
    }
    if (screenWidth < 1200) {
      return 109;
    }
    if (screenWidth < 1400) {
      return 109;
    }

    return 120;
  };
  const ids = productsByCategory?.products?.map((o) => o.uid);
  const total = productsByCategory?.total;

  const filteredFinalGp = productsByCategory?.products?.filter(
    ({ uid }, index) => !ids.includes(uid, index + 1)
  );
  const [pages, setPages] = useState(1);
  const allpages = Math.ceil(total / limit);

  const HandlefetchNextPage = () => {
    if (pages < allpages) {
      setPages((prevPages) => prevPages + 1);
    }
  };

  const handleMarginTop = () => {
    let value = 0;

    if (!isMobile) {
      if (screenWidth < 900) {
        value = 18;
      } else if (screenWidth < 1200) {
        value = 8;
      }
    }

    return value;
  };

  return (
    <Stack mb={screenWidth < 600 && 15} mt={handleMarginTop()}>
      {categoryLoading ? (
        <CategoryItemSkeleton />
      ) : (
        <>
          <Box>
            {isMobile ? (
              <>
                <Banners bannerData={banners?.banners} />
                <Grid px={0}>
                  <Card
                    sx={{
                      pb: 0,
                      px: isMobile ? 0 : 3,
                      borderRadius: 2,
                      backgroundColor: '#F3F3FC',
                    }}
                  >
                    <Swiper
                      autoplay={false}
                      spaceBetween={2}
                      direction="horizontal"
                      navigation={{
                        prevEl: '.custom_prev_ct1',
                        nextEl: '.custom_next_ct1',
                      }}
                      className="custom-class"
                      breakpoints={{
                        300: { slidesPerView: 5.5 },
                        400: { slidesPerView: 5.5 },
                        480: { slidesPerView: 5.5 },
                        640: { slidesPerView: 8 },
                        768: { slidesPerView: 8 },
                        1024: { slidesPerView: 8 },
                        1200: { slidesPerView: 9 },
                      }}
                    >
                      <SwiperSlide className="cursor-pointer">
                        <Box
                          // flexDirection="row"
                          // alignItems="center"
                          // justifyContent="center"
                          textAlign="center"
                          sx={{
                            pl: isMobile ? 1 : 2,
                            pr: isMobile ? 0 : 1,
                            pt: isMobile ? 1 : 0,
                          }}
                          onClick={() => handleClickItem(null, null, 'all')}
                        >
                          <Box>
                            <Image
                              src="/assets/images/default/default.png"
                              alt="default Image"
                              sx={{
                                objectFit: 'contain',
                                width: handleImageWidth(),
                                aspectRatio: 1 / 1,
                              }}
                            />
                          </Box>
                          <Box textAlign="center" pt={isTabMini || isMobile ? 2 : 2}>
                            <Typography
                              className="m-0 text-dark mb-5"
                              fontSize={isMobile ? 11 : 14}
                            >
                              {isMobile || isTabMini ? getText('all') : getText('all_products')}
                            </Typography>
                            <Stack
                              flexDirection="row"
                              alignItems="center"
                              justifyContent="center"
                              py={isMobile ? 0.5 : 0}
                            >
                              {selectedSubCategory?.length === 0 && (
                                <ExpandMoreIcon
                                  fontSize={`${isMobile ? 12 : 18}`}
                                  color="#232B35"
                                />
                              )}{' '}
                            </Stack>
                          </Box>
                        </Box>
                      </SwiperSlide>
                      {nestedCategories &&
                        nestedCategories.map((item) => (
                          <SwiperSlide key={item.uid} className="cursor-pointer">
                            <div key={item.uid}>
                              <Box
                                onClick={() => handleClickItem(item, 'main', '')}
                                sx={{
                                  display: 'flex',
                                  justifyContent: 'center',
                                  alignItems: 'center',

                                  pl: isMobile ? 1 : 2,
                                  pr: isMobile ? 0 : 1,
                                  pt: isMobile ? 1 : 0,
                                  pb: 2,
                                }}
                              >
                                <SubCategoryImage item={item} />
                              </Box>

                              <SubCategoryName item={item} isMobile={isMobile} />
                              <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="center"
                                py={isMobile ? 0.5 : 0}
                              >
                                {selectedCategoryIds?.includes(item?.uid) && (
                                  <ExpandMoreIcon
                                    fontSize={`${isMobile ? 10 : 18}`}
                                    color="#232B35"
                                  />
                                )}
                              </Stack>
                            </div>
                          </SwiperSlide>
                        ))}
                    </Swiper>
                  </Card>

                  <Box mt={2}>
                    <Swiper
                      autoplay={false}
                      spaceBetween={10}
                      navigation={{
                        prevEl: '.custom_prev_ct1',
                        nextEl: '.custom_next_ct1',
                      }}
                      className="custom-class mt-3"
                      breakpoints={{
                        300: { slidesPerView: 3.5 },
                        400: { slidesPerView: 3.5 },
                        480: { slidesPerView: 5.5 },
                        640: { slidesPerView: 4 },
                        768: { slidesPerView: 8 },
                        1024: { slidesPerView: 8 },
                        1200: { slidesPerView: 9 },
                      }}
                    >
                      {selectedSubCategory?.length > 0 && (
                        <SwiperSlide className="cursor-pointer">
                          {selectedSubCategory?.length > 0 && (
                            <Stack
                              px={0}
                              py={1.2}
                              onClick={() => handleClickItem('', '', 'all')}
                              sx={{
                                textAlign: 'center',
                                backgroundColor: '#F3F3FC',
                                borderRadius: isMobile ? 15 : 25,
                                fontSize: isMobile ? 11 : 14,
                                cursor: 'pointer',
                                p: isMobile ? 0.5 : 1,
                              }}
                            >
                              {getText('all')}
                            </Stack>
                          )}
                        </SwiperSlide>
                      )}
                      {selectedSubCategory.length > 0
                        ? selectedSubCategory.map((item) =>
                            item?.sub_categories?.map((value, index) => (
                              <SwiperSlide key={index} className="cursor-pointer">
                                <Stack
                                  key={index}
                                  textAlign="center"
                                  py={1}
                                  onClick={() => handleClickItem(value, '', '')}
                                  sx={{
                                    backgroundColor:
                                      productFilterObject?.filter_data?.categories?.$in?.includes(
                                        value?.uid
                                      )
                                        ? colors.themePrimary
                                        : '#F3F3FC',
                                    borderRadius: isMobile ? 15 : 25,
                                    margin: isMobile ? '0px' : '0 5px',
                                    padding: isMobile ? '5px 10px' : '7px 5px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <MainSubCategoryText
                                    isMobile={isMobile}
                                    isTab={isTabMini}
                                    i={value}
                                    productFilterObject={productFilterObject}
                                    subCategory={selectedCategoryIds}
                                  />
                                </Stack>
                              </SwiperSlide>
                            ))
                          )
                        : nestedCategories?.map((i) =>
                            Array.isArray(i?.sub_categories)
                              ? i.sub_categories?.map((item, key) => (
                                  <SwiperSlide key={key} className="cursor-pointer">
                                    <Box
                                      key={key}
                                      display="flex"
                                      alignItems="center"
                                      justifyContent="center"
                                      sx={{
                                        backgroundColor:
                                          productFilterObject?.filter_data?.categories?.$in?.includes(
                                            item?.uid
                                          )
                                            ? colors.themePrimary
                                            : '#F3F3FC',
                                        borderRadius: isMobile ? 15 : 25,
                                        margin: isMobile ? '0px' : '0 5px',
                                        padding: isMobile ? '5px 10px' : '7px 5px',
                                        height: '100%',
                                      }}
                                    >
                                      <MainSubCategoryText
                                        isMobile={isMobile}
                                        isTab={isTabMini}
                                        i={item}
                                        productFilterObject={productFilterObject}
                                        subCategory={selectedSubCategory}
                                      />
                                    </Box>
                                  </SwiperSlide>
                                ))
                              : null
                          )}
                    </Swiper>
                  </Box>
                </Grid>
                <Box p={isMobile ? 1 : 3} display="flex" alignItems="center">
                  {getText('home')}{' '}
                  {layout ? (
                    <KeyboardArrowLeftIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <KeyboardArrowRightIcon
                      sx={{
                        fontSize: 18,
                      }}
                    />
                  )}
                  {getText('all_categories')}{' '}
                  {layout ? (
                    <KeyboardArrowLeftIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <KeyboardArrowRightIcon sx={{ fontSize: 18 }} />
                  )}
                  {/* <QueryName item={removedQueryName} />{' '} */}
                  <QueryName item={categoryDetails} />{' '}
                  {selectedSubCategory[0]?.name && (
                    <>
                      {layout ? (
                        <KeyboardArrowLeftIcon sx={{ fontSize: 18 }} />
                      ) : (
                        <KeyboardArrowRightIcon sx={{ fontSize: 18 }} />
                      )}
                      <SubCategoryName item={selectedSubCategory[0]} />
                    </>
                  )}
                </Box>
              </>
            ) : (
              <Container maxWidth="xl" sx={{ mt: 2 }}>
                <Banners bannerData={banners?.banners} />
                <Grid px={0}>
                  <Card
                    sx={{
                      pb: 0,
                      px: isMobile ? 0 : 3,
                      borderRadius: 2,
                      backgroundColor: '#F3F3FC',
                    }}
                  >
                    <Swiper
                      autoplay={false}
                      spaceBetween={2}
                      direction="horizontal"
                      navigation={{
                        prevEl: '.custom_prev_ct1',
                        nextEl: '.custom_next_ct1',
                      }}
                      className="custom-class"
                      breakpoints={{
                        300: { slidesPerView: 5.5 },
                        400: { slidesPerView: 5.5 },
                        480: { slidesPerView: 5.5 },
                        640: { slidesPerView: 8 },
                        768: { slidesPerView: 8 },
                        1024: { slidesPerView: 8 },
                        1200: { slidesPerView: 9 },
                      }}
                    >
                      <SwiperSlide className="cursor-pointer">
                        <Box
                          // flexDirection="row"
                          // alignItems="center"
                          // justifyContent="center"
                          textAlign="center"
                          sx={{
                            pl: isMobile ? 1 : 2,
                            pr: isMobile ? 0 : 1,
                            pt: isMobile ? 1 : 0,
                            cursor: 'pointer',
                          }}
                          onClick={() => handleClickItem(null, null, 'all')}
                        >
                          <Box>
                            <Image
                              src="/assets/images/default/default.png"
                              alt="default Image"
                              sx={{
                                aspectRatio: 1 / 1,

                                objectFit: 'contain',
                                width: handleImageWidth(),
                              }}
                            />
                          </Box>
                          <Box textAlign="center" pt={isTabMini || isMobile ? 2 : 2}>
                            <Typography
                              className="m-0 text-dark mb-5"
                              fontSize={isMobile || isTab ? 11 : 14}
                            >
                              {isMobile || isTab || isTabMini
                                ? getText('all')
                                : getText('all_products')}
                            </Typography>
                            <Stack
                              flexDirection="row"
                              alignItems="center"
                              justifyContent="center"
                              py={isMobile ? 0.5 : 0}
                            >
                              {selectedSubCategory?.length === 0 && (
                                <ExpandMoreIcon
                                  fontSize={`${isMobile ? 12 : 18}`}
                                  color="#232B35"
                                />
                              )}{' '}
                            </Stack>
                          </Box>
                        </Box>
                      </SwiperSlide>
                      {nestedCategories &&
                        nestedCategories.map((item) => (
                          <SwiperSlide key={item.uid} className="cursor-pointer">
                            <div key={item.uid}>
                              <Box
                                onClick={() => handleClickItem(item, 'main', '')}
                                sx={{
                                  display: 'flex',
                                  justifyContent: 'center',
                                  alignItems: 'center',

                                  pl: isMobile ? 1 : 2,
                                  pr: isMobile ? 0 : 1,
                                  pt: isMobile ? 1 : 0,
                                  pb: 2,
                                  cursor: 'pointer',
                                }}
                              >
                                <SubCategoryImage item={item} />
                              </Box>

                              <SubCategoryName item={item} isMobile={isMobile} isTab={isTab} />
                              <Stack
                                flexDirection="row"
                                alignItems="center"
                                justifyContent="center"
                                py={isMobile ? 0.5 : 0}
                              >
                                {selectedCategoryIds?.includes(item?.uid) && (
                                  <ExpandMoreIcon
                                    fontSize={`${isMobile ? 10 : 18}`}
                                    color="#232B35"
                                  />
                                )}
                              </Stack>
                            </div>
                          </SwiperSlide>
                        ))}
                    </Swiper>
                  </Card>

                  <Box mt={2}>
                    <Swiper
                      autoplay={false}
                      spaceBetween={10}
                      navigation={{
                        prevEl: '.custom_prev_ct1',
                        nextEl: '.custom_next_ct1',
                      }}
                      className="custom-class mt-3"
                      breakpoints={{
                        300: { slidesPerView: 3.5 },
                        400: { slidesPerView: 3.5 },
                        480: { slidesPerView: 5.5 },
                        640: { slidesPerView: 4 },
                        768: { slidesPerView: 8 },
                        1024: { slidesPerView: 8 },
                        1200: { slidesPerView: 9 },
                      }}
                    >
                      {selectedSubCategory?.length > 0 && (
                        <SwiperSlide className="cursor-pointer">
                          {selectedSubCategory?.length > 0 && (
                            <Stack
                              px={0}
                              py={1.2}
                              onClick={() => handleClickItem('', '', 'all')}
                              sx={{
                                textAlign: 'center',
                                backgroundColor: '#F3F3FC',
                                borderRadius: isMobile ? 15 : 25,
                                fontSize: isMobile ? 11 : 14,
                                cursor: 'pointer',
                                p: isMobile ? 0.5 : 1,
                              }}
                            >
                              {getText('all')}
                            </Stack>
                          )}
                        </SwiperSlide>
                      )}
                      {
                        selectedSubCategory.length > 0 &&
                          selectedSubCategory.map((item) =>
                            item?.sub_categories?.map((value, index) => (
                              <SwiperSlide key={index} className="cursor-pointer">
                                <Stack
                                  key={index}
                                  textAlign="center"
                                  py={1}
                                  onClick={() => handleClickItem(value, '', '')}
                                  sx={{
                                    backgroundColor:
                                      productFilterObject?.filter_data?.categories?.$in?.includes(
                                        value?.uid
                                      )
                                        ? colors.themePrimary
                                        : '#F3F3FC',
                                    borderRadius: isMobile ? 15 : 25,
                                    margin: isMobile ? '0px' : '0 5px',
                                    padding: isMobile ? '5px 10px' : '7px 7px',
                                    cursor: 'pointer',
                                  }}
                                >
                                  <MainSubCategoryText
                                    isMobile={isMobile}
                                    isTab={isTabMini}
                                    i={value}
                                    productFilterObject={productFilterObject}
                                    subCategory={selectedCategoryIds}
                                  />
                                </Stack>
                              </SwiperSlide>
                            ))
                          )
                        // : nestedCategories?.map((i) =>
                        //     Array.isArray(i?.sub_categories)
                        //       ? i.sub_categories?.map((item, key) => (
                        //           <SwiperSlide key={key} className="cursor-pointer">
                        //             <Box
                        //               key={key}
                        //               display="flex"
                        //               alignItems="center"
                        //               justifyContent="center"
                        //               sx={{
                        //                 backgroundColor:
                        //                   productFilterObject?.filter_data?.categories?.$in?.includes(
                        //                     item?.uid
                        //                   )
                        //                     ? colors.themePrimary
                        //                     : '#F3F3FC',
                        //                 borderRadius: isMobile ? 15 : 25,
                        //                 margin: isMobile ? '0px' : '0 5px',
                        //                 padding: isMobile ? '5px 10px' : '7px 5px',
                        //                 height: '100%',
                        //               }}
                        //             >
                        //               <MainSubCategoryText
                        //                 isMobile={isMobile}
                        //                 isTabMini={isTabPro}
                        //                 isTab={isTab}
                        //                 i={item}
                        //                 productFilterObject={productFilterObject}
                        //                 subCategory={selectedSubCategory}
                        //               />
                        //             </Box>
                        //           </SwiperSlide>
                        //         ))
                        //       : null
                        //   )
                      }
                    </Swiper>
                  </Box>
                </Grid>
                <Box p={isMobile ? 1 : 3} display="flex" alignItems="center">
                  {getText('home')}{' '}
                  {layout ? (
                    <KeyboardArrowLeftIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <KeyboardArrowRightIcon
                      sx={{
                        fontSize: 18,
                      }}
                    />
                  )}
                  {getText('all_categories')}{' '}
                  {layout ? (
                    <KeyboardArrowLeftIcon sx={{ fontSize: 18 }} />
                  ) : (
                    <KeyboardArrowRightIcon sx={{ fontSize: 18 }} />
                  )}
                  {/* <QueryName item={removedQueryName} />{' '} */}
                  <QueryName item={categoryDetails} />{' '}
                  {selectedSubCategory[0]?.name && (
                    <>
                      {layout ? (
                        <KeyboardArrowLeftIcon sx={{ fontSize: 18 }} />
                      ) : (
                        <KeyboardArrowRightIcon sx={{ fontSize: 18 }} />
                      )}
                      <SubCategoryName item={selectedSubCategory[0]} />
                    </>
                  )}
                </Box>
              </Container>
            )}
          </Box>
          <InfiniteScroll
            scrollThreshold={0.6}
            dataLength={filteredFinalGp?.length ?? 0}
            next={HandlefetchNextPage}
            hasMore={pages < allpages}
          >
            {isMobile ? (
              <Box px={1}>
                <Grid container spacing={2} mt={0} pl={2}>
                  {productsByCategory?.products?.length === 0 ? (
                    <Typography variant="h5">{getText('no_product_found')}</Typography>
                  ) : (
                    productsByCategory?.products?.map((item, i) => (
                      <Grid item xs={6} sm={6} md={2} lg={2} key={i}>
                        <ProductCardOne product={item} />
                      </Grid>
                    ))
                  )}
                </Grid>
              </Box>
            ) : (
              <Container maxWidth="xl">
                <Box mb={5}>
                  <Grid container spacing={2} mt={0} pl={4}>
                    {productsByCategory?.products?.length === 0 ? (
                      <Typography variant="h5">{getText('no_product_found')}</Typography>
                    ) : (
                      productsByCategory?.products?.map((item, i) => (
                        <Grid item xs={6} sm={6} md={2} lg={2} key={i}>
                          <ProductCardOne product={item} />
                        </Grid>
                      ))
                    )}
                  </Grid>
                </Box>
              </Container>
            )}
          </InfiniteScroll>
        </>
      )}
    </Stack>
  );
};

export default CategorySingleView;

CategorySingleView.propTypes = {
  params: PropTypes.string,
};

const MainSubCategoryText = ({
  i,
  subCategory,
  productFilterObject,
  isMobile,
  isTab,
  isTabMini,
}) => {
  const fontSizeSetting = () => {
    if (isMobile) {
      return 10;
    }
    if (isTab) {
      return 10;
    }
    if (isTabMini) {
      return 12;
    }
    return 14;
  };
  const TranslatedText = useTranslatedText(i?.name);
  return (
    <Typography
      variant="caption"
      className={`m-0 text-center ${
        subCategory?.data?.sub_categories?.some((item) => item?.uid !== i?.uid) ? '' : ''
      }`}
      sx={{
        textAlign: 'center',
        fontSize: fontSizeSetting(),
        color: productFilterObject?.filter_data?.categories?.$in?.includes(i?.uid) ? 'white' : '',
      }}
    >
      {TranslatedText}
    </Typography>
  );
};
MainSubCategoryText.propTypes = {
  i: PropTypes.any,
  subCategory: PropTypes.any,
  productFilterObject: PropTypes.any,
  isMobile: PropTypes.any,
  isTab: PropTypes.any,
  isTabMini: PropTypes.any,
};

const QueryName = ({ item }) => {
  // const { isMobile } = useResponsive();
  const TranslatedText = useTranslatedText(item?.name);

  return TranslatedText;
};
QueryName.propTypes = {
  item: PropTypes.any,
};

const SubCategoryName = ({ item, isMobile, isTab }) => {
  // const { isMobile } = useResponsive();

  const TranslatedText = useTranslatedText(item?.name);
  return (
    // <TextMaxLine line="1">
    <Typography
      pt={isMobile ? 0 : 0}
      className="text-align-center"
      fontSize={isMobile || isTab ? 11 : 14}
      sx={{ textAlign: 'center' }}
    >
      {TranslatedText}
    </Typography>
    // </TextMaxLine>
  );
};
SubCategoryName.propTypes = {
  item: PropTypes.any,
  isMobile: PropTypes.any,
  isTab: PropTypes.any,
};

const SubCategoryImage = ({ item }) => {
  const image = useImageTransformation(item?.logo?.url);

  return (
    <Image
      src={image || '/assets/images/default/default.png'}
      alt="img"
      style={{
        objectFit: 'contain',
        maxWidth: '120px',
        aspectRatio: 1 / 1,
      }}
    />
  );
};
SubCategoryImage.propTypes = {
  item: PropTypes.any,
};
